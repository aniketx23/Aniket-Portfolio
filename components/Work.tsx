'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { Reveal, Stagger, RevealItem } from '@/components/ui/Reveal';
import { PROJECTS, PROJECT_FILTERS } from '@/data/content';
import type { Project, ProjectCategory } from '@/data/content';
import TechLogo from '@/components/ui/TechLogo';

type Filter = (typeof PROJECT_FILTERS)[number];

function ProjectCard({ project }: { project: Project }) {
  return (
    <RevealItem className="h-full">
      <article className="card flex h-full flex-col p-7 sm:p-8">
        {/* Top row: the record's index on the left, its category on the right. */}
        <header className="flex items-center justify-between gap-4">
          <span className="index">{project.id}</span>
          <span className="chip">{project.category}</span>
        </header>

        <h3 className="h3 mt-6">{project.title}</h3>
        <p className="mt-3 max-w-[48ch] leading-[1.65] text-dim">{project.blurb}</p>

        {/* Footer pinned to the base so tags/links align across a row. */}
        <div className="mt-auto pt-7">
          {project.metric && (
            <p className="tabular text-[0.95rem] text-accent">{project.metric}</p>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechLogo key={tag} name={tag} variant="chip" />
            ))}
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mono mt-6 inline-flex items-center gap-1.5 text-[0.82rem]"
              aria-label={`Visit ${project.title} — opens in a new tab`}
            >
              Visit
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          )}
        </div>
      </article>
    </RevealItem>
  );
}

export default function Work() {
  const [active, setActive] = useState<Filter>('All');

  const filtered = useMemo(
    () =>
      active === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === (active as ProjectCategory)),
    [active],
  );

  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeader
          index="03"
          label="SELECTED WORK"
          title="Systems, sites, and AI — shipped to production."
        />

        <Reveal className="mt-10">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2.5"
          >
            {PROJECT_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                aria-pressed={active === filter}
                className={`chip chip-btn ${active === filter ? 'chip-active' : ''}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Keyed on `active` so the subtle stagger replays on each filter change. */}
        <Stagger key={active} className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}
