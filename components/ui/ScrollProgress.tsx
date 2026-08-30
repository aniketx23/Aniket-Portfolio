'use client';

import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Hi-vis reading-progress bar pinned to the top of the viewport.
 * Springs so it glides rather than snapping frame-to-frame with the scroll.
 *
 * Under reduced motion the spring is dropped and the bar tracks scroll
 * directly — still useful as an indicator, without the easing overshoot.
 */
export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 right-0 top-0 z-[90] h-[2px] origin-left"
      style={{ scaleX: reduce ? scrollYProgress : smooth, background: 'var(--grad)' }}
    />
  );
}
