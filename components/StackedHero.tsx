'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Hero from './Hero';

/**
 * Pins the hero at the top and, as the page scrolls up over it, gently pushes it
 * back — scaling down and dimming — so the next section reads as a card rising
 * from below while the hero settles behind it.
 *
 * Transforms are driven by window scroll over the first viewport (reliable even
 * though the wrapper is sticky).
 */
export default function StackedHero() {
  const { scrollY } = useScroll();
  const [vh, setVh] = useState(900);
  const reduce = useReducedMotion();

  useEffect(() => {
    const update = () => setVh(window.innerHeight);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // scale + opacity only: both are compositor-only. An animated `filter: blur()`
  // here re-rasterizes the entire hero layer every scroll frame.
  const scale = useTransform(scrollY, [0, vh], [1, 0.9]);
  const opacity = useTransform(scrollY, [0, vh * 0.9], [1, 0.25]);

  return (
    <div className="sticky top-0 z-0 h-[100svh] overflow-hidden">
      <motion.div
        style={reduce ? undefined : { scale, opacity }}
        className={`h-full origin-center${reduce ? '' : ' will-change-transform'}`}
      >
        <Hero />
      </motion.div>
    </div>
  );
}
