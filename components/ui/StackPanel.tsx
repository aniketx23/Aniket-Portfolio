'use client';

import { createContext, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';

/**
 * True once this stacked page has risen far enough to be the active page.
 * Children read it to trigger their element reveals — `whileInView` can't be
 * trusted inside a transformed sticky ancestor, so the panel drives the cue.
 * Defaults to `true` so a component used outside a panel still reveals.
 */
export const StackRevealContext = createContext(true);

/**
 * A full-height "page" that pins at the top and recedes (scale down, dim, blur)
 * as the next stacked panel rises over it — the same going-back motion as the
 * hero. Renders as a rounded card with a solid background so it cleanly covers
 * whatever is pinned behind it.
 *
 * Recede is driven by window scroll over the one viewport after this panel pins
 * (measured from its document position — reliable despite being sticky).
 */
export default function StackPanel({ children, z = 10 }: { children: ReactNode; z?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [start, setStart] = useState(0);
  const [vh, setVh] = useState(900);
  const [maxCurve, setMaxCurve] = useState(80);
  const [revealed, setRevealed] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      setStart(el.getBoundingClientRect().top + window.scrollY);
      setVh(window.innerHeight);
      setMaxCurve(Math.max(48, Math.min(96, window.innerWidth * 0.06)));
    };
    measure();
    const t = setTimeout(measure, 400);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Reveal cue fires once, as the page is ~halfway through rising into place.
  const threshold = start - vh * 0.45;
  useEffect(() => {
    if (!revealed && start > 0 && window.scrollY >= threshold) setRevealed(true);
  }, [threshold, revealed, start]);
  useMotionValueEvent(scrollY, 'change', (v) => {
    if (!revealed && start > 0 && v >= threshold) setRevealed(true);
  });

  // Recede uses scale + opacity only. An animated `filter: blur()` on a
  // full-viewport element is not compositor-only — it forces a gaussian
  // re-rasterization of the whole layer every frame, which measured as the
  // dominant scroll cost (median frame 33.3ms -> 16.9ms once removed).
  const scale = useTransform(scrollY, [start, start + vh], [1, 0.92]);
  const opacity = useTransform(scrollY, [start + vh * 0.45, start + vh], [1, 0.3]);
  // Top edge arcs while the panel rises, then flattens level with the screen
  // by the time its top reaches the viewport middle — the bend only shows
  // during scroll, and the settled page reads as a normal flat sheet.
  const curve = useTransform(scrollY, [start - vh, start - vh * 0.5], [maxCurve, 0]);
  const topRadius = useMotionTemplate`50% ${curve}px`;

  return (
    <div ref={ref} className="sticky top-0 min-h-[100svh]" style={{ zIndex: z }}>
      <motion.div
        style={
          reduce
            ? undefined
            : {
                scale,
                opacity,
                borderTopLeftRadius: topRadius,
                borderTopRightRadius: topRadius,
              }
        }
        className={`flex min-h-[100svh] origin-top flex-col justify-center border-t border-[color-mix(in_oklab,var(--paper)_14%,transparent)] bg-bg shadow-[0_-28px_70px_-12px_rgba(0,0,0,0.9)]${reduce ? '' : ' will-change-transform'}`}
      >
        <StackRevealContext.Provider value={revealed}>{children}</StackRevealContext.Provider>
      </motion.div>
    </div>
  );
}
