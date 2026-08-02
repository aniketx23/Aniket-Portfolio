'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion';
import Hero from './Hero';

/**
 * Pins the hero at the top and, as the page scrolls up over it, gently pushes it
 * back — scaling down, dimming, and blurring — so the next section reads as a
 * card rising from below while the hero settles behind it.
 *
 * Transforms are driven by window scroll over the first viewport (reliable even
 * though the wrapper is sticky).
 */
export default function StackedHero() {
  const { scrollY } = useScroll();
  const [vh, setVh] = useState(900);

  useEffect(() => {
    const update = () => setVh(window.innerHeight);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const scale = useTransform(scrollY, [0, vh], [1, 0.9]);
  const opacity = useTransform(scrollY, [0, vh * 0.9], [1, 0.25]);
  const blurPx = useTransform(scrollY, [0, vh], [0, 10]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;

  return (
    <div className="sticky top-0 z-0 h-[100svh] overflow-hidden">
      <motion.div style={{ scale, opacity, filter }} className="h-full origin-center will-change-transform">
        <Hero />
      </motion.div>
    </div>
  );
}
