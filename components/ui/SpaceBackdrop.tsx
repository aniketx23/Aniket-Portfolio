import type { CSSProperties } from 'react';

/**
 * Classy space backdrop for the hero: continuously falling stars, faint twinkling
 * dots, and a glowing planet horizon with warm light cresting from behind.
 * Purely decorative and pointer-transparent; animations are CSS (see globals.css)
 * and honour reduced-motion. Star positions are fixed (SSR-safe, no hydration drift).
 */

const SHOOTING = [
  { top: '9%', left: '16%', len: 160, dur: 3.4, delay: 0, ang: 28 },
  { top: '5%', left: '54%', len: 120, dur: 4.2, delay: 1.3, ang: 33 },
  { top: '17%', left: '82%', len: 185, dur: 3.0, delay: 2.2, ang: 24 },
  { top: '27%', left: '33%', len: 110, dur: 4.9, delay: 0.7, ang: 30 },
  { top: '12%', left: '93%', len: 140, dur: 3.7, delay: 2.9, ang: 26 },
  { top: '33%', left: '7%', len: 130, dur: 4.5, delay: 1.9, ang: 32 },
  { top: '3%', left: '37%', len: 100, dur: 5.1, delay: 3.5, ang: 36 },
  { top: '22%', left: '65%', len: 155, dur: 3.9, delay: 0.5, ang: 22 },
  { top: '38%', left: '88%', len: 125, dur: 4.3, delay: 3.0, ang: 28 },
];

const DOTS = [
  { top: '14%', left: '24%', s: 2, tw: 4.2, d: 0 },
  { top: '28%', left: '12%', s: 1.5, tw: 5.1, d: 1 },
  { top: '8%', left: '70%', s: 2, tw: 3.6, d: 0.6 },
  { top: '40%', left: '46%', s: 1.5, tw: 4.8, d: 2 },
  { top: '20%', left: '58%', s: 2.5, tw: 5.6, d: 0.3 },
  { top: '46%', left: '78%', s: 1.5, tw: 4.0, d: 1.5 },
  { top: '34%', left: '90%', s: 2, tw: 5.2, d: 2.4 },
  { top: '52%', left: '18%', s: 1.5, tw: 4.6, d: 0.9 },
  { top: '11%', left: '44%', s: 1.5, tw: 6.0, d: 3.1 },
  { top: '30%', left: '73%', s: 2, tw: 3.9, d: 1.7 },
];

export default function SpaceBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* faint twinkling dots */}
      {DOTS.map((d, i) => (
        <span
          key={`d-${i}`}
          className="star-dot"
          style={
            {
              top: d.top,
              left: d.left,
              width: d.s,
              height: d.s,
              '--tw': `${d.tw}s`,
              animationDelay: `${d.d}s`,
            } as CSSProperties
          }
        />
      ))}

      {/* Shooting stars, grouped so the hero can fade the whole shower out in
          one opacity step when a social icon is hovered — the brand shower
          takes over the sky. Fading the group (rather than the stars) avoids
          fighting the keyframes, which animate opacity themselves. */}
      <div className="shooting-layer absolute inset-0">
        {SHOOTING.map((s, i) => (
          <span
            key={`s-${i}`}
            className="shooting-star"
            style={
              {
                top: s.top,
                left: s.left,
                width: s.len,
                '--ang': `${s.ang}deg`,
                '--dist': '820px',
                animationDuration: `${s.dur}s`,
                animationDelay: `${s.delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* --- Horizon: warm light behind a glowing planet limb --- */}
      {/* soft ambient bloom */}
      <div
        className="absolute inset-x-0 bottom-0 h-[44vh]"
        style={{
          background:
            'radial-gradient(46% 82% at 50% 100%, color-mix(in oklab, #ffb060 50%, transparent), color-mix(in oklab, var(--accent) 18%, transparent) 40%, transparent 72%)',
        }}
      />
      {/* bright core cresting the horizon */}
      <div
        className="absolute bottom-0 left-1/2 h-[24vh] w-[48vw] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(62% 92% at 50% 100%, rgba(255,228,186,0.92), rgba(255,176,86,0.34) 32%, transparent 66%)',
          filter: 'blur(6px)',
        }}
      />
      {/* the planet limb */}
      <div
        className="absolute bottom-[-49vw] left-1/2 h-[54vw] w-[190vw] -translate-x-1/2 rounded-[50%]"
        style={{
          background: 'var(--bg)',
          boxShadow:
            '0 -1px 0 1px color-mix(in oklab, var(--accent) 60%, transparent), 0 -16px 70px -6px color-mix(in oklab, var(--accent) 45%, transparent), 0 -46px 170px 0 color-mix(in oklab, #ff9a3c 26%, transparent)',
        }}
      />
    </div>
  );
}
