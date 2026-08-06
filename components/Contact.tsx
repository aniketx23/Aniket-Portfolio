'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { FINAL_CTA, IDENTITY, COPY_BANK } from '@/data/content';

const githubHandle = IDENTITY.github.replace(/\/+$/, '').split('/').pop() ?? 'GitHub';

/**
 * Click-to-chat, built only when a number is actually configured.
 * `IDENTITY.whatsapp` is a country code + digits with no "+" (e.g. 91XXXXXXXXXX).
 * While it is empty this stays null and the mailto CTA beside it remains the
 * fallback — we never ship a link to a broken wa.me.
 */
const WHATSAPP_HREF = IDENTITY.whatsapp
  ? `https://wa.me/${IDENTITY.whatsapp}?text=${encodeURIComponent(
      'Hi Aniket, I saw your portfolio and would like to talk about a project.',
    )}`
  : null;

type Fact = { k: string; v: string; href?: string; external?: boolean; wrap?: boolean };

// Contact facts, set as an account-book ledger. No gold here — the single
// emphasis in this section is the serif-italic close and the primary button.
const facts: Fact[] = [
  { k: 'Email', v: IDENTITY.email, href: `mailto:${IDENTITY.email}`, wrap: true },
  { k: 'Location', v: IDENTITY.location },
  { k: 'LinkedIn', v: 'aniket-awasthi08', href: IDENTITY.linkedin, external: true },
  { k: 'GitHub', v: githubHandle, href: IDENTITY.github, external: true },
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

const SENT_MESSAGE = "Thanks — your message is in. I'll get back to you within a day.";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const data = new FormData(event.currentTarget);
    setStatus('sending');
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          company: data.get('company'), // honeypot — always empty for humans
        }),
      });

      const payload: { ok?: boolean; error?: string } = await res.json().catch(() => ({}));

      if (!res.ok || !payload.ok) {
        setError(payload.error ?? `Something went wrong. Please email me at ${IDENTITY.email}.`);
        setStatus('error');
        return;
      }

      formRef.current?.reset();
      setStatus('sent');
    } catch {
      // Network failure, offline, blocked request — the mailto below still works.
      setError(`Couldn't reach the server. Please email me at ${IDENTITY.email}.`);
      setStatus('error');
    }
  }

  const sending = status === 'sending';

  return (
    <section id="contact" className="section">
      <div className="container grid grid-cols-1 items-start gap-x-12 gap-y-14 lg:grid-cols-12">
        {/* ── Left: the close, then the form ── */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="eyebrow mb-6">
              <span className="idx">08</span>
              <span>Contact</span>
              <span className="eb-rule" aria-hidden />
            </div>
            <h2 className="display h2 max-w-[24ch]">
              {FINAL_CTA.headline}{' '}
              <span className="serif-italic text-accent">{FINAL_CTA.subheadline}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="field">
                  <label className="field__label" htmlFor="contact-name">
                    Name <span className="field__req" aria-hidden>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="input"
                    placeholder="Your name"
                    autoComplete="name"
                    maxLength={100}
                    required
                    disabled={sending}
                  />
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="contact-email">
                    Email <span className="field__req" aria-hidden>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="input"
                    placeholder="you@company.com"
                    autoComplete="email"
                    maxLength={200}
                    required
                    disabled={sending}
                  />
                </div>
              </div>

              <div className="field mt-5">
                <label className="field__label" htmlFor="contact-message">
                  Message <span className="field__req" aria-hidden>*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="input"
                  rows={5}
                  placeholder="What are you trying to build, and what's slowing you down right now?"
                  maxLength={5000}
                  required
                  disabled={sending}
                />
              </div>

              {/* Honeypot. Off-screen and skipped by keyboard, so only bots fill it. */}
              <div className="honeypot" aria-hidden>
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <button type="submit" className="btn btn-primary" disabled={sending}>
                  {sending ? 'Sending…' : COPY_BANK.buttons.primary}
                  {!sending && <ArrowUpRight size={16} strokeWidth={2.2} />}
                </button>
                {WHATSAPP_HREF && (
                  <a
                    href={WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                    data-cursor="Chat"
                  >
                    {COPY_BANK.buttons.whatsapp}
                    <ArrowUpRight size={16} strokeWidth={2.2} />
                  </a>
                )}
                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="link-underline mono text-[0.82rem]"
                >
                  {IDENTITY.email}
                </a>
              </div>

              {/* Always rendered so assistive tech reliably announces changes. */}
              <p
                role="status"
                aria-live="polite"
                className={`mt-4 text-[0.82rem] leading-relaxed ${
                  status === 'error' ? 'field__error' : 'mono text-accent'
                }`}
              >
                {status === 'sent' ? SENT_MESSAGE : status === 'error' ? error : ''}
              </p>
            </form>
          </Reveal>
        </div>

        {/* ── Right: contact ledger (signature) ── */}
        <Reveal delay={0.12} className="lg:col-span-5">
          <div className="panel p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <span className="mono text-[0.72rem] uppercase tracking-[0.2em] text-dim">
                Direct lines
              </span>
              <span className="index">IST · UTC+5:30</span>
            </div>

            <div className="ledger mt-1">
              {facts.map((f) => {
                const valueClass = f.wrap
                  ? 'tabular link-underline break-all text-[0.95rem]'
                  : f.href
                    ? 'led__v link-underline'
                    : 'led__v';
                return (
                  <div className="led" key={f.k}>
                    <span className="led__k">{f.k}</span>
                    <span className="led__fill" aria-hidden />
                    {f.href ? (
                      <a
                        href={f.href}
                        target={f.external ? '_blank' : undefined}
                        rel={f.external ? 'noreferrer' : undefined}
                        className={valueClass}
                      >
                        {f.v}
                      </a>
                    ) : (
                      <span className={valueClass}>{f.v}</span>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-5 text-[0.75rem] leading-relaxed text-faint">
              Email is best — I read every message myself.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
