'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';

/**
 * Wraps a run of sections in a sheet whose top edge is arced while it scrolls
 * up into view and then flattens level with the screen once its top reaches the
 * viewport middle — the same bend as the stacked panels, for plain content.
 * The curve only shows during scroll; settled, it reads as a normal flat page.
 */
export default function CurvedSheet({
  children,
  z = 30,
  className = '',
}: {
  children: ReactNode;
  z?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [start, setStart] = useState(0);
  const [vh, setVh] = useState(900);
  const [maxCurve, setMaxCurve] = useState(80);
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

  const curve = useTransform(scrollY, [start - vh, start - vh * 0.5], [maxCurve, 0]);
  const topRadius = useMotionTemplate`50% ${curve}px`;

  return (
    <motion.div
      ref={ref}
      style={
        reduce
          ? { zIndex: z }
          : { zIndex: z, borderTopLeftRadius: topRadius, borderTopRightRadius: topRadius }
      }
      className={`relative overflow-hidden border-t border-[color-mix(in_oklab,var(--paper)_14%,transparent)] bg-bg shadow-[0_-28px_70px_-12px_rgba(0,0,0,0.9)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
