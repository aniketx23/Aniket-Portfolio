'use client';

import { Reveal } from '@/components/ui/Reveal';
import { PROOF_STRIP } from '@/data/content';

/**
 * A quiet proof band that sits directly under the hero and echoes its ledger:
 * five production facts in one framed row, split by hairline dividers, with the
 * ₹ figures carrying the gold accent. Wraps to two per row on small screens.
 */
export default function ProofStrip() {
  const { numbers, caption } = PROOF_STRIP;

  return (
    <section aria-label="Production metrics" className="pt-6 pb-20 sm:pb-28">
      <div className="container">
        <Reveal className="panel overflow-hidden">
          {/* gap-px over a line-tinted track renders the dividers; cells cover
              the track, so only the 1px seams between facts show through. */}
          <ul className="grid grid-cols-2 gap-px bg-line sm:grid-cols-5">
            {numbers.map((n, i) => {
              const isFigure = n.includes('₹');
              const isLast = i === numbers.length - 1;
              return (
                <li
                  key={n}
                  className={`flex items-center justify-center bg-surface px-5 py-6 text-center ${
                    isLast ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <span
                    className={`tabular text-[0.78rem] leading-snug ${
                      isFigure ? 'text-accent' : 'text-paper'
                    }`}
                  >
                    {n}
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <div className="mt-4 flex items-center gap-2.5">
          <span className="live-dot" aria-hidden />
          <p className="mono text-[0.72rem] leading-none text-faint">{caption}</p>
        </div>
      </div>
    </section>
  );
}
