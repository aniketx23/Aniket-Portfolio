'use client';

import type { ReactNode, ElementType } from 'react';
import { motion, type Variants } from 'framer-motion';
import { VIEWPORT, fadeUp, staggerParent } from '@/lib/motion';

type RevealProps = {
  children: ReactNode;
  /** Seconds to wait before the reveal starts. */
  delay?: number;
  className?: string;
  as?: ElementType;
  variants?: Variants;
};

/**
 * Reveals its children once, when scrolled into view.
 * The default is a short rise + fade; pass `variants` to override.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
  variants = fadeUp,
}: RevealProps) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Gap between each child's start, in seconds. */
  stagger?: number;
  delay?: number;
  as?: ElementType;
};

/**
 * Parent wrapper that cascades its children into view.
 * Children must be `<RevealItem>` (or any element using the `fadeUp` variants).
 */
export function Stagger({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  as = 'div',
}: StaggerProps) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={staggerParent(stagger, delay)}
    >
      {children}
    </MotionTag>
  );
}

/**
 * A single child of `<Stagger>`. Inherits the parent's timing.
 *
 * `children` is optional: a purely decorative item — a rule that draws itself,
 * a bar that scales in — has nothing inside it but still needs to take its
 * turn in the parent's cascade.
 */
export function RevealItem({
  children,
  className,
  variants = fadeUp,
  as = 'div',
}: {
  children?: ReactNode;
  className?: string;
  variants?: Variants;
  as?: ElementType;
}) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <MotionTag className={className} variants={variants}>
      {children}
    </MotionTag>
  );
}
