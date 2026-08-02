'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import { Stagger, RevealItem } from '@/components/ui/Reveal';
import { HIGHLIGHTS, type Highlight } from '@/data/content';

export default function Highlights() {
  return (
    <section id="highlights" className="section">
      <div className="container">
        <SectionHeader index="06" label="HIGHLIGHTS" title="Selected milestones." />

        <Stagger className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          {HIGHLIGHTS.map((h: Highlight) => (
            <RevealItem key={h.title} className="card flex flex-col p-7">
              <span className="index tabular">{h.year}</span>
              <h3 className="h3 mt-3 text-paper">{h.title}</h3>
              <p className="mono mt-2 text-[0.78rem] uppercase tracking-[0.14em] text-dim">
                {h.org}
              </p>
              <p className="mt-4 max-w-[48ch] leading-relaxed text-dim">{h.note}</p>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
