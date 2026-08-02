'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import { Stagger, RevealItem } from '@/components/ui/Reveal';
import { HOW_I_WORK } from '@/data/content';

export default function HowIWork() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader index="05" label="PROCESS" title="How a project runs." />

        {/* A single thin hairline runs across the row (no column gap at sm+),
            connecting the four steps; on mobile each step keeps its own rule. */}
        <Stagger
          className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4 lg:gap-y-0"
          stagger={0.09}
        >
          {HOW_I_WORK.map((phase) => (
            <RevealItem
              key={phase.step}
              as="article"
              className="border-t border-line pt-6 sm:pr-8 lg:pr-10"
            >
              <span className="mono tabular text-accent text-[0.8rem]">{phase.step}</span>

              <h3 className="h3 mt-4">{phase.title}</h3>

              <p className="mt-3 leading-[1.6] text-dim">{phase.description}</p>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
