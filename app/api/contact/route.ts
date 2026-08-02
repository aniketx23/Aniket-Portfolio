import { createTransport } from 'nodemailer';
import { headers } from 'next/headers';
import { IDENTITY } from '@/data/content';

export const runtime = 'nodejs';
// An SMTP handshake plus send runs several seconds; the platform default of
// 10s can kill it mid-flight and turn a real error into an opaque timeout.
export const maxDuration = 30;

/**
 * Lead capture.
 *
 * The route's only real job is to decide whether a submission is a genuine
 * lead. Delivery is deliberately dumb and pluggable: every channel that has
 * env vars set gets a copy, and the submission succeeds if *any* of them
 * lands. That means WhatsApp/Sheets/CRM can be added later by pointing
 * CONTACT_WEBHOOK_URL at an automation host — no code change here.
 *
 *   SMTP_HOST/PORT/USER/PASS   → email to ADMIN_EMAIL (falls back to IDENTITY.email)
 *   CONTACT_WEBHOOK_URL        → POST the lead as JSON (n8n, Make, a bot, …)
 *   CONTACT_WEBHOOK_TOKEN      → optional shared secret, sent as x-portfolio-token
 *
 * With nothing configured the route returns 503 rather than pretending to
 * have delivered — a lead must never be swallowed silently.
 */

const LIMITS = { name: 100, email: 200, message: 5000 } as const;
const RATE = { windowMs: 60_000, max: 3 } as const;
const WEBHOOK_TIMEOUT_MS = 8_000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactBody = { name: string; email: string; message: string };

type Lead = ContactBody & { submittedAt: string; source: 'portfolio' };

/** `null` = channel not configured; boolean = delivery was attempted. */
type Attempt = boolean | null;

/* ------------------------------------------------------------------ *
 * Rate limiting
 * ------------------------------------------------------------------ */

// Per-instance and therefore leaky on serverless, where each cold start gets
// a fresh map. It still blunts the common case (one host hammering one
// instance) for zero dependencies; the honeypot does the heavy lifting.
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(key: string, now: number): boolean {
  const rec = hits.get(key);

  if (!rec || now >= rec.resetAt) {
    hits.set(key, { count: 1, resetAt: now + RATE.windowMs });
    // Opportunistic sweep so the map can't grow unbounded.
    if (hits.size > 500) {
      for (const [k, v] of hits) if (now >= v.resetAt) hits.delete(k);
    }
    return false;
  }

  rec.count += 1;
  return rec.count > RATE.max;
}

/* ------------------------------------------------------------------ *
 * Validation
 * ------------------------------------------------------------------ */

type Parsed =
  | { kind: 'ok'; body: ContactBody }
  | { kind: 'bot' }
  | { kind: 'invalid'; error: string };

function parseBody(raw: unknown): Parsed {
  if (typeof raw !== 'object' || raw === null) {
    return { kind: 'invalid', error: 'Malformed request.' };
  }

  const { name, email, message, company } = raw as Record<string, unknown>;

  // Honeypot: the `company` input is off-screen, so a human never fills it.
  if (typeof company === 'string' && company.trim() !== '') return { kind: 'bot' };

  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
    return { kind: 'invalid', error: 'Please fill in every field.' };
  }

  const body: ContactBody = { name: name.trim(), email: email.trim(), message: message.trim() };

  if (!body.name) return { kind: 'invalid', error: 'Please tell me your name.' };
  if (!EMAIL_RE.test(body.email)) return { kind: 'invalid', error: "That email address doesn't look right." };
  if (!body.message) return { kind: 'invalid', error: 'Please write a short message.' };
  if (
    body.name.length > LIMITS.name ||
    body.email.length > LIMITS.email ||
    body.message.length > LIMITS.message
  ) {
    return { kind: 'invalid', error: 'That message is too long — please shorten it.' };
  }

  return { kind: 'ok', body };
}

/* ------------------------------------------------------------------ *
 * Delivery channels
 * ------------------------------------------------------------------ */

async function deliverEmail(lead: Lead): Promise<Attempt> {
  // Env values arrive from dashboards and .env files that happily keep
  // trailing newlines and stray spaces, so normalise before trusting them.
  const host = process.env.SMTP_HOST?.trim();
  const portRaw = process.env.SMTP_PORT?.trim();
  const user = process.env.SMTP_USER?.trim();
  // Google shows app passwords in four space-separated groups. Pasting that
  // form verbatim is the single most common cause of 535 auth failures, and
  // no SMTP password legitimately contains whitespace — so strip it.
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, '');

  if (!host || !portRaw || !user || !pass) return null;

  const port = Number(portRaw);
  if (!Number.isFinite(port)) {
    console.error(`[contact] SMTP_PORT is not a number: ${JSON.stringify(portRaw)}`);
    return false;
  }

  try {
    const transport = createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      // Fail fast rather than being killed mid-handshake by the platform's
      // function timeout, which would surface as an opaque 504.
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    await transport.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      to: process.env.ADMIN_EMAIL?.trim() || IDENTITY.email,
      // Hitting reply in your mail client answers the lead directly.
      replyTo: `"${lead.name}" <${lead.email}>`,
      subject: `New enquiry from ${lead.name}`,
      text: `From: ${lead.name} <${lead.email}>\nSent: ${lead.submittedAt}\n\n${lead.message}`,
      html:
        `<p><strong>From:</strong> ${escapeHtml(lead.name)} &lt;${escapeHtml(lead.email)}&gt;</p>` +
        `<p><strong>Sent:</strong> ${escapeHtml(lead.submittedAt)}</p>` +
        `<p style="white-space:pre-wrap">${escapeHtml(lead.message)}</p>`,
    });

    return true;
  } catch (err) {
    // Log the SMTP code, not just the message: EAUTH means bad credentials,
    // ETIMEDOUT/ECONNECTION means the host blocks outbound SMTP.
    const e = err as { code?: string; responseCode?: number; message?: string };
    console.error('[contact] email delivery failed', {
      code: e?.code ?? 'UNKNOWN',
      responseCode: e?.responseCode,
      message: e?.message ?? String(err),
      host,
      port,
      userLength: user.length,
      passLength: pass.length,
    });
    return false;
  }
}

async function deliverWebhook(lead: Lead): Promise<Attempt> {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return null;

  const token = process.env.CONTACT_WEBHOOK_TOKEN;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(token ? { 'x-portfolio-token': token } : {}),
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error(`[contact] webhook delivery failed: ${res.status} ${res.statusText}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error('[contact] webhook delivery failed:', err instanceof Error ? err.message : err);
    return false;
  }
}

/* ------------------------------------------------------------------ *
 * Handler
 * ------------------------------------------------------------------ */

export async function POST(req: Request) {
  const headerList = await headers();
  const ip =
    headerList.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    headerList.get('x-real-ip') ||
    'unknown';

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = parseBody(raw);

  // Bots get a 200 so they log a success and move on without retrying.
  if (parsed.kind === 'bot') return Response.json({ ok: true });
  if (parsed.kind === 'invalid') {
    return Response.json({ ok: false, error: parsed.error }, { status: 400 });
  }

  // Deliberately after validation: a visitor fumbling their email three times
  // must not get locked out. The quota guards the expensive path — the actual
  // SMTP/webhook delivery below — not cheap rejections.
  if (rateLimited(ip, Date.now())) {
    return Response.json(
      { ok: false, error: 'Too many messages in a row. Please try again in a minute.' },
      { status: 429 },
    );
  }

  const lead: Lead = {
    ...parsed.body,
    submittedAt: new Date().toISOString(),
    source: 'portfolio',
  };

  const results = await Promise.all([deliverEmail(lead), deliverWebhook(lead)]);
  const attempted = results.filter((r): r is boolean => r !== null);

  if (attempted.length === 0) {
    console.error('[contact] no delivery channel configured — lead dropped:', {
      name: lead.name,
      email: lead.email,
      messageLength: lead.message.length,
    });
    return Response.json(
      { ok: false, error: `Messages aren't being accepted right now. Please email me at ${IDENTITY.email}.` },
      { status: 503 },
    );
  }

  if (!attempted.some(Boolean)) {
    return Response.json(
      { ok: false, error: `Your message couldn't be sent. Please email me at ${IDENTITY.email}.` },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
