'use client';

import { Reveal, Stagger, RevealItem } from '@/components/ui/Reveal';
import { Sheen } from '@/components/ui/Motion';
import { scaleIn } from '@/lib/motion';
import { PROOF_STRIP } from '@/data/content';

/**
 * A quiet proof band that sits directly under the hero and echoes its ledger:
 * five production facts in one framed row, split by hairline dividers, with the
 * ₹ figures carrying the gold accent. Wraps to two per row on small screens.
 *
 * Motion: the frame rises first, then the five facts settle in one at a time —
 * a ledger being filled out rather than five things appearing at once. Hover
 * sweeps a single gold light across the cell. Transform and opacity only.
 */
export default function ProofStrip() {
  const { numbers, caption } = PROOF_STRIP;

  return (
    <section aria-label="Production metrics" className="pt-6 pb-20 sm:pb-28">
      <div className="container">
        <Reveal className="panel overflow-hidden">
          {/* gap-px over a line-tinted track renders the dividers; cells cover
              the track, so only the 1px seams between facts show through. */}
          <Stagger
            as="ul"
            className="grid grid-cols-2 gap-px bg-line sm:grid-cols-5"
            stagger={0.075}
            delay={0.12}
          >
            {numbers.map((n, i) => {
              const isFigure = n.includes('₹');
              const isLast = i === numbers.length - 1;
              return (
                <RevealItem
                  key={n}
                  as="li"
                  variants={scaleIn}
                  className={`group relative flex items-center justify-center overflow-hidden bg-surface px-5 py-6 text-center ${
                    isLast ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <Sheen />
                  {/* The money figures lean in a touch further than the rest —
                      scale only, so the hover stays on the compositor. */}
                  <span
                    className={`tabular relative inline-block text-[0.78rem] leading-snug transition-transform duration-500 ease-out ${
                      isFigure
                        ? 'text-accent group-hover:scale-[1.06]'
                        : 'text-paper group-hover:scale-[1.02]'
                    }`}
                  >
                    {n}
                  </span>
                </RevealItem>
              );
            })}
          </Stagger>
        </Reveal>

        <Reveal delay={0.25} className="mt-4 flex items-center gap-2.5">
          <span className="live-dot" aria-hidden />
          <p className="mono text-[0.72rem] leading-none text-faint">{caption}</p>
        </Reveal>
      </div>
    </section>
  );
}
