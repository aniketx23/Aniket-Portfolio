import type { Variants, Transition } from 'framer-motion';

/**
 * Shared motion language.
 *
 * Two rules keep the whole site feeling like one system:
 *  1. Everything decelerates (expo out) — nothing eases in and out.
 *  2. Distances stay small (16–40px). Motion should read as settling, not travelling.
 *
 * Everything here is consumed by at least one component. Add a variant when a
 * component needs it, not in anticipation of one.
 */

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const SPRING: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 30,
  mass: 0.6,
};

/** Viewport config shared by every scroll reveal — fires once, slightly before entry. */
export const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' } as const;

/** Parent that staggers its children. Children must use `fadeUp`. */
export const staggerParent = (stagger = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT_EXPO },
  },
};
