'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Lenis-driven inertial scrolling.
 *
 * Also takes over in-page anchor navigation so `#work` links glide instead of
 * jumping — native `scroll-behavior: smooth` is disabled in globals.css because
 * it fights Lenis for control of the scroll position.
 *
 * Fully disabled under `prefers-reduced-motion`, where native scrolling is used.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      // lerp tracks the wheel each frame (snappy) instead of a long duration
      // settle, which read as "stuck". Lower = more inertia, higher = tighter.
      lerp: 0.12,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const onAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest?.(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;

      const target = document.querySelector(id);
      if (!target) return;

      event.preventDefault();
      // Offset clears the fixed navigation bar.
      lenis.scrollTo(target as HTMLElement, { offset: -80, duration: 0.9 });
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
