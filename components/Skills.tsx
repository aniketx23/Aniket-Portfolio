'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import { Stagger, RevealItem } from '@/components/ui/Reveal';
import { SKILLS, type SkillGroup } from '@/data/content';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader index="02" label="CAPABILITIES" title="The stack I build with." />

        <Stagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2" stagger={0.09}>
          {SKILLS.map((group) => (
            <SkillPanel key={group.group} group={group} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function SkillPanel({ group }: { group: SkillGroup }) {
  const count = String(group.items.length).padStart(2, '0');

  return (
    <RevealItem className="panel flex h-full flex-col p-7">
      <div className="mb-5 flex items-center justify-between gap-4 border-b border-line-2 pb-4">
        <h3 className="mono text-xs uppercase tracking-[0.18em] text-dim">{group.group}</h3>
        <span className="index tabular" aria-hidden>
          {count}
        </span>
      </div>

      <ul className="flex flex-wrap gap-2">
        {group.items.map((skill) => (
          <li key={skill.name}>
            <span className="chip">{skill.name}</span>
          </li>
        ))}
      </ul>
    </RevealItem>
  );
}
