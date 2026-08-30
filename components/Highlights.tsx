'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import { Stagger, RevealItem } from '@/components/ui/Reveal';
import { MaskText, Sheen, TiltCard, DrawRule } from '@/components/ui/Motion';
import { scaleIn } from '@/lib/motion';
import { HIGHLIGHTS, type Highlight } from '@/data/content';

/**
 * Milestones as ledger entries. The first one carries the section, so it runs
 * the full width on md+ with a display-scale title; the rest stay as a quiet
 * two-up beneath it.
 *
 * The oversized year in each corner is a watermark — decorative, and duplicated
 * by the readable year on the org row, so it is hidden from assistive tech.
 * Everything that moves here moves on transform or opacity only.
 */
export default function Highlights() {
  return (
    <section id="highlights" className="section">
      <div className="container">
        <SectionHeader index="06" label="HIGHLIGHTS" title="Selected milestones." />

        <Stagger
          as="ul"
          className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2"
          stagger={0.09}
        >
          {HIGHLIGHTS.map((h: Highlight, i: number) => {
            const featured = i === 0;

            return (
              <RevealItem
                key={h.title}
                as="li"
                variants={scaleIn}
                className={featured ? 'md:col-span-2' : ''}
              >
                <TiltCard max={4} className="h-full">
                  <article
                    className={`card group relative flex h-full flex-col overflow-hidden ${
                      featured ? 'p-8 md:p-11' : 'p-7'
                    }`}
                  >
                    <Sheen />

                    {/* Ledger watermark: the year, set oversized and nearly
                        subtracted from the surface. Translate only on hover. */}
                    <span
                      aria-hidden
                      className={`tabular pointer-events-none absolute select-none leading-none text-[color-mix(in_oklab,var(--paper)_8%,transparent)] transition-transform duration-700 ease-out group-hover:-translate-y-1 ${
                        featured
                          ? '-top-4 right-4 text-[clamp(3.5rem,9vw,7rem)] md:right-8'
                          : '-top-3 right-3 text-[clamp(3rem,7vw,4.75rem)]'
                      }`}
                    >
                      {h.year}
                    </span>

                    <div
                      className={
                        featured
                          ? 'relative md:grid md:grid-cols-12 md:items-end md:gap-x-12'
                          : 'relative'
                      }
                    >
                      <div className={featured ? 'md:col-span-7' : ''}>
                        {/* The gutter is 2.4em of the watermark's own size —
                            four tabular mono digits — so the title always wraps
                            clear of the corner instead of running under it. */}
                        <MaskText
                          as="h3"
                          text={h.title}
                          stagger={0.05}
                          className={
                            featured
                              ? 'display pr-[calc(2.4*clamp(3.5rem,9vw,7rem))] text-[clamp(1.75rem,1.2rem+2.1vw,2.7rem)] md:pr-0'
                              : 'h3 pr-[calc(2.4*clamp(3rem,7vw,4.75rem))] text-balance text-paper'
                          }
                        />

                        <div className="mt-4 flex items-baseline justify-between gap-5">
                          <p className="mono text-[0.78rem] uppercase tracking-[0.14em] text-dim">
                            {h.org}
                          </p>
                          <span className="index tabular shrink-0">{h.year}</span>
                        </div>

                        <DrawRule className="mt-3" />
                      </div>

                      <p
                        className={
                          featured
                            ? 'lede mt-6 md:col-span-5 md:mt-0 md:max-w-[44ch]'
                            : 'mt-4 max-w-[48ch] leading-relaxed text-dim'
                        }
                      >
                        {h.note}
                      </p>
                    </div>
                  </article>
                </TiltCard>
              </RevealItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
