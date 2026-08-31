import type { Metadata, Viewport } from 'next';
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { IDENTITY, POSITIONING } from '@/data/content';
import SmoothScroll from '@/components/ui/SmoothScroll';
import ScrollProgress from '@/components/ui/ScrollProgress';
import Preloader from '@/components/ui/Preloader';
import Cursor from '@/components/ui/Cursor';

/**
 * Type system — "The Operator's Record".
 *   Fraunces      → editorial display serif; craft and voice, used with restraint.
 *   IBM Plex Sans → body; the engineering-house sans, legible at length.
 *   IBM Plex Mono → data, labels, indices; tabular figures for the ledger motif.
 * Self-hosted via next/font: no render-blocking request, no layout shift.
 */
const display = Fraunces({
  subsets: ['latin'],
  axes: ['opsz', 'SOFT', 'WONK'],
  variable: '--font-display',
  display: 'swap',
});

const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const TITLE = `${IDENTITY.name} | Full-Stack Engineer & Systems Builder`;

export const metadata: Metadata = {
  metadataBase: new URL('https://aniket-portfolio-murex.vercel.app'),
  title: TITLE,
  description: POSITIONING.oneLiner,
  keywords: [
    'full-stack engineer',
    'AI integration',
    'procurement systems',
    'expense management',
    'WhatsApp automation',
    'business systems',
    'Delhi NCR',
    'custom software',
  ],
  authors: [{ name: IDENTITY.name }],
  creator: IDENTITY.name,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://aniket-portfolio-murex.vercel.app',
    title: TITLE,
    description: POSITIONING.oneLiner,
    siteName: IDENTITY.name,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Aniket Awasthi — I build operating systems for real businesses',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: POSITIONING.oneLiner,
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#100F0D',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: browser extensions inject attributes on <html>
    // before React hydrates, which would otherwise read as a mismatch.
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) inject
          data-* attributes on <body> before hydration, which would otherwise
          throw a false-positive hydration mismatch. */}
      <body className="antialiased" suppressHydrationWarning>
        {/* Runs before the curtain is painted. The Preloader markup is server
            rendered and React cannot skip it until it hydrates, so without this
            a returning visitor sees the curtain flash for that whole window.

            This appends its own <style> rather than setting an attribute on
            <html>: React renders <html> itself and reconciles its attributes on
            hydration, so a data-* flag set here does not reliably survive. A
            style node React never rendered is left alone.

            Covers both skip paths — already seen this session, or reduced
            motion — so neither ever sees the curtain flash before hydration.
            The key MUST match SEEN_KEY in components/ui/Preloader.tsx. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var seen=sessionStorage.getItem('preloaderSeen')==='1';var rm=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);if(seen||rm){var s=document.createElement('style');s.setAttribute('data-preloader-skip','');s.textContent='[data-preloader]{display:none!important}';document.head.appendChild(s)}}catch(e){}",
          }}
        />
        {/* Keyboard users land here first; visible only when focused. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
        >
          Skip to content
        </a>

        <Preloader />

        <SmoothScroll />
        <ScrollProgress />
        <Cursor />

        {children}
      </body>
    </html>
  );
}
