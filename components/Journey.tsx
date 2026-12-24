'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import { Stagger, RevealItem } from '@/components/ui/Reveal';
import { MaskText, ScrollRail } from '@/components/ui/Motion';
import { slideIn } from '@/lib/motion';
import { JOURNEY, type JourneyEntry } from '@/data/content';

/** Rows arrive from the left, following the rail rather than fighting it. */
const ROW = slideIn(-1, 28);

/**
 * The journey as a ledger, not a timeline.
 *
 * The old layout was a hairline spine with a narrow text column, which left
 * roughly half the viewport empty and read as an unstyled list next to the
 * cards above it. This uses the page's own record language instead (see
 * `.ledger`/`.led` in globals.css, and the "DIRECT LINES" panel in Contact):
 * one ruled full-width row per year, tabular mono year on the left, a running
 * entry index on the right, so the row spans the measure and reads as a
 * register of shipped work.
 *
 * Only `year`/`title`/`body` exist on an entry — nothing here invents a metric.
 *
 * Motion: a `ScrollRail` pinned to the left terminus of the rules fills gold
 * with scroll progress, so the register reads as being worked through. Rows
 * enter from the left on a stagger, titles ride up per word, and hover nudges
 * the row content 4px right while lighting the running index. Transform and
 * colour only — nothing here paints or reflows per frame.
 */
export default function Journey() {
  const total = String(JOURNEY.length).padStart(2, '0');

  return (
    <section id="journey" className="section">
      <div className="container">
        <SectionHeader index="02" label="JOURNEY" title="The road here." />

        {/* The rail is a SIBLING of the list, not a child: an <ol> may only
            contain <li>, and a decorative <span> inside it is a real a11y
            violation (adaptable/list-children). The wrapper carries `relative`
            so the rail still anchors to the list's left terminus. Rows keep
            their rules edge-to-edge and indent only their content, so the rail
            never crowds the year. */}
        <div className="relative mt-14">
          <ScrollRail className="left-0" />

          <Stagger as="ol" stagger={0.07} className="border-t border-line">

          {JOURNEY.map((entry: JourneyEntry, i) => {
            const isNow = entry.year === 'Now';

            return (
              <RevealItem
                as="li"
                key={entry.year}
                variants={ROW}
                className={`group grid grid-cols-1 gap-x-10 gap-y-3 border-b border-line py-7 pl-5 pr-2 transition-colors duration-300 hover:bg-surface-2/30 sm:grid-cols-[8rem_1fr_5.5rem] sm:py-9 sm:pl-7 ${
                  isNow ? 'bg-surface-2/20' : ''
                }`}
              >
                {/* Year — the ledger key */}
                <div className="flex items-center gap-2.5 transition-transform duration-500 ease-out group-hover:translate-x-1 sm:block">
                  <span
                    className={`tabular block leading-none transition-colors duration-300 ${
                      entry.year.length > 4 ? 'text-[0.92rem] sm:text-[1.05rem]' : 'text-[1.5rem]'
                    } ${isNow ? 'text-accent' : 'text-paper group-hover:text-accent'}`}
                  >
                    {entry.year}
                  </span>
                  {isNow && <span className="live-dot sm:mt-3" />}
                </div>

                {/* The record itself */}
                <div className="min-w-0 transition-transform duration-500 ease-out group-hover:translate-x-1">
                  <MaskText as="h3" text={entry.title} className="h3 leading-tight" delay={0.08} />
                  <p className="mt-2.5 max-w-[62ch] leading-relaxed text-dim">{entry.body}</p>
                </div>

                {/* Running index — right-aligned so the rows read as a register */}
                <span
                  className={`index tabular hidden self-start pt-2 text-right transition-colors duration-300 sm:block ${
                    isNow ? 'text-accent' : 'group-hover:text-accent'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                  <span className="text-faint/50"> / {total}</span>
                </span>
              </RevealItem>
            );
          })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
