'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import { Stagger, RevealItem } from '@/components/ui/Reveal';
import { JOURNEY, type JourneyEntry } from '@/data/content';

/**
 * A calm vertical timeline: one hairline spine on the left, a small node dot
 * per entry, and the fact set as mono year → serif title → dim body. The spine
 * is drawn per row so it starts at the first node and terminates at the last.
 */
export default function Journey() {
  const lastIndex = JOURNEY.length - 1;

  return (
    <section id="journey" className="section">
      <div className="container">
        <SectionHeader index="01" label="JOURNEY" title="The road here." />

        <Stagger as="ol" stagger={0.09} className="mt-14 max-w-3xl">
          {JOURNEY.map((entry: JourneyEntry, i) => {
            const isNow = entry.year === 'Now';
            const isFirst = i === 0;
            const isLast = i === lastIndex;

            // Spine segment: full row for the middle, a cap at each end so the
            // line begins at the first node and stops at the last.
            const spine = isFirst
              ? 'top-[0.68rem] bottom-0'
              : isLast
                ? 'top-0 h-[0.68rem]'
                : 'top-0 bottom-0';

            return (
              <RevealItem
                as="li"
                key={entry.year}
                className="grid grid-cols-[1.25rem_1fr] gap-x-5 sm:gap-x-7"
              >
                {/* Rail — hairline spine + node dot */}
                <div className="relative flex flex-col items-center">
                  <span
                    aria-hidden
                    className={`absolute left-1/2 w-px -translate-x-1/2 bg-line ${spine}`}
                  />
                  <span
                    aria-hidden
                    className={`relative mt-[0.4rem] h-[9px] w-[9px] rounded-full ring-4 ring-bg ${
                      isNow ? 'bg-accent' : 'bg-faint'
                    }`}
                  />
                </div>

                {/* Entry */}
                <div className={isLast ? 'pb-0' : 'pb-11'}>
                  <span
                    className="index"
                    style={isNow ? { color: 'var(--accent)' } : undefined}
                  >
                    {entry.year}
                  </span>
                  <h3 className="h3 mt-1.5">{entry.title}</h3>
                  <p className="mt-2.5 max-w-[56ch] leading-relaxed text-dim">
                    {entry.body}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
