'use client';

import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { Reveal } from '@/components/ui/Reveal';
import { MaskText, Magnetic, DrawRule } from '@/components/ui/Motion';
import { IDENTITY, NAV_LINKS, SOCIALS } from '@/data/content';

const firstName = IDENTITY.name.split(' ')[0];

const socials = [
  { icon: FaGithub, href: SOCIALS.github, label: 'GitHub', external: true },
  { icon: FaLinkedin, href: SOCIALS.linkedin, label: 'LinkedIn', external: true },
  { icon: Mail, href: `mailto:${SOCIALS.email}`, label: 'Email', external: false },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container py-14">
        <Reveal className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Wordmark + tagline */}
          <div className="max-w-sm">
            <span className="display text-[1.6rem] leading-none">
              <MaskText as="span" text={firstName} />
              <span className="text-accent">.</span>
            </span>
            <p className="mono mt-4 text-[0.8rem] leading-relaxed text-dim">
              Operating systems for real businesses.
            </p>
          </div>

          {/* Navigation + socials */}
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-14">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-dim transition-colors hover:text-paper"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                {/* Kept out of NAV_LINKS on purpose: that array also drives the
                    header nav, and the resume belongs in the footer and contact
                    section only. */}
                <li>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-dim transition-colors hover:text-paper"
                  >
                    Resume
                  </a>
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-1">
              {socials.map(({ icon: Icon, href, label, external }) => (
                <Magnetic key={label} strength={0.35}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="grid h-10 w-10 place-items-center rounded-[var(--r-sm)] text-dim transition-colors duration-300 hover:text-accent"
                  >
                    <Icon aria-hidden size={18} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Bottom hairline row — the rule draws itself in on enter */}
        <DrawRule className="mt-12" />
        <div className="flex flex-col gap-2 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="mono text-[0.72rem] text-faint">
            © {year} {IDENTITY.name}
          </span>
          <span className="mono text-[0.72rem] text-faint">Built with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
