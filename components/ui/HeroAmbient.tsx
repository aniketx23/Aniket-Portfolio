'use client';

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { ComponentType } from 'react';

export type Brand = {
  key: string;
  color: string;
  /** Streak tilt in degrees, so each brand's shower reads as its own weather. */
  angle?: number;
  Icon: ComponentType<{ className?: string }>;
};

const EASE = [0.16, 1, 0.3, 1] as const;

// Brand-tinted "star shower" — a spread of diagonal streaks that keep falling
// while a social is hovered. Fixed positions (SSR-safe, no hydration drift).
const STREAKS = [
  { left: '10%', len: 120, dur: 1.5, delay: 0.0 },
  { left: '22%', len: 90, dur: 1.9, delay: 0.6 },
  { left: '34%', len: 140, dur: 1.6, delay: 0.25 },
  { left: '47%', len: 100, dur: 2.1, delay: 0.9 },
  { left: '58%', len: 130, dur: 1.7, delay: 0.4 },
  { left: '69%', len: 95, dur: 2.0, delay: 1.1 },
  { left: '80%', len: 150, dur: 1.55, delay: 0.15 },
  { left: '90%', len: 110, dur: 1.85, delay: 0.75 },
];

/**
 * Brand-reactive hero backdrop. When a social icon is hovered/focused, the whole
 * hero "tunes" to that brand: a giant half-transparent glyph blooms behind the
 * headline, a soft radial wash tints the field, and coloured stars rain down.
 * Purely decorative, pointer-transparent, and calm under reduced motion.
 */
export default function HeroAmbient({ active }: { active: Brand | null }) {
  const reduced = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* No `mode="wait"`: hovering a second icon while the first is still
          exiting would otherwise queue the incoming brand behind a 0.55s exit
          and it would never bloom. Sync mode cross-fades the two layers, which
          is what overlapping absolutely-positioned washes want anyway. */}
      <AnimatePresence>
        {active && (
          <motion.div
            key={active.key}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            {/* soft brand wash behind the headline */}
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(58% 52% at 50% 44%, color-mix(in oklab, ${active.color} 20%, transparent), transparent 70%)`,
              }}
            />

            {/* giant ghost glyph — the signature "half-transparent" bloom */}
            <motion.div
              className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center [&>svg]:h-full [&>svg]:w-full"
              style={{
                width: 'min(72vw, 46rem)',
                height: 'min(72vw, 46rem)',
                color: active.color,
                mixBlendMode: 'screen',
                willChange: 'transform, opacity',
              }}
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{
                opacity: 0.28,
                scale: reduced ? 1 : [1, 1.05, 1],
              }}
              // The transition below is per-state, so without an explicit exit
              // transition the exiting `scale` inherits `repeat: Infinity` and
              // never settles — AnimatePresence then never unmounts the layer.
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4, ease: EASE } }}
              transition={{
                opacity: { duration: 0.6, ease: EASE },
                scale: reduced
                  ? { duration: 0.6 }
                  : { duration: 7, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <active.Icon />
            </motion.div>

            {/* Brand-tinted star shower.

                Two nested spans on purpose. Framer writes transforms as
                `translate… rotate(…)`, and CSS applies them right-to-left, so
                animating `y` on a rotated element tilts the streak but still
                drops it straight down. Rotating the OUTER span puts the inner
                span's `y` into the rotated frame, so each streak travels along
                its own tilt — the same diagonal the CSS ambient stars use via
                `rotate(var(--ang)) translateX(var(--dist))`. */}
            {!reduced &&
              STREAKS.map((s, i) => (
                <span
                  key={`${active.key}-${i}`}
                  className="absolute block"
                  style={{
                    left: s.left,
                    top: 0,
                    transformOrigin: 'top center',
                    transform: `rotate(${active.angle ?? 18}deg)`,
                  }}
                >
                  <motion.span
                    className="block rounded-full"
                    style={{
                      width: 2,
                      height: s.len,
                      background: `linear-gradient(to bottom, transparent, ${active.color})`,
                      willChange: 'transform, opacity',
                    }}
                    initial={{ y: '-22vh', opacity: 0 }}
                    animate={{ y: '140vh', opacity: [0, 1, 1, 0] }}
                    // Without a finite exit these `repeat: Infinity` streaks never
                    // settle, so AnimatePresence never unmounts the layer — every
                    // brand hovered left ~8 streaks looping forever at opacity 0.
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                    transition={{
                      duration: s.dur,
                      delay: s.delay,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                      ease: 'easeIn',
                    }}
                  />
                </span>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
