'use client';

import { useState, type CSSProperties } from 'react';
import { TECH_STACK } from '@/data/content';
import { getTech } from '@/lib/tech';

export default function TechMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="section-tight" aria-label="Tools I reach for">
      <div
        className="marquee-host marquee-mask overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="marquee-track"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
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
