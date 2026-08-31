'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  User,
  Code2,
  Briefcase,
  Mail,
  ChevronDown,
  Route,
  Menu,
  X,
  type LucideIcon,
} from 'lucide-react';
import LogoMark from '@/components/ui/LogoMark';
import { IDENTITY } from '@/data/content';

type Child = { label: string; href: string; icon: LucideIcon };
type Item = { key: string; label: string; icon: LucideIcon; href: string; children?: Child[] };

const NAV: Item[] = [
  { key: 'home', label: 'Home', icon: Home, href: '#home' },
  {
    key: 'about',
    label: 'About',
    icon: User,
    href: '#about',
    children: [
      { label: 'About Me', href: '#about', icon: User },
      { label: 'My Journey', href: '#journey', icon: Route },
    ],
  },
  { key: 'skills', label: 'Skills', icon: Code2, href: '#skills' },
  { key: 'work', label: 'Work', icon: Briefcase, href: '#work' },
  { key: 'contact', label: 'Contact', icon: Mail, href: '#contact' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Navigation() {
  const [active, setActive] = useState('home');
  const [aboutOpen, setAboutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const s = window.scrollY;
      const vh = window.innerHeight;
      // Hero, About and Core Expertise are pinned stacked pages (one viewport each).
      let cur = 'home';
      if (s >= vh * 0.55) cur = 'about';
      if (s >= vh * 1.55) cur = 'skills';
      // The rest scroll normally in the sheet — detect by position.
      for (const id of ['journey', 'work', 'contact']) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * 0.4) cur = id === 'journey' ? 'about' : id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAboutOpen(false);
      setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const pill = (isActive: boolean) =>
    `flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[0.84rem] transition-colors duration-300 lg:gap-2 lg:px-4 lg:text-[0.92rem] ${
      isActive
        ? 'bg-surface-2 text-paper ring-1 ring-line'
        : 'text-dim hover:text-paper hover:bg-[color-mix(in_oklab,var(--paper)_6%,transparent)]'
    }`;

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="fixed inset-x-0 top-0 z-[80]"
    >
      <div className="container flex items-center justify-between gap-4 py-4">
        {/* Brand */}
        <a href="#home" className="group flex shrink-0 items-center gap-2" aria-label={IDENTITY.name}>
          <LogoMark size={30} className="transition-transform duration-500 group-hover:rotate-[-6deg]" />
          <span className="flex items-baseline gap-px">
            <span className="display text-[1.35rem] leading-none text-paper">Aniket</span>
            <span className="display text-[1.35rem] leading-none text-accent">.</span>
          </span>
        </a>

        {/* Switches at `lg`, not `md`: the pill is only absolutely centred from
            `lg` up, so between 768px and 1023px it sat in the flex flow and
            collided with the wordmark, truncating it to "Anike". Below `lg`
            the hamburger owns navigation and the wordmark has the row. */}
        <nav className="hidden lg:block lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <ul className="flex items-center gap-0.5 rounded-full border border-line bg-[color-mix(in_oklab,var(--surface)_75%,transparent)] p-1 backdrop-blur-md lg:gap-1 lg:p-1.5">
            {NAV.map((item) =>
              item.children ? (
                <li
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setAboutOpen(true)}
                  onMouseLeave={() => setAboutOpen(false)}
                >
                  {/* The label navigates; the chevron toggles. Hover alone left the
                      submenu unreachable by touch and keyboard. */}
                  <span className={`${pill(active === item.key)} pr-1.5`}>
                    <a href={item.href} className="flex items-center gap-1.5 lg:gap-2">
                      <item.icon size={16} strokeWidth={1.9} />
                      {item.label}
                    </a>
                    <button
                      type="button"
                      onClick={() => setAboutOpen((v) => !v)}
                      aria-expanded={aboutOpen}
                      aria-label={`${item.label} submenu`}
                      className="grid h-5 w-5 place-items-center rounded-full text-current"
                    >
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-300 ${aboutOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </span>

                  <AnimatePresence>
                    {aboutOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: EASE }}
                        className="absolute left-0 top-full mt-2 min-w-[224px] overflow-hidden rounded-2xl border border-line bg-[color-mix(in_oklab,var(--surface)_92%,transparent)] p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md"
                      >
                        {item.children.map((c, i) => (
                          <a
                            key={c.href}
                            href={c.href}
                            onClick={() => setAboutOpen(false)}
                            className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-[0.92rem] text-dim transition-colors hover:bg-surface-2 hover:text-paper ${
                              i > 0 ? 'mt-0.5 border-t border-line-2 pt-3' : ''
                            }`}
                          >
                            <c.icon size={16} strokeWidth={1.9} />
                            {c.label}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ) : (
                <li key={item.key}>
                  <a href={item.href} className={pill(active === item.key)}>
                    <item.icon size={16} strokeWidth={1.9} />
                    {item.label}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-xl text-paper lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Desktop balancer so the centered pill stays visually centered */}
        <span className="hidden w-[30px] lg:block" aria-hidden />
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="container lg:hidden"
          >
            <ul className="mt-1 flex flex-col gap-1 rounded-2xl border border-line bg-[color-mix(in_oklab,var(--surface)_94%,transparent)] p-2 backdrop-blur-md">
              {NAV.flatMap((item) =>
                item.children
                  ? [
                      <li key={item.key}>
                        <span className="flex items-center gap-3 px-3 py-2 text-[0.72rem] uppercase tracking-[0.18em] text-faint">
                          <item.icon size={15} /> {item.label}
                        </span>
                      </li>,
                      ...item.children.map((c) => (
                        <li key={c.href}>
                          <a
                            href={c.href}
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-3 rounded-xl px-6 py-3 text-paper transition-colors hover:bg-surface-2"
                          >
                            <c.icon size={16} /> {c.label}
                          </a>
                        </li>
                      )),
                    ]
                  : [
                      <li key={item.key}>
                        <a
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 rounded-xl px-3 py-3 text-paper transition-colors hover:bg-surface-2"
                        >
                          <item.icon size={16} /> {item.label}
                        </a>
                      </li>,
                    ]
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
