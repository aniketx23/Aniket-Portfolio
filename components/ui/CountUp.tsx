'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useSpring } from 'framer-motion';

type CountUpProps = {
  /** Final numeric value to count to. */
  value: number;
  /** Formats the in-flight number for display, e.g. `v => \`₹${v}\``. */
  format?: (value: number) => string;
  className?: string;
  decimals?: number;
  /** External trigger; when provided, counts as soon as this is true (overrides in-view). */
  play?: boolean;
};

/**
 * Counts from zero to `value` the first time it scrolls into view.
 *
 * The animated text is `aria-hidden` and the true value is exposed separately,
 * so screen readers announce the final figure rather than a stream of numbers.
 * Under reduced motion the final value renders immediately.
 */
export default function CountUp({
  value,
  format = (v) => String(Math.round(v)),
  className,
  decimals = 0,
  play,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const active = play ?? inView;
  const [display, setDisplay] = useState(() => format(0));

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    stiffness: 60,
    damping: 22,
    mass: 1,
  });

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      setDisplay(format(value));
      return;
    }

    motionValue.set(value);
  }, [active, value, motionValue, format]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplay(format(Number(latest.toFixed(decimals))));
    });
    return unsubscribe;
  }, [spring, format, decimals]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden>{display}</span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
