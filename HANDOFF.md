# Session handoff — portfolio context for the next chat

_Project worked on: the **personal portfolio** (`aniket-portfolio-v2`)._

---

## Quick status

| Path | Dev URL | Git state |
|---|---|---|
| `/Users/aniketawasthi/Downloads/Aniiket/aniket-portfolio-v2` | `:3001` (`npm run dev` → `next dev -p 3001`) | all **uncommitted**; no remote pushed |

**Hub process:** `portfolio` (:3001) running, serving `200`.

---

## Portfolio (`aniket-portfolio-v2`)

**Stack:** Next.js App Router (Turbopack, Next 16.2.x) + Tailwind **v4** + framer-motion + **Lenis** smooth scroll. `npm run dev` → `next dev -p 3001`. **Subject:** Aniket Awasthi — full-stack engineer shipping production ERP/procurement/automation ("operating systems for real businesses").

**Git:** repo exists but most of `components/`, `data/`, `lib/` is **untracked**; everything is **uncommitted**, nothing pushed. There's an untracked `public/profile.jpeg` (used in the About card).

### Design language — "The Operator's Record"
Warm ink `#100F0D`, one gold accent `#E9B872`, **Fraunces** (display serif) + **IBM Plex Sans** (body) + **IBM Plex Mono** (data). Signature "ledger" motif (label · dotted leader · tabular figure). Set up in `app/globals.css` (design system; custom classes live in **`@layer components`** so Tailwind utilities like `hidden`/`text-accent` reliably override them — important when combining) and `app/layout.tsx` (fonts).

> Note: since the initial redesign the site grew a lot (preloader, `SpaceBackdrop` falling stars, `StackedHero`, `StackPanel` stacked-pinned pages, `CoreExpertise`, slime `Cursor`, `CurvedSheet`, `TechLogo`, bento About). Some components differ from the original redesign versions.

### Work done this session
1. **Preloader** (`components/ui/Preloader.tsx`) — slowed the `0→100%` count (`loadMs` 3200→**5000**); added a **"Welcome."** beat phase (`load → welcome → expand`); slowed the background role-banner marquee (**42s → 88s**). Reduced-motion path stays fast.
2. **Brand-reactive hero** (`components/Hero.tsx` + new **`components/ui/HeroAmbient.tsx`**) — hovering a social **tunes the whole hero to that brand**: a giant half-transparent glowing brand glyph (screen blend), brand-colored falling stars, and **all three icons glow that brand color simultaneously**. Colors: GitHub `#b7a6ff` (violet), LinkedIn `#48a6ff` (blue), Email `#f0bd68` (gold). `active` state lifted to `Hero`; triggered by `onHoverStart/End` + `onFocus/Blur`.
3. **Slime cursor smoothness** (`components/ui/Cursor.tsx`) — the gooey **6-blob goo-filter + mix-blend-difference** cursor (hero mode; dot+ring elsewhere) was laggy. Made smooth **without changing behaviour**: promoted the goo container + blobs to their own **GPU compositor layer** (`will-change: transform` + `translateZ(0)`) so the page underneath isn't repainted each frame; guarded `pointermove` to only `setState` on real boundary changes.  ⚠️ **DO NOT remove the slime cursor** — I removed it once, the user objected, it was restored. It's a wanted signature feature.
4. **Scroll feel** (`components/ui/SmoothScroll.tsx`) — Lenis `duration:1.1` exponential settle → **`lerp:0.12`** (snappier, kills the "stuck" feel); anchor `scrollTo` 1.4s→0.9s.
5. **HeroAmbient perf** — removed per-frame `drop-shadow` filters on the giant glyph + stars (glow via `screen` blend + radial wash); added `will-change`.
6. **Scroll-driven page "bend"** (`components/ui/StackPanel.tsx` + new **`components/ui/CurvedSheet.tsx`** + `app/page.tsx`) — the stacked panels' curved top (`border-top-radius: 50% 96px`) was static. Now the vertical radius is **scroll-driven**: arcs while the panel rises, flattens to `0` by the time its top reaches the **viewport middle**, stays flat when settled. `StackPanel` covers About + CoreExpertise; `CurvedSheet` wraps the final sheet (Journey→Footer) in `page.tsx`.
7. **Hydration error fix** (`app/layout.tsx`) — added **`suppressHydrationWarning`** to `<body>`. Cause was the **Grammarly** extension injecting `data-gr-*` attributes on `<body>` before hydration (false positive; won't reproduce incognito / in prod).

### Gotchas / notes
- **Lenis intercepts programmatic `window.scrollTo`** → headless screenshots at exact scroll positions are unreliable; step-scroll with waits, and note the goo cursor active in headless can hang the tab.
- **Custom cursor** only enables on `pointer: fine` + non-reduced-motion; it's a metaball goo (inherently GPU work) — kept, now layer-isolated.
- **Preloader plays ~7.7s on every load** (load 5s + welcome 1.1s + expand 1.3s). If it's annoying during dev, that's why.
- Tailwind v4 `@layer` ordering matters (see design-language note above).

### Not done / possible next steps
- **Commit + deploy** (nothing committed yet; no remote).
- Optional further perf: reduce nav `backdrop-blur` and `SpaceBackdrop` star count; add `suppressHydrationWarning` to `<html>` too if any extension touches it.
- Confirm `public/profile.jpeg` is wired where intended.

---

## How to resume quickly
`cd /Users/aniketawasthi/Downloads/Aniiket/aniket-portfolio-v2 && npm run dev` → open `http://localhost:3001`.
