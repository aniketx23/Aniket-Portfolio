'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import { Stagger, RevealItem } from '@/components/ui/Reveal';
import { MaskText } from '@/components/ui/Motion';
import { drawLine, staggerParent } from '@/lib/motion';
import { HOW_I_WORK } from '@/data/content';

/** Gap between one step starting and the next. Also drives the title delays. */
const STEP_STAGGER = 0.14;

export default function HowIWork() {
  return (
    <section id="process" className="section">
      <div className="container">
        <SectionHeader index="05" label="PROCESS" title="How a project runs." />

        {/*
          Each step carries its own hairline instead of a static `border-t`.
          The rules inherit the parent's stagger, so the line reads as one
          continuous rule travelling left-to-right across the four columns.

          The rule is a variant-inheriting child rather than <DrawRule />:
          DrawRule declares its own `whileInView`, which detaches it from the
          parent cascade and makes all four rules draw at once.
        */}
        <Stagger
          className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4 lg:gap-y-0"
          stagger={STEP_STAGGER}
        >
          {HOW_I_WORK.map((phase, i) => (
            <RevealItem
              key={phase.step}
              as="article"
              variants={staggerParent(0.07)}
              className="group relative pt-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:pr-8 lg:pr-10"
            >
              <RevealItem
                as="span"
                variants={drawLine}
                className="absolute inset-x-0 top-0 block h-px origin-left bg-line"
              />

              {/* Ordinal: muted by default, resolves to full accent on hover.
                  Two stacked copies so the shift is opacity, never colour. */}
              <RevealItem as="span" className="relative block">
                <span className="mono tabular block text-[2.5rem] leading-none tracking-tight text-faint">
                  {phase.step}
                </span>
                <span
                  aria-hidden
                  className="mono tabular absolute inset-0 block text-[2.5rem] leading-none tracking-tight text-accent opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 motion-reduce:transition-none"
                >
                  {phase.step}
                </span>
              </RevealItem>

              <MaskText
                as="h3"
                text={phase.title}
                className="h3 mt-5"
                delay={STEP_STAGGER * i + 0.07}
              />

              <RevealItem as="p" className="mt-3 leading-[1.6] text-dim">
                {phase.description}
              </RevealItem>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
