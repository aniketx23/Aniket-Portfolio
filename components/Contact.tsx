'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, Stagger, RevealItem } from '@/components/ui/Reveal';
import { MaskText, Sheen, Magnetic } from '@/components/ui/Motion';
import { FINAL_CTA, IDENTITY, COPY_BANK, POSITIONING } from '@/data/content';

const githubHandle = IDENTITY.github.replace(/\/+$/, '').split('/').pop() ?? 'GitHub';

/**
 * Click-to-chat, built only when a number is actually configured.
 * `IDENTITY.whatsapp` is a country code + digits with no "+" (e.g. 91XXXXXXXXXX).
 * While it is empty this stays null and the mailto CTA beside it remains the
 * fallback — we never ship a link to a broken wa.me.
 */
const WHATSAPP_HREF = IDENTITY.whatsapp
  ? `https://wa.me/${IDENTITY.whatsapp}?text=${encodeURIComponent(
      'Hi Aniket, I saw your portfolio and would like to discuss an AI / Forward-Deployed Engineering role.',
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

/**
 * The focus affordance for a control: a gold hairline that draws in from the
 * left when its `peer` sibling takes focus. Pure `scaleX`, driven by CSS off
 * the real `:focus-visible` state — no React state, no shadow or border-width
 * animation, so focusing a field costs nothing on the main thread.
 */
function FocusEdge() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-[3px] bottom-[2px] h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus-visible:scale-x-100 motion-reduce:transition-none"
    />
  );
}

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
              <span className="idx">07</span>
              <span>Contact</span>
              <span className="eb-rule" aria-hidden />
            </div>
          </Reveal>

          {/* The close is the one line on the page worth reading word by word,
              so it rides up per word instead of fading in as a block. The
              serif-italic half follows a beat later. */}
          <h2 className="display h2 max-w-[24ch]">
            <MaskText text={FINAL_CTA.headline} />{' '}
            <MaskText
              text={FINAL_CTA.subheadline}
              className="serif-italic text-accent"
              delay={0.34}
            />
          </h2>

          <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-10">
            {/* One cascade across every control. Framer only propagates
                variants to motion children, so the grid itself has to be the
                stagger parent — a plain wrapper would break the chain. */}
            <Stagger
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
              stagger={0.09}
              delay={0.06}
            >
              <RevealItem className="field">
                <label className="field__label" htmlFor="contact-name">
                  Name <span className="field__req" aria-hidden>*</span>
                </label>
                <div className="relative">
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="input peer block"
                    placeholder="Your name"
                    autoComplete="name"
                    maxLength={100}
                    required
                    disabled={sending}
                  />
                  <FocusEdge />
                </div>
              </RevealItem>

              <RevealItem className="field">
                <label className="field__label" htmlFor="contact-email">
                  Email <span className="field__req" aria-hidden>*</span>
                </label>
                <div className="relative">
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="input peer block"
                    placeholder="you@company.com"
                    autoComplete="email"
                    maxLength={200}
                    required
                    disabled={sending}
                  />
                  <FocusEdge />
                </div>
              </RevealItem>

              <RevealItem className="field sm:col-span-2">
                <label className="field__label" htmlFor="contact-message">
                  Message <span className="field__req" aria-hidden>*</span>
                </label>
                <div className="relative">
                  <textarea
                    id="contact-message"
                    name="message"
                    className="input peer block"
                    rows={5}
                    placeholder="What are you trying to build, and what's slowing you down right now?"
                    maxLength={5000}
                    required
                    disabled={sending}
                  />
                  <FocusEdge />
                </div>
              </RevealItem>

              {/* Honeypot. Off-screen and skipped by keyboard, so only bots
                  fill it. Left out of the cascade deliberately — it is
                  absolutely positioned and must never animate. */}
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

              <RevealItem className="mt-3 sm:col-span-2">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Magnetic strength={0.2}>
                    {/* The sweep is left over the button face rather than
                        pushed behind the label: on a gold surface a gold
                        sheen only reads where it crosses the dark ink. */}
                    <button
                      type="submit"
                      className="btn btn-primary group relative overflow-hidden"
                      disabled={sending}
                    >
                      <Sheen />
                      {sending ? 'Sending…' : COPY_BANK.buttons.contactSubmit}
                      {!sending && <ArrowUpRight size={16} strokeWidth={2.2} />}
                    </button>
                  </Magnetic>
                  {WHATSAPP_HREF && (
                    <Magnetic strength={0.2}>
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
                    </Magnetic>
                  )}
                  <a
                    href={`mailto:${IDENTITY.email}`}
                    className="link-underline mono text-[0.82rem]"
                  >
                    {IDENTITY.email}
                  </a>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline mono text-[0.82rem]"
                  >
                    Resume
                  </a>
                </div>

                {/* Always rendered so assistive tech reliably announces
                    changes. The result settles in on opacity + translate
                    rather than snapping into place. */}
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-4 text-[0.82rem] leading-relaxed transition-[opacity,transform,translate] duration-500 ease-out motion-reduce:transition-none ${
                    status === 'sent' || status === 'error'
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-1 opacity-0'
                  } ${status === 'error' ? 'field__error' : 'mono text-accent'}`}
                >
                  {status === 'sent' ? SENT_MESSAGE : status === 'error' ? error : ''}
                </p>
              </RevealItem>
            </Stagger>
          </form>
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

            <Stagger className="ledger mt-1" stagger={0.07} delay={0.1}>
              {facts.map((f) => {
                const valueClass = f.wrap
                  ? 'tabular link-underline break-all text-[0.95rem]'
                  : f.href
                    ? 'led__v link-underline'
                    : 'led__v';
                // Each value leans a hair toward its key on hover. Transform
                // only, and the rows are flex items so it applies cleanly.
                const lean =
                  'transition-transform duration-300 ease-out group-hover/led:-translate-x-[3px] motion-reduce:transition-none';
                return (
                  <RevealItem className="led group/led" key={f.k}>
                    <span className="led__k">{f.k}</span>
                    <span className="led__fill" aria-hidden />
                    {f.href ? (
                      <a
                        href={f.href}
                        target={f.external ? '_blank' : undefined}
                        rel={f.external ? 'noreferrer' : undefined}
                        className={`${valueClass} ${lean}`}
                      >
                        {f.v}
                      </a>
                    ) : (
                      <span className={`${valueClass} ${lean}`}>{f.v}</span>
                    )}
                  </RevealItem>
                );
              })}
            </Stagger>

            {/* Availability. Sits in the register in the ledger's own mono
                voice, deliberately unhighlighted — a stated fact, not a
                banner. */}
            <p className="mono mt-4 border-t border-line pt-4 text-[0.78rem] leading-relaxed text-dim">
              {POSITIONING.hero.availability}{' '}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-paper"
              >
                Resume
              </a>
            </p>

            <p className="mt-5 text-[0.75rem] leading-relaxed text-faint">
              Email is best — I read every message myself.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
