'use client';

import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Monogram for the portfolio: an "A" raised over a ledger baseline — the mark of
 * "The Operator's Record". Legs in paper (dark surfaces) or ink (light surfaces),
 * with an accent crossbar and account-book rule.
 *
 * `animate` stroke-draws each stroke in sequence (used in the intro); otherwise
 * it renders statically (used in the nav).
 */
export default function LogoMark({
  size = 88,
  animate = false,
  tone = 'paper',
  className,
}: {
  size?: number;
  animate?: boolean;
  /** Leg color: 'paper' for dark surfaces, 'ink' for light surfaces. */
  tone?: 'paper' | 'ink';
  className?: string;
}) {
  const leg = tone === 'ink' ? 'var(--bg)' : 'var(--paper)';
  const stroke = (delay: number, duration: number) =>
    animate
      ? {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: {
            pathLength: { delay, duration, ease: EASE },
            opacity: { delay, duration: 0.2 },
          },
        }
      : {};

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden
    >
      {/* left leg */}
      <motion.path
        d="M23 82 L50 18"
        stroke={leg}
        strokeWidth="6.5"
        strokeLinecap="round"
        {...stroke(0.15, 0.7)}
      />
      {/* right leg */}
      <motion.path
        d="M50 18 L77 82"
        stroke={leg}
        strokeWidth="6.5"
        strokeLinecap="round"
        {...stroke(0.32, 0.7)}
      />
      {/* crossbar (accent) */}
      <motion.path
        d="M34 58 L66 58"
        stroke="var(--accent)"
        strokeWidth="6.5"
        strokeLinecap="round"
        {...stroke(0.85, 0.45)}
      />
      {/* ledger baseline (accent, quiet) */}
      <motion.path
        d="M12 93 L88 93"
        stroke="var(--accent)"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity={0.55}
        {...stroke(1.05, 0.5)}
      />
    </svg>
  );
}
