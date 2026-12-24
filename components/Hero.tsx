'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import SpaceBackdrop from '@/components/ui/SpaceBackdrop';
import HeroAmbient, { type Brand } from '@/components/ui/HeroAmbient';
import { IDENTITY, SOCIALS, COPY_BANK, POSITIONING } from '@/data/content';
import { EASE_OUT_EXPO } from '@/lib/motion';

/**
 * The h1 is the canonical positioning line, split into display lines without
 * duplicating the copy — `POSITIONING.hero.h1` stays the single source of truth,
 * and these word offsets only decide where it breaks.
 */
const HEADLINE = (() => {
  const w = POSITIONING.hero.h1.split(' ');
  return [w.slice(0, 2).join(' '), w.slice(2, 4).join(' '), w.slice(4).join(' ')];
})();

/** The line that gets the gold + glow — "operating systems", the thing I actually build. */
const GOLD_LINE = 1;

// The headline block is wider and shorter than the old poster-word stack, so the
// floating icons sit further out to stay clear of the text and its glow.
// Each brand gets its own streak tilt so the three hovers read as distinct
// weather rather than the same shower recoloured. Angles lean away from the
// icon's own corner, so the shower appears to blow off the icon you touched.
const floatingSocials = [
  {
    icon: FaGithub,
    href: SOCIALS.github,
    label: 'GitHub',
    color: '#b7a6ff',
    angle: 18,
    pos: 'right-[-5rem] top-[-3rem] lg:right-[-7rem]',
    delay: 0.9,
  },
  {
    icon: FaLinkedin,
    href: SOCIALS.linkedin,
    label: 'LinkedIn',
    color: '#48a6ff',
    angle: -24,
    pos: 'left-[-5.5rem] top-[34%] lg:left-[-7.5rem]',
    delay: 1.05,
  },
  {
    icon: Mail,
    href: `mailto:${SOCIALS.email}`,
    label: 'Email',
    color: '#f0bd68',
    angle: 6,
    pos: 'right-[-5rem] bottom-[1.5rem] lg:right-[-7rem]',
    delay: 1.2,
  },
];

export default function Hero() {
  const [active, setActive] = useState<Brand | null>(null);

  // The reveal used to run behind the preloader and be over before the curtain
  // lifted, so nobody ever saw it. Hold at "hidden" until the intro says it is done.
  const [revealed, setRevealed] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onDone = () => setRevealed(true);
    window.addEventListener('preloader:done', onDone);
    // The intro may have finished (or been skipped) before this mounted.
    const tCatchUp = setTimeout(() => {
      if (window.__preloaderDone) setRevealed(true);
    }, 0);
    // Safety net: an unanimated headline is fine, an invisible one is not. The
    // curtain is hard-capped at 1.2s, so this sits just past that plus a little
    // hydration slack — late enough not to pre-empt the real signal and reveal
    // under the curtain, early enough that a missed signal is never visible.
    const tSafety = setTimeout(() => setRevealed(true), 1700);
    return () => {
      window.removeEventListener('preloader:done', onDone);
      clearTimeout(tCatchUp);
      clearTimeout(tSafety);
    };
  }, []);

  // Reduced motion skips the wait and the movement entirely.
  const shown = revealed || !!prefersReduced;
  const state = shown ? 'visible' : 'hidden';

  // 0.6s rather than 0.9s: the last headline line is the LCP element, so its
  // delay + duration is added directly to the largest paint. Combined with the
  // tighter stagger below the whole reveal lands in ~0.9s, inside the brief's
  // "under 1.2s" load budget.
  const fade = {
    hidden: { opacity: 0, y: 18 },
    visible: (d = 0) => ({
      opacity: 1,
      y: 0,
      transition: prefersReduced
        ? { duration: 0 }
        : { duration: 0.6, ease: EASE_OUT_EXPO, delay: d },
    }),
  };

  return (
    // `data-brand-active` drives the CSS that fades the white shower out while
    // a brand is hovered. An attribute rather than a prop, so SpaceBackdrop
    // stays a server component instead of re-rendering on every hover.
    <section
      id="home"
      data-brand-active={active ? '' : undefined}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-20"
    >
      <SpaceBackdrop />
      <HeroAmbient active={active} />

      {/* Top-left — name + where. The role now sits above the headline, so this
          no longer repeats it. */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate={state}
        custom={0.5}
        className="absolute left-[clamp(1rem,5vw,5.5rem)] top-[21%] hidden max-w-[16rem] text-right md:block"
      >
        <p className="mono text-[0.72rem] uppercase leading-[1.9] tracking-[0.18em] text-faint">
          {IDENTITY.name} ·<br />
          {IDENTITY.location}
        </p>
      </motion.div>

      {/* Bottom-right — same structure, the specifics */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate={state}
        custom={0.65}
        className="absolute right-[clamp(1rem,5vw,5.5rem)] bottom-[19%] hidden max-w-[17rem] md:block"
      >
        <p className="mono text-[0.72rem] uppercase leading-[1.9] tracking-[0.18em] text-faint">
          AI-assisted procurement,<br />
          expense &amp; workflow<br />
          platforms — live in<br />
          production.
        </p>
      </motion.div>

      {/* Right edge — vertical availability */}
      <div className="absolute right-3 top-1/2 hidden -translate-y-1/2 [writing-mode:vertical-rl] lg:block">
        <span className="mono text-[0.66rem] uppercase tracking-[0.32em] text-faint">
          Open to roles
        </span>
      </div>

      {/* Center — the positioning line, with floating clickable socials around it */}
      <div className="relative z-10">
        {floatingSocials.map((s) => {
          const brand: Brand = { key: s.label, color: s.color, angle: s.angle, Icon: s.icon };
          return (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={s.label}
              data-cursor={s.label}
              variants={fade}
              initial="hidden"
              animate={state}
              custom={s.delay}
              whileHover={{ scale: 1.18 }}
              onHoverStart={() => setActive(brand)}
              onHoverEnd={() => setActive(null)}
              onFocus={() => setActive(brand)}
              onBlur={() => setActive(null)}
              className={`absolute z-20 hidden md:block ${s.pos}`}
            >
              <motion.span
                className="block"
                animate={{
                  y: [0, -8, 0],
                  color: active ? active.color : 'var(--faint)',
                  filter: active
                    ? `drop-shadow(0 0 18px color-mix(in oklab, ${active.color} 85%, transparent))`
                    : 'drop-shadow(0 0 0 rgba(0,0,0,0))',
                }}
                transition={{
                  y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: s.delay },
                  color: { duration: 0.45, ease: EASE_OUT_EXPO },
                  filter: { duration: 0.45, ease: EASE_OUT_EXPO },
                }}
              >
                <s.icon size={44} />
              </motion.span>
            </motion.a>
          );
        })}

        {/* The role, short and quiet, leading into the headline */}
        <motion.p
          variants={fade}
          initial="hidden"
          animate={state}
          custom={0.06}
          className="mono mb-5 text-center text-[clamp(0.62rem,1.5vw,0.78rem)] uppercase leading-none tracking-[0.3em] text-accent/85"
        >
          {POSITIONING.hero.role}
        </motion.p>

        <h1 className="text-center">
          {HEADLINE.map((line, i) => (
            <motion.span
              key={line}
              variants={fade}
              initial="hidden"
              animate={state}
              custom={0.12 + i * 0.08}
              className={`display block leading-[1.06] tracking-[-0.005em] ${
                i === GOLD_LINE ? 'text-accent' : 'text-paper'
              }`}
              style={{
                fontSize: 'clamp(1.75rem, 5.5vw, 4.25rem)',
                fontWeight: 600,
                // The product noun carries the glow; the rest stays calm so the
                // highlight actually reads as emphasis.
                textShadow:
                  i === GOLD_LINE
                    ? '0 0 26px color-mix(in oklab, var(--accent) 58%, transparent), 0 0 64px color-mix(in oklab, var(--accent) 34%, transparent)'
                    : '0 0 45px color-mix(in oklab, var(--accent) 22%, transparent), 0 0 90px color-mix(in oklab, var(--paper) 12%, transparent)',
              }}
            >
              {line}
            </motion.span>
          ))}
        </h1>
      </div>

      {/* Sub-headline — plain-language version of the promise, above the CTA */}
      <motion.p
        variants={fade}
        initial="hidden"
        animate={state}
        custom={0.7}
        className="relative z-10 mt-7 max-w-[34rem] text-center text-[0.98rem] leading-relaxed text-dim"
      >
        {POSITIONING.hero.subheadline}
      </motion.p>

      {/* Availability — the hiring signal, stated once in the first viewport */}
      <motion.p
        variants={fade}
        initial="hidden"
        animate={state}
        custom={0.74}
        className="relative z-10 mt-4 max-w-[36rem] text-center mono text-[0.68rem] uppercase leading-relaxed tracking-[0.16em] text-accent"
      >
        {POSITIONING.hero.availability}
      </motion.p>

      {/* Center CTA — resume first, selected work second */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate={state}
        custom={0.82}
        className="relative z-20 mt-9 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Resume"
          aria-label="View resume — opens in a new tab"
          className="btn group relative overflow-hidden border border-[color-mix(in_oklab,var(--accent)_55%,var(--line))] px-7 py-3.5 text-paper"
          style={{ boxShadow: '0 0 40px -12px color-mix(in oklab, var(--accent) 60%, transparent)' }}
        >
          <span className="relative z-10 flex items-center gap-2">
            {COPY_BANK.buttons.heroResume}
            <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </a>
        <a href="#work" data-cursor="Selected work" className="btn btn-ghost">
          {COPY_BANK.buttons.heroWork}
          <ArrowRight size={17} />
        </a>
      </motion.div>

      {/* Mobile socials row */}
      <motion.div
        variants={fade}
        initial="hidden"
        animate={state}
        custom={0.9}
        className="relative z-20 mt-8 flex items-center gap-3 md:hidden"
      >
        {floatingSocials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={s.label}
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-dim transition-colors hover:text-accent"
          >
            <s.icon size={20} />
          </a>
        ))}
      </motion.div>
    </section>
  );
}
