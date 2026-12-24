'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import { Stagger, RevealItem } from '@/components/ui/Reveal';
import { DrawRule, MaskText, Sheen, TiltCard } from '@/components/ui/Motion';
import { scaleIn } from '@/lib/motion';
import { SERVICES } from '@/data/content';

/**
 * Two offers whose copy lengths are roughly 3:1. Two things keep that from
 * reading as a half-empty card:
 *
 *  1. The grid owns the rows — body (1fr) and footnote (auto) — and each card is
 *     a subgrid spanning both. Every engagement line then starts on one shared
 *     baseline regardless of how differently the bodies or the footnotes wrap.
 *     A per-card `mt-auto` only bottom-aligns the last line, so it drifts as
 *     soon as one footnote wraps to a different line count; it stays as the
 *     single-column fallback, where there is nothing to align against.
 *  2. A ghost ordinal bleeds off the bottom-right corner and takes up whatever
 *     the copy leaves behind, so the shorter card reads as composed negative
 *     space instead of a short column.
 *
 * Hover work is transform/opacity only: tilt on the wrapper, lift + sheen on the
 * card, a small lift on the watermark.
 */
export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeader index="04" label="CLIENT SERVICES" title="Client work, when useful." />

        <Stagger
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:grid-rows-[1fr_auto] md:gap-y-10"
          stagger={0.12}
        >
          {SERVICES.map((service, i) => {
            const ordinal = String(i + 1).padStart(2, '0');

            return (
              <RevealItem
                key={service.title}
                variants={scaleIn}
                className="md:row-span-2 md:grid md:grid-rows-subgrid"
              >
                {/* Tilt sits on the wrapper so the card keeps its own hover lift —
                    Framer writes an inline transform, which would otherwise be
                    smoothed a second time by the .card transform transition. */}
                <TiltCard max={3} className="h-full md:row-span-2 md:grid md:grid-rows-subgrid">
                  <article className="card group relative flex h-full flex-col overflow-hidden p-8 sm:p-10 md:row-span-2 md:grid md:grid-rows-subgrid lg:p-12">
                    <Sheen />

                    {/* Watermark. Clipped by the card's own overflow so it bleeds. */}
                    <span
                      aria-hidden
                      className="tabular pointer-events-none absolute -bottom-[0.14em] -right-[0.1em] select-none text-[clamp(7rem,17vw,13.5rem)] leading-[0.7] text-paper/[0.14] opacity-55 transition-[opacity,translate] duration-700 ease-out group-hover:-translate-y-1.5 group-hover:opacity-100 motion-reduce:transition-none"
                    >
                      {ordinal}
                    </span>

                    <div className="relative">
                      <span className="mono text-[0.72rem] uppercase tracking-[0.22em] text-faint">
                        <span className="tabular text-accent">{ordinal}</span>
                        {' / Service'}
                      </span>

                      <MaskText
                        as="h3"
                        text={service.title}
                        className="h3 mt-6 max-w-[15ch]"
                        delay={0.05}
                      />

                      <p className="mt-5 max-w-[46ch] leading-[1.65] text-dim">
                        {service.description}
                      </p>
                    </div>

                    <div className="relative mt-auto pt-8 md:mt-0 md:pt-0">
                      <DrawRule />
                      <p className="mono mt-4 text-[0.8rem] leading-[1.6] text-faint">
                        {service.engagement}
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
