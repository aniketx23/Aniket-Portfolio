'use client';

import { motion } from 'framer-motion';
import { VIEWPORT, textChild, staggerParent } from '@/lib/motion';

type TextRevealProps = {
  text: string;
  className?: string;
  /** Gap between words, in seconds. */
  stagger?: number;
  delay?: number;
  /** Play immediately on mount instead of waiting for scroll (use in the hero). */
  immediate?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
};

/**
 * Word-by-word masked reveal: each word sits in an `overflow-hidden` box and
 * slides up from below the line, so words appear to rise out of the page.
 *
 * The full string is exposed to assistive tech via `aria-label`, and the split
 * words are hidden from it — otherwise screen readers announce each word
 * as a separate fragment.
 */
export default function TextReveal({
  text,
  className = '',
  stagger = 0.045,
  delay = 0,
  immediate = false,
  as = 'h2',
}: TextRevealProps) {
  const words = text.split(' ');
  const MotionTag = motion[as];

  const animationProps = immediate
    ? { animate: 'visible' as const }
    : { whileInView: 'visible' as const, viewport: VIEWPORT };

  return (
    <MotionTag
      className={className}
      aria-label={text}
      initial="hidden"
      {...animationProps}
      variants={staggerParent(stagger, delay)}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          // `pb` gives descenders (g, y, p) room so the mask doesn't clip them.
          className="inline-flex overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span variants={textChild} className="inline-block will-change-transform">
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
