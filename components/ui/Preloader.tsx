'use client';

import { useEffect, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion';
import { IDENTITY } from '@/data/content';
import LogoMark from './LogoMark';

const EASE = [0.16, 1, 0.3, 1] as const;
const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const; // smooth swell for the expansion
const BANNER = 'FULL-STACK DEVELOPER · SYSTEMS BUILDER · AI & AUTOMATION · ';

type Phase = 'load' | 'welcome' | 'expand';
type Mode = 'pending' | 'play' | 'skip';

const SEEN_KEY = 'preloader:seen';

declare global {
  interface Window {
    /** Set once the intro finishes or is skipped, so anything that mounts late can catch up. */
    __preloaderDone?: boolean;
  }
}

/**
 * Announces that the curtain is really gone, so the page may start animating.
 * Called from the exit-complete handler and from the skip path — deliberately
 * NOT when `show` flips, because the exit fade is still covering the hero then.
 */
function announceDone() {
  window.__preloaderDone = true;
  window.dispatchEvent(new CustomEvent('preloader:done'));
}

/**
 * Refresh-time intro. Plays on every full load / refresh / cold link entry:
 *   1. a role banner scrolls across a paper field;
 *   2. a little equalizer ticks in the top-right, a dot bouncing between bars;
 *   3. a centre pill counts LOADING 0 → 100%;
 *   4. at 100% the pill swells smoothly into a full ink screen, which lifts to
 *      reveal the site.
 *
 * Collapses to a fast, motion-free version under prefers-reduced-motion.
 */
export default function Preloader() {
  const [show, setShow] = useState(true);
  const [phase, setPhase] = useState<Phase>('load');
  const [reduced, setReduced] = useState(false);
  const [mode, setMode] = useState<Mode>('pending');

  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => String(Math.round(v)).padStart(3, '0'));
  const fillWidth = useTransform(count, (v) => `${v}%`);

  // Decide whether to play at all. Deferred by a tick so no state is set
  // synchronously in an effect body, and so the very first paint is still the
  // curtain rather than a flash of the site.
  useEffect(() => {
    const t = setTimeout(() => {
      let seen = false;
      try {
        seen = sessionStorage.getItem(SEEN_KEY) === '1';
      } catch {
        /* privacy mode: treat as unseen and just play it */
      }
      if (seen) {
        announceDone();
        setMode('skip');
      } else {
        setMode('play');
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (mode !== 'play') return;

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduced(isReduced);

    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    const loadMs = isReduced ? 300 : 1200;
    const welcomeMs = isReduced ? 150 : 400;
    const expandMs = isReduced ? 250 : 420;
    // Breathing room between phases: enough for the count to land on 100 before
    // the welcome beat takes over.
    const gap = isReduced ? 40 : 60;
    const tail = isReduced ? 20 : 30;
    const controls = animate(count, 100, { duration: loadMs / 1000, ease: 'linear' });
    const tWelcome = setTimeout(() => setPhase('welcome'), loadMs + gap);
    const tExpand = setTimeout(() => setPhase('expand'), loadMs + gap + welcomeMs);
    const tDone = setTimeout(() => {
      setShow(false);
      // Record it now, not on exit-complete: if the tab is closed mid-fade the
      // intro should still count as seen.
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        /* private mode: it simply plays again next load */
      }
    }, loadMs + gap + welcomeMs + expandMs + tail);

    return () => {
      controls.stop();
      clearTimeout(tWelcome);
      clearTimeout(tExpand);
      clearTimeout(tDone);
      document.body.style.overflow = '';
    };
  }, [count, mode]);

  const onExitComplete = () => {
    document.body.style.overflow = '';
    // Only now is the hero actually uncovered.
    announceDone();
  };

  const name = IDENTITY.name.split(' ')[0];
  const bars = [22, 40, 15, 32]; // equalizer bar heights
  const expandMs = reduced ? 250 : 420;

  // Seen already this tab: render nothing at all, so there is no exit fade to sit through.
  if (mode === 'skip') return null;

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {show && (
        <motion.div
          key="preloader"
          data-preloader
          className="fixed inset-0 z-[300] overflow-hidden bg-paper text-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {/* Top-left: monogram + wordmark (ink on paper) */}
          <div className="absolute left-[clamp(1.25rem,4vw,2.75rem)] top-7 z-10 flex items-center gap-2">
            <LogoMark size={30} tone="ink" />
            <span className="display text-[1.25rem] leading-none text-bg">
              {name}
              <span className="text-accent">.</span>
            </span>
          </div>

          {/* Top-right: equalizer with a dot bouncing between bars */}
          <div className="absolute right-[clamp(1.25rem,4vw,2.75rem)] top-7 z-10 flex h-12 items-end gap-2">
            {bars.map((h, i) => (
              <span key={i} className="w-[3px] rounded-full bg-bg/85" style={{ height: h }} />
            ))}
            {!reduced && (
              <motion.span
                aria-hidden
                className="absolute bottom-1 left-0 h-2 w-2 rounded-full bg-accent"
                animate={{ x: [0, 12, 24, 36, 24, 12, 0], y: [0, -14, -4, -20, -4, -14, 0] }}
                transition={{ duration: 2.2, ease: 'easeInOut', repeat: Infinity }}
              />
            )}
          </div>

          {/* Background: scrolling role banner (kept legible, sits well behind) */}
          <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden">
            <motion.div
              className="flex shrink-0"
              animate={reduced ? undefined : { x: ['0%', '-50%'] }}
              transition={{ duration: 88, ease: 'linear', repeat: Infinity }}
            >
              {[0, 1].map((k) => (
                <span
                  key={k}
                  aria-hidden
                  className="shrink-0 whitespace-nowrap pr-[0.25em] font-sans text-[clamp(2.5rem,7.5vw,6.5rem)] font-bold uppercase leading-none tracking-[-0.005em] text-bg/90"
                >
                  {BANNER.repeat(4)}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Centre: loading pill that swells smoothly into the reveal */}
          <div className="absolute inset-0 grid place-items-center">
            <motion.div
              className="relative flex items-center justify-center overflow-hidden bg-bg text-paper"
              style={{
                boxShadow:
                  '0 30px 80px -20px rgba(0,0,0,0.5), 0 0 60px -20px color-mix(in oklab, var(--accent) 60%, transparent)',
              }}
              initial={{ width: 300, height: 92, borderRadius: 999 }}
              animate={
                phase === 'expand'
                  ? { width: '150vw', height: '150vh', borderRadius: 0 }
                  : { width: 300, height: 92, borderRadius: 999 }
              }
              transition={{ duration: expandMs / 1000, ease: EASE_IN_OUT }}
            >
              {/* accent sheen on the leading edge */}
              <span
                aria-hidden
                className="absolute left-0 top-0 h-full w-1/3"
                style={{
                  background:
                    'linear-gradient(90deg, color-mix(in oklab, var(--accent) 45%, transparent), transparent)',
                }}
              />
              <AnimatePresence>
                {phase === 'load' && (
                  <motion.div
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative flex items-center gap-4 px-7"
                  >
                    <span className="mono text-[0.82rem] uppercase tracking-[0.28em] text-paper">
                      Loading
                    </span>
                    <span className="h-7 w-px bg-paper/20" />
                    <span className="tabular text-[0.9rem] text-paper">
                      <motion.span>{rounded}</motion.span>
                      <span className="text-accent"> %</span>
                    </span>
                    <span className="h-1.5 w-14 overflow-hidden rounded-full bg-paper/15">
                      <motion.span
                        className="block h-full rounded-full bg-accent"
                        style={{ width: fillWidth }}
                      />
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
              {/* Welcome beat: shown at 100%, then it swells out to reveal the site */}
              <AnimatePresence>
                {(phase === 'welcome' || phase === 'expand') && (
                  <motion.div
                    key="welcome"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="relative px-8"
                  >
                    <span className="display text-[clamp(1.5rem,4.5vw,2.6rem)] leading-none text-paper">
                      Welcome<span className="text-accent">.</span>
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
