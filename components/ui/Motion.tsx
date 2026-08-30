'use client';

import { useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { VIEWPORT, EASE_OUT_EXPO, maskWord, drawLine, staggerParent } from '@/lib/motion';

/**
 * Shared motion pieces for the page's section work.
 *
 * Every effect here is transform/opacity only — see the note in lib/motion.ts.
 * Each one also collapses to a static, already-arrived state under
 * `prefers-reduced-motion`, so a section never depends on motion to be legible.
 */

/* ------------------------------------------------------------------ MaskText */

/**
 * Headline reveal: each word rides up from behind its own clipping edge.
 * Words are separate inline-blocks so the clip is per-word, which reads much
 * crisper than fading a whole paragraph.
 */
export function MaskText({
  text,
  className,
  stagger = 0.055,
  delay = 0,
  as: Tag = 'span',
}: {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
}) {
  const reduce = useReducedMotion();
  const words = text.split(' ');

  if (reduce) return <Tag className={className}>{text}</Tag>;

  return (
    <Tag className={className}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        variants={staggerParent(stagger, delay)}
        className="inline"
      >
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            // The clip lives on this wrapper; the inner span is what moves.
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span variants={maskWord} className="inline-block">
              {word}
              {i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/* --------------------------------------------------------------------- Sheen */

/**
 * A gold light sweep that crosses the parent once on hover. The parent needs
 * `group relative overflow-hidden`. Pure translate — no filter, no blur.
 */
export function Sheen({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[color-mix(in_oklab,var(--accent)_22%,transparent)] to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[300%] motion-reduce:hidden ${className}`}
    />
  );
}

/* ------------------------------------------------------------------ TiltCard */

/**
 * Pointer-reactive tilt, capped at a few degrees so it reads as weight rather
 * than a gimmick. Driven by motion values, so tracking the pointer never
 * triggers a React render.
 */
export function TiltCard({
  children,
  className = '',
  max = 5,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const rx = useSpring(useMotionValue(0), { stiffness: 260, damping: 26, mass: 0.5 });
  const ry = useSpring(useMotionValue(0), { stiffness: 260, damping: 26, mass: 0.5 });

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * max * 2);
        rx.set(-py * max * 2);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ Magnetic */

/** Nudges toward the pointer, then springs back. For buttons and small targets. */
export function Magnetic({
  children,
  className = '',
  strength = 0.28,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 22, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 22, mass: 0.4 });

  if (reduce) return <span className={className}>{children}</span>;

  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ---------------------------------------------------------------- ScrollRail */

/**
 * A vertical hairline that fills as the section scrolls past — the progress of
 * a list, drawn. `scaleY` only, so it is a compositor animation.
 */
export function ScrollRail({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 40%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <span ref={ref} aria-hidden className={`absolute inset-y-0 w-px bg-line ${className}`}>
      <motion.span
        className="absolute inset-0 origin-top bg-accent"
        style={{ scaleY: reduce ? 1 : scaleY }}
      />
    </span>
  );
}

/* ------------------------------------------------------------------ DrawRule */

/** A hairline that draws itself left-to-right when scrolled into view. */
export function DrawRule({ className = '' }: { className?: string }) {
  return (
    <motion.span
      aria-hidden
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={drawLine}
      className={`block h-px origin-left bg-line ${className}`}
    />
  );
}

/* -------------------------------------------------------------- ParallaxItem */

/**
 * Gentle scroll parallax, capped low so it never fights the reading position.
 * `distance` is total travel in px across the element's visible range.
 */
export function ParallaxItem({
  children,
  className = '',
  distance = 40,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance / 2, -distance / 2]);

  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------- CountUpNumber */

/** Re-export point kept intentionally small: sections import EASE from here too. */
export { EASE_OUT_EXPO };
