'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { useAnimate, useReducedMotion } from 'framer-motion';
import { TECH_STACK } from '@/data/content';
import { getTech } from '@/lib/tech';

/** Seconds for the track to travel one full copy of the list. */
const LOOP_SECONDS = 42;

/**
 * The slice of Framer's playback controls this component actually uses —
 * Framer does not export the full interface as a public type.
 */
type Loop = { play: () => void; pause: () => void; stop: () => void };

/**
 * Both edges dissolve instead of clipping. This is a static style — the mask
 * is never animated, so it is composited once and costs nothing per frame.
 */
const EDGE_FADE = 'linear-gradient(90deg, transparent 0%, #000 9%, #000 91%, transparent 100%)';

const MASK: CSSProperties = {
  maskImage: EDGE_FADE,
  WebkitMaskImage: EDGE_FADE,
};

/**
 * The stack, running past. Two identical passes sit side by side and the track
 * translates exactly -50%, so the second pass lands where the first started and
 * the seam is invisible. Only the first pass is exposed to assistive tech.
 *
 * The loop is a single `x` keyframe animation — transform only, held on the
 * compositor — and it is suspended entirely when the visitor prefers reduced
 * motion. Hovering pauses playback rather than swapping any layout property.
 */
export default function TechMarquee() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const loop = useRef<Loop | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    // Reduced motion: park the track at its start and never schedule the loop.
    if (reducedMotion) {
      animate(scope.current, { x: '0%' }, { duration: 0 });
      return;
    }

    const controls = animate(
      scope.current,
      { x: ['0%', '-50%'] },
      { duration: LOOP_SECONDS, ease: 'linear', repeat: Infinity, repeatType: 'loop' },
    );
    loop.current = controls;

    return () => {
      loop.current = null;
      controls.stop();
    };
  }, [animate, reducedMotion, scope]);

  return (
    <section className="section-tight" aria-label="Tools I reach for">
      <div
        className="relative overflow-hidden"
        style={MASK}
        onMouseEnter={() => loop.current?.pause()}
        onMouseLeave={() => loop.current?.play()}
      >
        <div ref={scope} className="flex w-max" style={{ willChange: 'transform' }}>
          {[0, 1].map((pass) => (
            <ul key={pass} aria-hidden={pass === 1} className="flex shrink-0 items-center">
              {TECH_STACK.map((name) => {
                const { Icon, color } = getTech(name);
                return (
                  <li
                    key={`${pass}-${name}`}
                    style={{ '--brand': color } as CSSProperties}
                    className="group flex shrink-0 items-center gap-2.5 px-5"
                  >
                    <span className="relative grid place-items-center">
                      <span
                        aria-hidden
                        className="pointer-events-none absolute -inset-2 rounded-full opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-70"
                        style={{
                          background: 'radial-gradient(circle at center, var(--brand) 0%, transparent 70%)',
                        }}
                      />
                      <Icon
                        aria-hidden
                        size={20}
                        className="relative text-[color:var(--brand)] transition-transform duration-300 group-hover:-translate-y-1"
                      />
                    </span>
                    <span className="mono whitespace-nowrap text-sm text-dim transition-colors group-hover:text-paper">
                      {name}
                    </span>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
