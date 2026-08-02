'use client';

import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { Reveal } from '@/components/ui/Reveal';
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
              {firstName}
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
              </ul>
            </nav>

            <div className="flex items-center gap-1">
              {socials.map(({ icon: Icon, href, label, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="grid h-10 w-10 place-items-center rounded-[var(--r-sm)] text-dim transition-colors hover:text-paper"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Bottom hairline row */}
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="mono text-[0.72rem] text-faint">
            © {year} {IDENTITY.name}
          </span>
          <span className="mono text-[0.72rem] text-faint">Built with Next.js</span>
        </div>
      </div>
    </footer>
  );
}
