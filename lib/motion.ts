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

/**
 * Everything below is compositor-only: `transform` and `opacity`, nothing else.
 *
 * This is a hard rule, not a preference. Measured on this page, animating
 * `filter`, `width/height`, `border-radius` or `box-shadow` forces a paint or
 * layout on every frame and drops the hero from 60fps to ~30fps. Reach for a
 * variant here before inventing one; if a new variant needs a property that is
 * not transform or opacity, it does not belong in this file.
 */

/** Rise + settle, further than fadeUp — for section-level blocks. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT_EXPO } },
};

/** Enter from the side. `slideIn(-1)` from the left, `slideIn(1)` from the right. */
export const slideIn = (dir: -1 | 1 = 1, distance = 48): Variants => ({
  hidden: { opacity: 0, x: dir * distance },
  visible: { opacity: 1, x: 0, transition: { duration: 0.85, ease: EASE_OUT_EXPO } },
});

/** Settle in from slightly small — good for cards and tiles. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 18 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT_EXPO },
  },
};

/** A word inside <MaskText>: rides up from under its own clipping line. */
export const maskWord: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.85, ease: EASE_OUT_EXPO } },
};

/** A rule/underline that draws itself. Pair with `origin-left`. */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1.1, ease: EASE_OUT_EXPO } },
};

/** A vertical rail that draws downward. Pair with `origin-top`. */
export const drawRail: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 1.2, ease: EASE_OUT_EXPO } },
};
