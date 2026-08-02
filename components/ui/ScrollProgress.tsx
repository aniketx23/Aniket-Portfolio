'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Hi-vis reading-progress bar pinned to the top of the viewport.
 * Springs so it glides rather than snapping frame-to-frame with the scroll.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 right-0 top-0 z-[90] h-[2px] origin-left"
      style={{ scaleX, background: 'var(--grad)' }}
    />
  );
}
