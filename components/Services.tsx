'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import { Stagger, RevealItem } from '@/components/ui/Reveal';
import { SERVICES } from '@/data/content';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeader index="04" label="SERVICES" title="Two ways we can work." />

        <Stagger className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2" stagger={0.1}>
          {SERVICES.map((service, i) => (
            <RevealItem
              key={service.title}
              as="article"
              className="card flex flex-col p-8 sm:p-10 lg:p-12"
            >
              <div className="flex-1">
                <span className="mono text-[0.72rem] uppercase tracking-[0.22em] text-faint">
                  <span className="tabular">{String(i + 1).padStart(2, '0')}</span>
                  {' / Service'}
                </span>

                <h3 className="h3 mt-6 max-w-[18ch]">{service.title}</h3>

                <p className="mt-5 leading-[1.65] text-dim">{service.description}</p>
              </div>

              <p className="mono mt-8 border-t border-line pt-4 text-[0.8rem] leading-[1.6] text-faint">
                {service.engagement}
              </p>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
