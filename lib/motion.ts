import type { Variants, Transition } from 'framer-motion';

/**
 * Shared motion language.
 *
 * Two rules keep the whole site feeling like one system:
 *  1. Everything decelerates (expo/quart out) — nothing eases in and out.
 *  2. Distances stay small (16–40px). Motion should read as settling, not travelling.
 */

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const;

export const SPRING: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 30,
  mass: 0.6,
};

/** Softer spring for larger surfaces (panels, cards) that shouldn't overshoot much. */
export const SPRING_SOFT: Transition = {
  type: 'spring',
  stiffness: 220,
  damping: 32,
  mass: 0.9,
};

/** Viewport config shared by every scroll reveal — fires once, slightly before entry. */
export const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' } as const;

/** Parent that staggers its children. Children must use `childVariants`. */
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

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: EASE_OUT_QUART } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: EASE_OUT_EXPO },
  },
};

/** Clip-path wipe — used for section headers and imagery. */
export const wipeUp: Variants = {
  hidden: { opacity: 0, y: 32, clipPath: 'inset(100% 0% 0% 0%)' },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 1, ease: EASE_OUT_EXPO },
  },
};

/** A single word/line in a text reveal. Masked by an `overflow-hidden` parent. */
export const textChild: Variants = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_OUT_EXPO },
  },
};

/** Horizontal line that draws itself out from the left. */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.1, ease: EASE_OUT_EXPO },
  },
};
