'use client';

import { useContext } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Sparkles, Database, Cpu, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { IDENTITY, SOCIALS } from '@/data/content';
import { fadeUp, staggerParent } from '@/lib/motion';
import { StackRevealContext } from '@/components/ui/StackPanel';
import CountUp from '@/components/ui/CountUp';
import TechLogo from '@/components/ui/TechLogo';

const TECH = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'Docker'];

const SERVICES = [
  { name: 'Web Apps', Icon: Code2 },
  { name: 'AI Integrations', Icon: Sparkles },
  { name: 'Backends', Icon: Database },
  { name: 'Systems', Icon: Cpu },
];

const STATS = [
  { v: 1.8, decimals: 1, suffix: '', label: 'Years exp.' },
  { v: 18, decimals: 0, suffix: '+', label: 'Tech stack' },
  { v: 7, decimals: 0, suffix: '+', label: 'Projects' },
];

const Eyebrow = ({ children }: { children: string }) => (
  <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">{children}</span>
);

const Corner = ({ href = '#', label }: { href?: string; label?: string }) => (
  <a
    href={href}
    data-cursor={label}
    aria-label={label ?? 'Open'}
    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-dim transition-colors hover:border-accent hover:text-accent"
  >
    <ArrowUpRight size={15} />
  </a>
);

export default function About() {
  const revealed = useContext(StackRevealContext);
  return (
    <section id="about" className="w-full py-10">
      <div className="container">
        <motion.div
          initial="hidden"
          animate={revealed ? 'visible' : 'hidden'}
          variants={staggerParent(0.05)}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* 1 — Profile */}
          <motion.div variants={fadeUp} className="card flex gap-5 p-5 sm:col-span-2">
            <div className="relative h-36 w-28 shrink-0 overflow-hidden rounded-xl border border-line">
              <Image
                src="/profile.jpeg"
                alt={IDENTITY.name}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <Eyebrow>AI / Forward-Deployed Engineer</Eyebrow>
              <h2 className="display mt-1 text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.02] text-paper">
                Aniket Awasthi<span className="text-accent">.</span>
              </h2>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-dim">
                I build reliable AI products around messy operational workflows — with evidence,
                evaluation, and human control.
              </p>
              <div className="mt-auto flex items-center gap-3 pt-4 text-faint">
                <span className="mono text-[0.66rem] uppercase tracking-[0.16em]">{IDENTITY.location}</span>
                <a
                  href="#journey"
                  data-cursor="My journey"
                  className="link-underline mono ml-auto text-[0.66rem] uppercase tracking-[0.16em] text-dim"
                >
                  My journey →
                </a>
              </div>
            </div>
          </motion.div>

          {/* 2 — Live stat */}
          <motion.div variants={fadeUp} className="card flex flex-col justify-between gap-3 p-5">
            <div className="flex items-center gap-2">
              <span className="live-dot" />
              <Eyebrow>Live · Production</Eyebrow>
            </div>
            <div>
              <p className="display text-[clamp(1.7rem,2.6vw,2.1rem)] leading-none text-paper">
                <CountUp value={3} play={revealed} format={(v) => `₹${v}cr+`} />
              </p>
              <p className="mt-1 text-[0.85rem] text-dim">Procurement moved</p>
            </div>
            <div className="flex items-center justify-between">
              <Eyebrow>Stats counter</Eyebrow>
              <Corner href="#work" label="See work" />
            </div>
          </motion.div>

          {/* 3 — Projects */}
          <motion.div variants={fadeUp} className="card flex flex-col justify-between gap-3 p-5">
            <div className="rounded-lg border border-line bg-surface-2/50 px-3 py-2">
              <Eyebrow>Selected work</Eyebrow>
              <p className="display text-[1.05rem] leading-tight text-paper">Systems · Sites · AI</p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Eyebrow>Showcase</Eyebrow>
                <p className="display text-[1.25rem] leading-none text-paper">Projects</p>
              </div>
              <Corner href="#work" label="View" />
            </div>
          </motion.div>

          {/* 4 — Core expertise */}
          <motion.div variants={fadeUp} className="card flex flex-col gap-3 p-5 sm:col-span-2">
            <Eyebrow>Core Expertise</Eyebrow>
            <div className="flex flex-wrap gap-2">
              {TECH.map((name) => (
                <TechLogo key={name} name={name} variant="chip" />
              ))}
            </div>
            <a
              href="#skills"
              data-cursor="Skills"
              className="link-underline mono mt-auto w-fit text-[0.66rem] uppercase tracking-[0.16em] text-dim"
            >
              Full stack →
            </a>
          </motion.div>

          {/* 5 — Specialization */}
          <motion.div variants={fadeUp} className="card flex flex-col gap-3 p-5">
            <div>
              <Eyebrow>Client work</Eyebrow>
              <p className="display text-[1.2rem] leading-tight text-paper">Services</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SERVICES.map(({ name, Icon }) => (
                <span key={name} className="chip justify-start gap-1.5 py-1 text-[0.7rem]">
                  <Icon aria-hidden size={13} className="text-accent" />
                  {name}
                </span>
              ))}
            </div>
            <a href="#services" data-cursor="Services" className="link-underline mono mt-auto w-fit text-[0.66rem] uppercase tracking-[0.16em] text-dim">
              Client services →
            </a>
          </motion.div>

          {/* 6 — Profiles */}
          <motion.div variants={fadeUp} className="card flex flex-col justify-between gap-4 p-5">
            <div className="flex gap-2">
              {[
                { Icon: FaGithub, href: SOCIALS.github, label: 'GitHub' },
                { Icon: FaLinkedin, href: SOCIALS.linkedin, label: 'LinkedIn' },
                { Icon: Mail, href: `mailto:${SOCIALS.email}`, label: 'Email' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  data-cursor={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-line text-dim transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon aria-hidden size={17} />
                </a>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Eyebrow>Stay Connected</Eyebrow>
                <p className="display text-[1.25rem] leading-none text-paper">Profiles</p>
              </div>
              <Corner href={SOCIALS.linkedin} label="Connect" />
            </div>
          </motion.div>

          {/* 7 — Stats trio */}
          <motion.div variants={fadeUp} className="card grid grid-cols-3 gap-2 p-5 sm:col-span-2">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col justify-center">
                <p className="display text-[clamp(1.5rem,2.6vw,2rem)] leading-none text-paper">
                  <CountUp value={s.v} decimals={s.decimals} play={revealed} format={(v) => `${v}${s.suffix}`} />
                </p>
                <p className="mono mt-1.5 text-[0.6rem] uppercase leading-snug tracking-[0.12em] text-faint">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* 8 — CTA */}
          <motion.div variants={fadeUp} className="card flex flex-col justify-between gap-4 p-5 sm:col-span-2">
            <div>
              <h3 className="display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-[1.05] text-paper">
                Let&apos;s <span className="serif-italic">work</span> together.
              </h3>
              <p className="mt-1.5 text-[0.9rem] text-dim">
                Currently open to full-time AI / Forward-Deployed Engineering roles.
              </p>
            </div>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Resume"
              aria-label="View resume — opens in a new tab"
              className="btn btn-primary w-fit"
            >
              View resume
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
