'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import { Reveal, RevealItem } from '@/components/ui/Reveal';
import { DrawRule, MaskText, Sheen, TiltCard } from '@/components/ui/Motion';
import { EASE_OUT_EXPO, SPRING, VIEWPORT, scaleIn, staggerParent } from '@/lib/motion';
import { PROJECTS, PROJECT_FILTERS } from '@/data/content';
import type { Project, ProjectCategory } from '@/data/content';
import TechLogo from '@/components/ui/TechLogo';

type Filter = (typeof PROJECT_FILTERS)[number];

/** How the card's production status reads in the register header and links. */
const STATUS_LABEL: Record<Project['status'], string> = {
  production: 'LIVE · PRODUCTION',
  private: 'PRIVATE WORK',
  'build-approach': 'BUILD APPROACH',
};

/**
 * The grid is authored rather than using <Stagger> because it also needs an
 * `exit` state: on a filter change the whole keyed list is swapped inside
 * <AnimatePresence>, and the container has to hold the old cards on screen
 * long enough for them to leave. Enter timing is `staggerParent`, i.e. exactly
 * what <Stagger> would have given us.
 */
const GRID: Variants = {
  ...staggerParent(0.08),
  exit: { transition: { staggerChildren: 0.035 } },
};

/**
 * Cards settle in with `scaleIn` and leave on a short, *finite* transition.
 * The duration is explicit on purpose: an exit that inherits an infinite
 * transition never completes, so AnimatePresence never unmounts the node.
 */
const CARD: Variants = {
  ...scaleIn,
  exit: {
    opacity: 0,
    scale: 0.97,
    y: -10,
    transition: { duration: 0.26, ease: EASE_OUT_EXPO },
  },
};

/** Reduced motion: same states, opacity only, no travel. */
const CARD_REDUCED: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

function ProjectCard({ project }: { project: Project }) {
  const reduce = useReducedMotion();

  return (
    <RevealItem className="h-full" variants={reduce ? CARD_REDUCED : CARD}>
      <TiltCard className="h-full" max={4}>
        <article className="card group relative flex h-full flex-col overflow-hidden p-7 sm:p-8">
          <Sheen />

          {/* Everything above the sweep: the Sheen span is positioned, so the
              content needs its own stacking context to stay legible. */}
          <div className="relative flex flex-1 flex-col">
            {/* Top row: the record's index on the left, category + status on the right. */}
            <header className="flex flex-wrap items-center justify-between gap-3">
              <span className="index transition-colors duration-500 group-hover:text-accent">
                {project.id}
              </span>
              <div className="flex flex-wrap justify-end gap-2">
                <span className="chip">{project.category}</span>
                <span
                  className={`chip ${
                    project.status === 'build-approach'
                      ? 'border-accent/60 text-accent'
                      : project.status === 'private'
                        ? 'border-line text-dim'
                        : ''
                  }`}
                >
                  {STATUS_LABEL[project.status]}
                </span>
              </div>
            </header>

            <MaskText as="h3" className="h3 mt-6" text={project.title} stagger={0.045} />
            <p className="mt-3 max-w-[48ch] leading-[1.65] text-dim">{project.blurb}</p>

            {/* Footer pinned to the base so tags/links align across a row. */}
            <div className="mt-auto pt-7">
              <DrawRule className="mb-5" />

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
                  aria-label={`Open ${project.title} — ${STATUS_LABEL[project.status].toLowerCase()} — opens in a new tab`}
                >
                  {project.status === 'build-approach' ? 'Open build approach' : 'Visit'}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-500 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </a>
              )}
            </div>
          </div>
        </article>
      </TiltCard>
    </RevealItem>
  );
}

/**
 * Filter row. The active state is a single gold pill shared across every chip
 * via `layoutId`, so switching filters slides one element rather than swapping
 * two backgrounds. Framer drives that with transforms only.
 */
function FilterChips({
  active,
  onSelect,
}: {
  active: Filter;
  onSelect: (filter: Filter) => void;
}) {
  const reduce = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-2.5"
    >
      {PROJECT_FILTERS.map((filter) => {
        const isActive = active === filter;

        return (
          <button
            key={filter}
            type="button"
            onClick={() => onSelect(filter)}
            aria-pressed={isActive}
            className={`chip chip-btn relative ${
              isActive ? 'text-[color:var(--accent-ink)] hover:text-[color:var(--accent-ink)]' : ''
            }`}
          >
            {/* -inset-px so the pill covers the chip's own 1px border. */}
            {isActive && (
              <motion.span
                aria-hidden
                layoutId="work-filter-pill"
                transition={reduce ? { duration: 0 } : SPRING}
                className="absolute -inset-px rounded-[8px] bg-accent"
              />
            )}
            <span className="relative">{filter}</span>
          </button>
        );
      })}
    </div>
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
          title="Systems, proposals, and AI — built with evidence."
        />

        <Reveal className="mt-10">
          <FilterChips active={active} onSelect={setActive} />
        </Reveal>

        {/* Keyed on `active`: the outgoing list plays its exit, unmounts, then
            the incoming one staggers in. `mode="wait"` keeps the two sets from
            overlapping in the grid. */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial="hidden"
            whileInView="visible"
            exit="exit"
            viewport={VIEWPORT}
            variants={GRID}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
