'use client';

import { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Cpu,
  Boxes,
  Globe,
  Code2,
  Briefcase,
  Star,
  Check,
  ArrowRight,
  MessageSquare,
  type LucideIcon,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import { EASE_OUT_EXPO, fadeUp, staggerParent } from '@/lib/motion';
import { StackRevealContext } from '@/components/ui/StackPanel';
import TechLogo from '@/components/ui/TechLogo';

type Discipline = {
  key: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  projects: string;
  years: string;
  desc: string;
  stack: { name: string; level: number }[];
  focus: string[];
};

const DISCIPLINES: Discipline[] = [
  {
    key: 'fullstack',
    title: 'Full-Stack Development',
    subtitle: 'End-to-End Web Applications',
    icon: Layers,
    projects: '7',
    years: '1.5+',
    desc: 'Complete, transaction-safe web platforms with robust database schemas, secure sessions, and clean state flows — high-performance, modular architectures end to end.',
    stack: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 95 },
      { name: 'Node.js', level: 90 },
      { name: 'TypeScript', level: 92 },
      { name: 'PostgreSQL', level: 88 },
      { name: 'Prisma', level: 82 },
    ],
    focus: [
      'Production Next.js (App Router) & React',
      'Transaction-safe DB ops (PostgreSQL, MySQL)',
      'Performance optimization & fast loads',
      'Responsive layouts, clean state flows',
    ],
  },
  {
    key: 'ai',
    title: 'AI & Automation',
    subtitle: 'Intelligent Systems',
    icon: Cpu,
    projects: '4',
    years: '1+',
    desc: 'LLMs and automation wired into real workflows — invoice extraction, expense verification, WhatsApp-to-task pipelines — with measurable accuracy and full audit trails.',
    stack: [
      { name: 'OpenAI / LLMs', level: 88 },
      { name: 'n8n', level: 90 },
      { name: 'WhatsApp API', level: 85 },
      { name: 'Python', level: 80 },
      { name: 'RAG / Prompting', level: 80 },
      { name: 'Node.js', level: 90 },
    ],
    focus: [
      'LLM pipelines (93%+ extraction accuracy)',
      'AI-verified expense & approval automation',
      'WhatsApp-native workflow bots',
      '5+ live n8n automations',
    ],
  },
  {
    key: 'systems',
    title: 'Business Systems',
    subtitle: 'Operating Systems for Companies',
    icon: Boxes,
    projects: '3',
    years: '1.5+',
    desc: 'The internal platform a company runs on — procurement, expenses, approvals, HR — unified into one auditable brain, live in production.',
    stack: [
      { name: 'System Design', level: 85 },
      { name: 'Next.js', level: 95 },
      { name: 'Node.js', level: 90 },
      { name: 'PostgreSQL', level: 88 },
      { name: 'Prisma', level: 82 },
      { name: 'REST APIs', level: 90 },
    ],
    focus: [
      '₹3+ crore procurement in production',
      'Multi-stage approvals (up to 11)',
      '141-table unified operations schema',
      'Founder cockpit & plain-language reports',
    ],
  },
  {
    key: 'web',
    title: 'Web & E-commerce',
    subtitle: 'High-Conversion Sites',
    icon: Globe,
    projects: '3',
    years: '1.5+',
    desc: 'Fast, SEO-ready marketing sites and full e-commerce builds that actually sell — designed, built, deployed, and iterated in sprints.',
    stack: [
      { name: 'Next.js', level: 95 },
      { name: 'React', level: 95 },
      { name: 'Tailwind CSS', level: 94 },
      { name: 'TypeScript', level: 92 },
      { name: 'SEO', level: 85 },
      { name: 'CMS', level: 80 },
    ],
    focus: [
      'WordPress → React migration, 75% faster',
      'SEO-ready & Core Web Vitals optimized',
      'Full e-commerce: catalog, checkout, CMS',
      'Design → build → deploy, sprint-based',
    ],
  },
  {
    key: 'api',
    title: 'API & System Design',
    subtitle: 'Robust Backend Systems',
    icon: Code2,
    projects: '5',
    years: '1.5+',
    desc: 'Reliable REST APIs and third-party integrations — payments, messaging, ERP — with clean contracts, versioning, and resilient error handling.',
    stack: [
      { name: 'Node.js', level: 90 },
      { name: 'Express', level: 88 },
      { name: 'REST APIs', level: 90 },
      { name: 'PostgreSQL', level: 88 },
      { name: 'Webhooks', level: 85 },
      { name: 'Integrations', level: 88 },
    ],
    focus: [
      'RESTful API design & versioning',
      'WhatsApp / payment / ERP integrations',
      'Webhook pipelines with retries',
      'Automated ERP data entry',
    ],
  },
];

export default function CoreExpertise() {
  const [active, setActive] = useState(0);
  const d = DISCIPLINES[active];
  const revealed = useContext(StackRevealContext);

  return (
    <section id="skills" className="w-full py-10">
        <div className="container">
          <SectionHeader index="02" label="DISCIPLINES" title="Core expertise." />

          <motion.div
            initial="hidden"
            animate={revealed ? 'visible' : 'hidden'}
            variants={staggerParent(0.08)}
            className="mt-8 grid grid-cols-1 gap-3 lg:grid-cols-12"
          >
            {/* ── Left: expertise areas ── */}
            <motion.div variants={fadeUp} className="panel flex flex-col p-3 lg:col-span-4">
              <span className="mono px-1.5 pb-2 pt-0.5 text-[0.6rem] uppercase tracking-[0.2em] text-faint">
                Expertise Areas
              </span>
              <motion.div variants={staggerParent(0.06)} className="flex flex-col gap-1.5">
                {DISCIPLINES.map((item, i) => {
                  const on = i === active;
                  return (
                    <motion.button
                      variants={fadeUp}
                      key={item.key}
                      onClick={() => setActive(i)}
                      className={`group relative flex items-center gap-2.5 rounded-lg border p-2.5 text-left transition-colors duration-300 ${
                        on
                          ? 'border-[color-mix(in_oklab,var(--accent)_45%,var(--line))] bg-surface-2'
                          : 'border-transparent hover:bg-surface-2/60'
                      }`}
                    >
                      {on && <span className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-accent" />}
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-colors ${
                          on ? 'border-accent/40 text-accent' : 'border-line text-dim'
                        }`}
                        style={on ? { background: 'color-mix(in oklab, var(--accent) 12%, transparent)' } : undefined}
                      >
                        <item.icon size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className={`block text-[0.88rem] font-semibold leading-tight ${on ? 'text-paper' : 'text-dim'}`}>
                          {item.title}
                        </span>
                        <span className="mono block truncate text-[0.58rem] uppercase tracking-[0.1em] text-faint">
                          {item.subtitle}
                        </span>
                      </span>
                    </motion.button>
                  );
                })}
              </motion.div>

              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                <span className="chip gap-1.5 py-1 text-[0.68rem]">
                  <Star size={12} className="text-accent" /> 1.5+ Years
                </span>
                <span className="chip gap-1.5 py-1 text-[0.68rem]">
                  <Briefcase size={12} className="text-accent" /> 7+ Projects
                </span>
              </div>
            </motion.div>

            {/* ── Right: detail ── */}
            <motion.div variants={fadeUp} className="panel p-5 sm:p-6 lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={d.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-accent/40 text-accent"
                        style={{ background: 'color-mix(in oklab, var(--accent) 12%, transparent)' }}
                      >
                        <d.icon size={20} />
                      </span>
                      <div>
                        <h3 className="display text-[clamp(1.3rem,2.2vw,1.7rem)] leading-none text-paper">
                          {d.title}
                        </h3>
                        <p className="mono mt-1 text-[0.66rem] uppercase tracking-[0.16em] text-accent">
                          {d.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className="chip gap-1.5 py-1 text-[0.68rem]">
                        <Briefcase size={12} /> {d.projects} Projects
                      </span>
                      <span className="chip gap-1.5 py-1 text-[0.68rem]">
                        <Star size={12} /> {d.years} Years
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 max-w-3xl text-[0.9rem] leading-relaxed text-dim">{d.desc}</p>

                  <hr className="rule my-5" />

                  {/* Tech stack — click a logo to lift & glow */}
                  <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">
                    Tech Stack
                  </span>
                  <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                    {d.stack.map((t, i) => (
                      <motion.div
                        key={t.name}
                        initial={{ opacity: 0, scale: 0.6, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.12 + i * 0.06 }}
                      >
                        <TechLogo name={t.name} />
                      </motion.div>
                    ))}
                  </div>

                  <hr className="rule my-5" />

                  {/* Competencies */}
                  <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">
                    Core Focus &amp; Competencies
                  </span>
                  <div className="mt-3 grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
                    {d.focus.map((f) => (
                      <div key={f} className="flex items-start gap-2">
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-accent/40 text-accent">
                          <Check size={10} strokeWidth={3} />
                        </span>
                        <span className="text-[0.84rem] leading-snug text-dim">{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface-2/40 p-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent/40 text-accent">
                        <MessageSquare size={15} />
                      </span>
                      <div>
                        <p className="text-[0.88rem] font-semibold text-paper">Interested in this?</p>
                        <p className="text-[0.76rem] text-faint">Let&apos;s discuss your project.</p>
                      </div>
                    </div>
                    <a href="#contact" data-cursor="Let's talk" className="btn btn-primary text-[0.85rem]">
                      Get in touch
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
    </section>
  );
}
