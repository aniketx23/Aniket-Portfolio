'use client';

import { useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { getTech } from '@/lib/tech';
import { SPRING } from '@/lib/motion';

/**
 * A professional brand logo that rises and glows in its brand colour on hover,
 * and stays lifted when clicked (tap-friendly). One control for every place the
 * site shows a tech stack.
 *
 * - `tile`  — square card with the name underneath (grids/showcases).
 * - `chip`  — compact inline pill with the name beside the logo (dense rows).
 */
export default function TechLogo({
  name,
  variant = 'tile',
}: {
  name: string;
  variant?: 'tile' | 'chip';
}) {
  const [pinned, setPinned] = useState(false);
  const reduce = useReducedMotion();
  const { Icon, color } = getTech(name);
  const lift = reduce ? 0 : variant === 'tile' ? -10 : -5;

  const glow = (
    <span
      aria-hidden
      className={`pointer-events-none absolute rounded-[inherit] blur-xl transition-opacity duration-300 group-hover:opacity-70 ${
        pinned ? 'opacity-70' : 'opacity-0'
      }`}
      style={{
        inset: variant === 'tile' ? '-8%' : '-25%',
        background: 'radial-gradient(circle at center, var(--brand) 0%, transparent 70%)',
      }}
    />
  );

  const shared = {
    type: 'button' as const,
    onClick: () => setPinned((v) => !v),
    'aria-pressed': pinned,
    animate: { y: pinned ? lift : 0 },
    whileHover: { y: lift },
    transition: SPRING,
    style: { '--brand': color } as CSSProperties,
  };

  if (variant === 'chip') {
    return (
      <motion.button
        {...shared}
        className="group relative inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2/40 px-2.5 py-1.5 text-[0.78rem] text-paper outline-none transition-colors hover:border-[color-mix(in_oklab,var(--brand)_55%,var(--line))]"
      >
        {glow}
        <Icon aria-hidden size={15} className="relative text-[color:var(--brand)]" />
        <span className="relative">{name}</span>
      </motion.button>
    );
  }

  return (
    <motion.button
      {...shared}
      className="group relative flex w-full flex-col items-center gap-2 rounded-xl border border-line bg-surface-2/40 px-2 py-3.5 outline-none transition-colors hover:border-[color-mix(in_oklab,var(--brand)_45%,var(--line))]"
    >
      {glow}
      <Icon aria-hidden size={28} className="relative text-[color:var(--brand)]" />
      <span className="relative mono text-center text-[0.56rem] uppercase leading-tight tracking-[0.08em] text-faint transition-colors group-hover:text-paper">
        {name}
      </span>
    </motion.button>
  );
}
