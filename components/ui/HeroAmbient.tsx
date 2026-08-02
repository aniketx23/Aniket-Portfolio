'use client';

import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { ComponentType } from 'react';

export type Brand = { key: string; color: string; Icon: ComponentType<{ className?: string }> };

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
      <AnimatePresence mode="wait">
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
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{
                opacity: { duration: 0.6, ease: EASE },
                scale: reduced
                  ? { duration: 0.6 }
                  : { duration: 7, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <active.Icon />
            </motion.div>

            {/* brand-tinted star shower */}
            {!reduced &&
              STREAKS.map((s, i) => (
                <motion.span
                  key={`${active.key}-${i}`}
                  className="absolute block rounded-full"
                  style={{
                    left: s.left,
                    top: 0,
                    width: 2,
                    height: s.len,
                    transformOrigin: 'top center',
                    rotate: '18deg',
                    background: `linear-gradient(to bottom, transparent, ${active.color})`,
                    willChange: 'transform, opacity',
                  }}
                  initial={{ y: '-22vh', opacity: 0 }}
                  animate={{ y: '120vh', opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: s.dur,
                    delay: s.delay,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                    ease: 'easeIn',
                  }}
                />
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
