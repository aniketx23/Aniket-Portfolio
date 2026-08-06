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

    // Lenis is skipped under reduced motion, but the anchor fix below is not:
    // native anchor jumps hit the same sticky problem.
    const lenis = prefersReduced
      ? null
      : new Lenis({
          // lerp tracks the wheel each frame (snappy) instead of a long duration
          // settle, which read as "stuck". Lower = more inertia, higher = tighter.
          lerp: 0.12,
          smoothWheel: true,
          touchMultiplier: 1.5,
        });

    let frame = 0;
    if (lenis) {
      const raf = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    }

    const onAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest?.(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;

      const target = document.querySelector(id) as HTMLElement | null;
      if (!target) return;

      event.preventDefault();

      // The page is built from sticky stacked panels, and a pinned sticky element
      // reports its *pinned* position — both via getBoundingClientRect and via
      // offsetTop. Resolving `#home` from halfway down the page therefore lands on
      // "where you already are" instead of the top. Sticky boxes still occupy
      // their static slot in layout, so switching them to static for one
      // measurement exposes the real document position without moving anything.
      const pinned: HTMLElement[] = [];
      for (let el: HTMLElement | null = target; el; el = el.parentElement) {
        if (getComputedStyle(el).position === 'sticky') pinned.push(el);
      }
      for (const el of pinned) el.style.position = 'static';
      const documentY = window.scrollY + target.getBoundingClientRect().top;
      for (const el of pinned) el.style.position = '';

      // Offset clears the fixed navigation bar.
      const y = Math.max(0, documentY - 80);
      if (lenis) lenis.scrollTo(y, { duration: 0.9 });
      else window.scrollTo({ top: y });
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      if (lenis) {
        cancelAnimationFrame(frame);
        lenis.destroy();
      }
    };
  }, []);

  return null;
}
