'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, type MotionValue } from 'framer-motion';

/**
 * Two-mode cursor:
 *  - over the hero (#home): a gooey "slime" blob — a leader disc plus trailing
 *    discs fused by an SVG goo filter, stretching while moving;
 *  - everywhere else: a clean dot + trailing ring that grows on interactive
 *    targets and fills into a contextual label (data-cursor="…").
 * Both use mix-blend-difference. Fine-pointer, non-reduced-motion only.
 *
 * Smoothness: every moving layer is promoted to its own GPU compositor layer
 * (will-change: transform). This isolates the goo filter + blend so only the
 * cursor layer re-rasterises each frame instead of forcing a full-page repaint
 * under the fixed overlay — the behaviour is unchanged, the cost isn't.
 */
const goo = (stiffness: number) => ({ stiffness, damping: 20, mass: 1.15 });

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-500);
  const y = useMotionValue(-500);

  // Slime chain (hero)
  const x1 = useSpring(x, goo(260)); const y1 = useSpring(y, goo(260));
  const x2 = useSpring(x, goo(190)); const y2 = useSpring(y, goo(190));
  const x3 = useSpring(x, goo(145)); const y3 = useSpring(y, goo(145));
  const x4 = useSpring(x, goo(110)); const y4 = useSpring(y, goo(110));
  const x5 = useSpring(x, goo(82));  const y5 = useSpring(y, goo(82));
  const x6 = useSpring(x, goo(60));  const y6 = useSpring(y, goo(60));

  // Ring (rest of the site) — tighter, responsive
  const rx = useSpring(x, { stiffness: 400, damping: 34, mass: 0.45 });
  const ry = useSpring(y, { stiffness: 400, damping: 34, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || prefersReduced) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, [data-cursor]';
    let overHeroNow = true;
    let activeNow = false;
    let labelNow: string | null = null;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement;
      // Only touch React state when a boundary actually changes — avoids a
      // re-render on every single pointermove.
      const oh = Boolean(el.closest?.('#home'));
      if (oh !== overHeroNow) { overHeroNow = oh; setOverHero(oh); }
      const hit = el.closest?.(INTERACTIVE) as HTMLElement | null;
      const isActive = Boolean(hit);
      if (isActive !== activeNow) { activeNow = isActive; setActive(isActive); }
      const lbl = hit?.dataset.cursor ?? null;
      if (lbl !== labelNow) { labelNow = lbl; setLabel(lbl); }
    };
    const onLeave = () => { x.set(-500); y.set(-500); };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [x, y]);

  if (!enabled) return null;

  const g = pressed ? 0.85 : 1;
  const blobs: { x: MotionValue<number>; y: MotionValue<number>; size: number }[] = [
    { x: x1, y: y1, size: 62 * g }, { x: x2, y: y2, size: 58 * g },
    { x: x3, y: y3, size: 52 * g }, { x: x4, y: y4, size: 46 * g },
    { x: x5, y: y5, size: 40 * g }, { x: x6, y: y6, size: 32 * g },
  ];

  const ringSize = label ? 96 : active ? 46 : 26;

  return (
    <>
      {/* Goo filter for the slime */}
      <svg className="pointer-events-none fixed h-0 w-0" aria-hidden>
        <defs>
          <filter id="cursor-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="13" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -12" />
          </filter>
        </defs>
      </svg>

      {overHero ? (
        /* ---- Hero: slime ---- */
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[100]"
          style={{
            filter: 'url(#cursor-goo)',
            mixBlendMode: 'difference',
            // Own compositor layer → isolates the filter+blend to this layer
            // so the page underneath isn't repainted every frame.
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        >
          {blobs.map((b, i) => (
            <motion.span
              key={i}
              className="absolute left-0 top-0 rounded-full bg-white"
              style={{ x: b.x, y: b.y, translateX: '-50%', translateY: '-50%', willChange: 'transform' }}
              animate={{ width: b.size, height: b.size }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, mass: 0.5 }}
            />
          ))}
        </div>
      ) : (
        /* ---- Rest of site: dot + ring ---- */
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-paper"
            style={{ x, y, translateX: '-50%', translateY: '-50%', mixBlendMode: 'difference', willChange: 'transform' }}
            animate={{ opacity: active ? 0 : 1, scale: pressed ? 0.6 : 1 }}
            transition={{ duration: 0.18 }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full border"
            style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%', willChange: 'transform' }}
            animate={{
              width: ringSize,
              height: ringSize,
              scale: pressed ? 0.85 : 1,
              borderColor: active || label ? 'var(--accent)' : 'color-mix(in oklab, var(--paper) 42%, transparent)',
              backgroundColor: label ? 'var(--accent)' : active ? 'color-mix(in oklab, var(--accent) 12%, transparent)' : 'transparent',
            }}
            transition={{ type: 'spring', stiffness: 340, damping: 28, mass: 0.5 }}
          >
            {label && (
              <motion.span
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="mono px-2 text-center text-[9px] font-semibold uppercase leading-tight tracking-[0.12em]"
                style={{ color: 'var(--accent-ink)' }}
              >
                {label}
              </motion.span>
            )}
          </motion.div>
        </>
      )}
    </>
  );
}
