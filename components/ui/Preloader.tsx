'use client';

import { useCallback, useEffect, useState } from 'react';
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

const SEEN_KEY = 'preloaderSeen';

/**
 * Phase durations. The curtain gates the largest contentful paint — nothing
 * behind it can count as painted — so the whole thing is budgeted, not
 * asset-gated: it runs on a fixed timer and is gone within MAX_VISIBLE_MS no
 * matter what the network is doing.
 *
 * SEQUENCE_MS (770) + EXIT_MS (200) = 970ms, inside the 1200ms cap with room
 * to spare. The cap timer is belt-and-braces in case a phase timer is delayed
 * by a busy main thread.
 */
const TIMING = { load: 420, gap: 30, welcome: 150, expand: 170 } as const;
const SEQUENCE_MS = TIMING.load + TIMING.gap + TIMING.welcome + TIMING.expand;
const EXIT_MS = 200;
/**
 * What the exit actually costs end to end: the fade plus AnimatePresence's own
 * completion overhead. Measured at ~330ms, not assumed — budgeting only the
 * fade left the node in the DOM until ~1330ms, past the cap.
 */
const TEARDOWN_MS = 330;
const MAX_VISIBLE_MS = 1200;

/** Resting size of the centre pill, in px. The expand scales up from this. */
const PILL_W = 300;
const PILL_H = 92;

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
 * Skipped entirely — no flash, no delay — when it has already played this tab
 * session, or when the visitor prefers reduced motion.
 */
export default function Preloader() {
  const [show, setShow] = useState(true);
  const [phase, setPhase] = useState<Phase>('load');
  const [mode, setMode] = useState<Mode>('pending');
  // Measured via a callback ref rather than an effect: it lands before paint
  // and keeps this file off the `react-hooks/set-state-in-effect` baseline.
  const [vp, setVp] = useState<{ w: number; h: number } | null>(null);
  const measureRef = useCallback((node: HTMLDivElement | null) => {
    if (node) setVp({ w: window.innerWidth, h: window.innerHeight });
  }, []);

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
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Already seen this tab, or motion is unwelcome: no curtain at all. The
      // hero is released immediately and renders in its settled state.
      if (seen || prefersReduced) {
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

    // Scroll is locked only while the curtain is actually on screen; every
    // path below releases it.
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    const markSeen = () => {
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        /* private mode: it simply plays again next load */
      }
    };

    // Scroll comes back the moment the curtain STARTS leaving, not when the
    // fade completes. The exiting curtain is non-interactive, so holding the
    // lock through the fade would keep the page locked ~250ms longer than
    // anything was on screen.
    const finish = () => {
      setShow(false);
      markSeen();
      document.body.style.overflow = '';
    };

    const controls = animate(count, 100, { duration: TIMING.load / 1000, ease: 'linear' });
    const tWelcome = setTimeout(() => setPhase('welcome'), TIMING.load + TIMING.gap);
    const tExpand = setTimeout(
      () => setPhase('expand'),
      TIMING.load + TIMING.gap + TIMING.welcome,
    );
    const tDone = setTimeout(finish, SEQUENCE_MS);
    // Hard cap, measured from NAVIGATION START, not from when this effect got
    // to run. `performance.now()` is already relative to navigation start, so
    // subtracting it charges hydration time to the budget — otherwise a slow
    // hydration silently pushes the curtain past the cap (measured 1490ms
    // before this was accounted for).
    const elapsed = performance.now();
    const tCap = setTimeout(finish, Math.max(0, MAX_VISIBLE_MS - TEARDOWN_MS - elapsed));

    return () => {
      controls.stop();
      clearTimeout(tWelcome);
      clearTimeout(tExpand);
      clearTimeout(tDone);
      clearTimeout(tCap);
      document.body.style.overflow = '';
    };
  }, [count, mode]);

  // Safety net for the exit: if AnimatePresence never reports completion the
  // page must not be left scroll-locked with an unrevealed hero. No setState
  // here, so this stays off the lint baseline.
  useEffect(() => {
    if (mode !== 'play' || show) return;
    const t = setTimeout(() => {
      document.body.style.overflow = '';
      announceDone();
    }, EXIT_MS + 120);
    return () => clearTimeout(t);
  }, [show, mode]);

  // The hero reveal is triggered from here — once the curtain has actually
  // finished leaving — so the reveal is seen rather than playing behind it.
  const onExitComplete = () => {
    document.body.style.overflow = '';
    announceDone();
  };

  const name = IDENTITY.name.split(' ')[0];
  const bars = [22, 40, 15, 32]; // equalizer bar heights
  const expandMs = TIMING.expand;
  // Cover 150% of the viewport from the pill's resting box, using transform
  // only. Animating width/height instead made every frame of the expand a
  // layout shift (measured CLS 0.42-1.22 on mobile).
  const expandX = vp ? (vp.w * 1.5) / PILL_W : 1;
  const expandY = vp ? (vp.h * 1.5) / PILL_H : 1;

  // Seen already this tab: render nothing at all, so there is no exit fade to sit through.
  if (mode === 'skip') return null;

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {show && (
        // Purely decorative chrome: the real content is already in the DOM
        // behind it, so assistive tech should go straight there rather than
        // sit through a count-up. Also clears the `landmarks/region` finding.
        <motion.div
          key="preloader"
          data-preloader
          aria-hidden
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
            <motion.span
              aria-hidden
              className="absolute bottom-1 left-0 h-2 w-2 rounded-full bg-accent"
              animate={{ x: [0, 12, 24, 36, 24, 12, 0], y: [0, -14, -4, -20, -4, -14, 0] }}
              transition={{ duration: 2.2, ease: 'easeInOut', repeat: Infinity }}
            />
          </div>

          {/* Background: scrolling role banner (kept legible, sits well behind) */}
          <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden">
            <motion.div
              className="flex shrink-0"
              animate={{ x: ['0%', '-50%'] }}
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

          {/* Centre: loading pill that swells smoothly into the reveal.
              The swelling ink field is a separate, purely-transformed layer so
              the text riding on top is never stretched by the scale. */}
          <div className="absolute inset-0 grid place-items-center">
            <div
              ref={measureRef}
              className="relative grid place-items-center"
              style={{ width: PILL_W, height: PILL_H }}
            >
              <motion.div
                aria-hidden
                className="absolute inset-0 overflow-hidden rounded-full bg-bg"
                style={{
                  boxShadow:
                    '0 30px 80px -20px rgba(0,0,0,0.5), 0 0 60px -20px color-mix(in oklab, var(--accent) 60%, transparent)',
                }}
                initial={{ scaleX: 1, scaleY: 1 }}
                animate={
                  phase === 'expand'
                    ? { scaleX: expandX, scaleY: expandY }
                    : { scaleX: 1, scaleY: 1 }
                }
                transition={{ duration: expandMs / 1000, ease: EASE_IN_OUT }}
              >
                {/* accent sheen on the leading edge */}
                <span
                  className="absolute left-0 top-0 h-full w-1/3"
                  style={{
                    background:
                      'linear-gradient(90deg, color-mix(in oklab, var(--accent) 45%, transparent), transparent)',
                  }}
                />
              </motion.div>

              <div className="relative grid place-items-center text-paper">
                <AnimatePresence>
                  {phase === 'load' && (
                    <motion.div
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="col-start-1 row-start-1 flex items-center gap-4 px-7"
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
                {/* Welcome beat: shown at 100%, then the field swells out to reveal the site */}
                <AnimatePresence>
                  {(phase === 'welcome' || phase === 'expand') && (
                    <motion.div
                      key="welcome"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="col-start-1 row-start-1 px-8"
                    >
                      <span className="display whitespace-nowrap text-[clamp(1.5rem,4.5vw,2.6rem)] leading-none text-paper">
                        Welcome<span className="text-accent">.</span>
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
