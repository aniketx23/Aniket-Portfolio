# Job-search portfolio refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition the existing portfolio for full-time AI / Forward-Deployed Engineering hiring while preserving its production evidence, dark ledger visual system, navigation, filters, contact channels, and resume link.

**Architecture:** Keep `data/content.ts` as the single canonical source for positioning, facts, projects, timeline, and CTA copy. Extend the existing `Project` record with a finite status field so `Work` can distinguish shipped production systems, private work, and the Sam V1 build approach without a second card system. Make only surgical component changes to expose the canonical hiring signal and status metadata; do not introduce a new visual theme or animation system.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript 5, Tailwind CSS 4, Framer Motion, existing portfolio components and motion primitives.

## Global Constraints

- Keep the headline exactly: `I build operating systems for real businesses.`
- Use the exact hiring signal: `Open to full-time AI / Forward-Deployed Engineering roles.`
- Do not mention the layoff.
- Keep all production metrics grounded in the existing canonical data; use `2,200+ AI-verified expenses`, never `2,000+`.
- Represent Hagerstone as `AI & Automation Engineer, Apr 2025–Sep 2026`.
- Represent DigeeSell Media Solutions / Vibbber as `AI Engineer, Oct–Dec 2026`.
- Use approximately `1.8 years` as of December 2026; remove visible `1.5` experience claims.
- Mark the Sam V1 entry `BUILD APPROACH` and never describe it as shipped, live, or production software.
- Mark the DigeeSell/Vibbber hiring-assessment platform as `PRIVATE WORK`; expose no employer code, client data, or confidential link.
- Preserve the August 2026 as-of caption on Hagerstone production metrics.
- Preserve existing navigation, project filters, contact form, email, LinkedIn, GitHub, WhatsApp, and `/resume.pdf` links.
- Reuse existing tokens, typography, cards, motion primitives, and responsive layout classes.
- No new dependencies, theme, assets, or unrelated refactor.

---

### Task 1: Centralize job-search content and project status metadata

**Files:**
- Modify: `data/content.ts:14-172, 197-203, 258-334, 344-375, 384-409`
- Test: `npm run lint`

**Interfaces:**
- Produces `POSITIONING.hero.availability`, the revised `POSITIONING.hero.subheadline`, revised CTA labels, corrected canonical copy, and the updated `Project` type consumed by `Hero.tsx` and `Work.tsx`.
- `Project.status` is the finite union `'production' | 'private' | 'build-approach'`; every project record supplies one value.

- [ ] **Step 1: Add canonical hiring copy and separate CTA labels**

In `data/content.ts`, make the positioning and CTA objects exactly equivalent to this shape while retaining the existing `h1`:

```ts
export const POSITIONING = {
  hero: {
    h1: "I build operating systems for real businesses.",
    sub: "Reliable AI products around messy operational workflows — with evidence, evaluation, and human control.",
    subheadline:
      "I build reliable AI products around messy operational workflows — with evidence, evaluation, and human control.",
    availability: "Open to full-time AI / Forward-Deployed Engineering roles.",
    role: "AI / Forward-Deployed Engineer",
  },
  oneLiner:
    "AI engineer who builds reliable products around messy operational workflows, with evidence, evaluation, and human control.",
};
```

Replace only the `COPY_BANK` button fields with separate labels so the hero resume CTA does not rename the contact-form submit action:

```ts
export const COPY_BANK = {
  sectionHeaders: {
    casestudies: "Systems, proposals, and AI — built with evidence.",
    services: "Client work, when useful",
    process: "How a project runs",
  },
  buttons: {
    heroResume: "View resume",
    heroWork: "See selected work",
    contactSubmit: "Send message",
    whatsapp: "WhatsApp me",
    caseStudy: "Read the case study",
    bookCall: "Book a call",
  },
};
```

- [ ] **Step 2: Correct stale canonical facts and timeline text**

Update these exact values in `data/content.ts`:

```ts
// CASE_STUDIES SYS-02
{ label: "AI-verified expenses", value: "2,200+" },

// QUICK_STATS
{ value: 2200, suffix: "+", label: "AI-verified expenses" },

// ABOUT
export const ABOUT = {
  bio: "I'm Aniket Awasthi, an AI engineer in Delhi NCR. I build reliable products around messy operational workflows — procurement, expenses, approvals, hiring assessment, and evaluation — with evidence and human control. At Hagerstone I designed and operated a production platform carrying ₹3+ crore of purchase orders, 76 employees onboarded across 13 departments, and 2,200+ AI-verified expenses. I then worked on an LLM hiring-assessment platform at DigeeSell Media Solutions / Vibbber.",
  workHistory: "AI & Automation Engineer, Hagerstone International (P) Ltd., Apr 2025–Sep 2026 · AI Engineer, DigeeSell Media Solutions / Vibbber, Oct–Dec 2026 · B.Tech CSE, Bennett University, 2025 · Co-founder, YUMMMO (incubated, Bennovate 3.0).",
};

// FINAL_CTA
export const FINAL_CTA = {
  headline: "Currently open to full-time AI / Forward-Deployed Engineering roles.",
  subheadline: "I build reliable AI products around real operational constraints.",
};
```

- [ ] **Step 3: Extend the project model and annotate every card**

Replace the `Project` type with:

```ts
export type ProjectStatus = "production" | "private" | "build-approach";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  blurb: string;
  tags: string[];
  metric?: string;
  link?: string;
};
```

Add `status: "production"` to each existing production/web/AI project. Keep their current verified blurbs, tags, metrics, and public link. Add these two records after `AI-02`:

```ts
  {
    id: "AI-03",
    title: "Hiring Assessment Platform",
    category: "AI",
    status: "private",
    blurb:
      "Private LLM hiring-assessment platform built with Node/Express and MongoDB, integrating Claude, OpenAI, and DeepSeek with evaluation experiments and multi-tenant isolation.",
    tags: ["Node.js", "MongoDB", "LLM", "Evals"],
  },
  {
    id: "AI-04",
    title: "Sam V1 — Project Intelligence",
    category: "AI",
    status: "build-approach",
    blurb:
      "A proposed cited project-memory layer for source-grounded answers and controlled weekly status drafts. This is a build approach, not shipped client software.",
    tags: ["LLM", "Retrieval", "Evaluation", "Microsoft 365"],
    link: "https://unboxx-sam-deck.vercel.app",
  },
```

- [ ] **Step 4: Replace the journey with the factual employment sequence**

Keep the earlier education/startup entries and replace the current 2025, 2026, and Now entries with:

```ts
  {
    year: "2025",
    title: "B.Tech CSE + first engineering role",
    body: "Graduated B.Tech Computer Science from Bennett University and joined Hagerstone International as an AI & Automation Engineer in April 2025.",
  },
  {
    year: "Apr–Sep 2026",
    title: "Hagerstone production systems",
    body: "Designed, built and operated procurement, expense, approval and workflow systems as a one-person product team, with ₹3+ crore of purchase orders raised and 2,200+ AI-verified expenses.",
  },
  {
    year: "Oct–Dec 2026",
    title: "AI Engineer at DigeeSell / Vibbber",
    body: "Owned an LLM hiring-assessment platform with multi-tenant isolation, provider comparisons, evaluation experiments, and production-minded review flows.",
  },
  {
    year: "Now",
    title: "Open to full-time AI / FDE roles",
    body: "Looking for a team where reliable AI products, operational systems, and evidence-driven engineering matter.",
  },
```

- [ ] **Step 5: Commit the canonical content change**

Run:

```bash
npm run lint
```

Expected: ESLint exits `0` with no new errors. Then commit:

```bash
git add data/content.ts
git commit -m "content: align portfolio with AI engineering search"
```

---

### Task 2: Make the first viewport hiring-first and keep contact copy compatible

**Files:**
- Modify: `components/Hero.tsx:9, 149-154, 239-269`
- Modify: `components/About.tsx:14-27, 67-74, 138-154, 201-214`
- Modify: `components/CoreExpertise.tsx:41-42, 87-88, 110-111, 133-134, 210-213`
- Modify: `components/Contact.tsx:17-21, 216, 314-324`
- Modify: `components/Services.tsx:28-30`
- Test: `npm run lint`

**Interfaces:**
- Consumes `POSITIONING.hero.availability`, `COPY_BANK.buttons.heroResume`, `COPY_BANK.buttons.heroWork`, and `COPY_BANK.buttons.contactSubmit` from Task 1.
- Produces a visible first-viewport role signal, a resume link that opens in a new tab, a selected-work secondary link, and a contact form that still submits with the label `Send message`.

- [ ] **Step 1: Replace the hero status and CTA block**

In `Hero.tsx`, keep the existing imports except add no new dependency. Replace the right-edge `Available for projects` block with a short decorative label:

```tsx
      <div className="absolute right-3 top-1/2 hidden -translate-y-1/2 [writing-mode:vertical-rl] lg:block">
        <span className="mono text-[0.66rem] uppercase tracking-[0.32em] text-faint">
          Open to roles
        </span>
      </div>
```

Immediately after the existing sub-headline paragraph, add the exact hiring signal:

```tsx
      <motion.p
        variants={fade}
        initial="hidden"
        animate={state}
        custom={0.74}
        className="relative z-10 mt-4 max-w-[36rem] text-center mono text-[0.68rem] uppercase leading-relaxed tracking-[0.16em] text-accent"
      >
        {POSITIONING.hero.availability}
      </motion.p>
```

Replace the single CTA anchor with this two-link block:

```tsx
      <motion.div
        variants={fade}
        initial="hidden"
        animate={state}
        custom={0.82}
        className="relative z-20 mt-9 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Resume"
          className="btn group relative overflow-hidden border border-[color-mix(in_oklab,var(--accent)_55%,var(--line))] px-7 py-3.5 text-paper"
          style={{ boxShadow: '0 0 40px -12px color-mix(in oklab, var(--accent) 60%, transparent)' }}
          aria-label="View resume — opens in a new tab"
        >
          <span className="relative z-10 flex items-center gap-2">
            {COPY_BANK.buttons.heroResume}
            <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </a>
        <a href="#work" data-cursor="Selected work" className="btn btn-ghost">
          {COPY_BANK.buttons.heroWork}
          <ArrowRight size={17} />
        </a>
      </motion.div>
```

- [ ] **Step 2: Update hardcoded experience and client-work framing**

In `About.tsx`, make these exact substitutions:

```tsx
const STATS = [
  { v: 1.8, decimals: 1, suffix: '', label: 'Years exp.' },
  { v: 18, decimals: 0, suffix: '+', label: 'Tech stack' },
  { v: 7, decimals: 0, suffix: '+', label: 'Projects' },
];
```

```tsx
              <Eyebrow>AI / Forward-Deployed Engineer</Eyebrow>
```

```tsx
                I build reliable AI products around messy operational workflows — with evidence,
                evaluation, and human control.
```

Change the specialization card labels without removing the section or its services:

```tsx
              <Eyebrow>Client work</Eyebrow>
              <p className="display text-[1.2rem] leading-tight text-paper">Services</p>
```

```tsx
              Client services →
```

Change the bento CTA copy and button:

```tsx
                Currently open to full-time AI / Forward-Deployed Engineering roles.
```

```tsx
              View resume
              <ArrowUpRight size={16} />
```

The `View resume` text must be wrapped in an anchor to `/resume.pdf` with `target="_blank"`, `rel="noopener noreferrer"`, and `aria-label="View resume — opens in a new tab"`, replacing the existing `href="#contact"` CTA.
Also update the visible expertise experience values in `CoreExpertise.tsx`. Every `DISCIPLINES` record that currently has `years: '1.5'` must use `years: '1.8'` (the Full-stack, Systems, Web, and APIs records), and the summary chip must read:

```tsx
<Star size={12} className="text-accent" /> 1.8 Years
```

The existing detail chip remains data-driven as `{d.years} Years`, so it will render `1.8 Years` from the corrected records.


- [ ] **Step 3: Keep contact channels while making the form label explicit**

In `Contact.tsx`, change the WhatsApp prefilled message to:

```ts
      'Hi Aniket, I saw your portfolio and would like to discuss an AI / Forward-Deployed Engineering role.',
```

Change the submit label expression to:

```tsx
{sending ? 'Sending…' : COPY_BANK.buttons.contactSubmit}
```

Change the availability paragraph to:

```tsx
            <p className="mono mt-4 border-t border-line pt-4 text-[0.78rem] leading-relaxed text-dim">
              {POSITIONING.hero.availability}{' '}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-paper"
              >
                Resume
              </a>
            </p>
```

Update the import to include `POSITIONING`:

```ts
import { FINAL_CTA, IDENTITY, COPY_BANK, POSITIONING } from '@/data/content';
```

- [ ] **Step 4: Make services visibly secondary without removing them**

In `Services.tsx`, replace the section header with:

```tsx
        <SectionHeader index="04" label="CLIENT SERVICES" title="Client work, when useful." />
```

- [ ] **Step 5: Lint and commit the hiring-first component changes**

Run:

```bash
npm run lint
```

Expected: ESLint exits `0` with no errors. Then commit:

```bash
git add components/Hero.tsx components/About.tsx components/Contact.tsx components/Services.tsx
git commit -m "feat: make portfolio hiring-first"
```

---

### Task 3: Render production, private, and build-approach project states accessibly

**Files:**
- Modify: `components/Work.tsx:50-107, 171-178`
- Test: `npm run lint`

**Interfaces:**
- Consumes `Project.status` from Task 1.
- Produces a visible status chip for every project and a Sam V1 link with the accessible label `Open Sam V1 — Project Intelligence build approach — opens in a new tab`.

- [ ] **Step 1: Add a finite status-label map**

After the `Filter` type in `Work.tsx`, add:

```ts
const STATUS_LABEL: Record<Project['status'], string> = {
  production: 'LIVE · PRODUCTION',
  private: 'PRIVATE WORK',
  'build-approach': 'BUILD APPROACH',
};
```

- [ ] **Step 2: Replace the project card header status rendering**

Replace the current header inside `ProjectCard` with:

```tsx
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
```

- [ ] **Step 3: Make external project links status-aware and accessible**

Replace the existing `project.link` anchor block with:

```tsx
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
```

- [ ] **Step 4: Confirm the section heading and card copy**

Replace the `SectionHeader` title with:

```tsx
          title="Systems, proposals, and AI — built with evidence."
```

Do not change the filter values or `AnimatePresence` behavior.

- [ ] **Step 5: Lint and commit the project-state rendering**

Run:

```bash
npm run lint
```

Expected: ESLint exits `0`. Then commit:

```bash
git add components/Work.tsx
git commit -m "feat: distinguish portfolio project states"
```

---

### Task 4: Verify the complete hiring refresh in production build and browsers

**Files:**
- Modify: none unless verification reveals a concrete defect.
- Test: `npm run lint`, `npm run build`, browser smoke checks at 1440px and 390px.

**Interfaces:**
- Verifies the observable page contract from the approved specification; no new test framework or test fixture is required for this content/UI change.

- [ ] **Step 1: Run repository validation**

Run:

```bash
npm run lint && npm run build
```

Expected: both commands exit `0`; the Next.js production build completes without TypeScript, ESLint, or route errors.

- [ ] **Step 2: Start the production server for browser verification**

Run the built app using the existing process manager:

```bash
npm run start
```

Expected: Next.js listens on the configured production port (default `3000` unless the process reports another available port).

- [ ] **Step 3: Verify the desktop first viewport and content states**

At approximately `1440px` wide, verify all of the following in the rendered page:

- The hero headline remains `I build operating systems for real businesses.`
- The hero contains `Open to full-time AI / Forward-Deployed Engineering roles.`.
- `View resume` opens `/resume.pdf` in a new tab.
- `See selected work` scrolls to `#work`.
- Work includes `PRIVATE WORK` for `Hiring Assessment Platform` with no external link.
- Work includes `BUILD APPROACH` for `Sam V1 — Project Intelligence` and its external link opens `https://unboxx-sam-deck.vercel.app` in a new tab.
- Production cards still show `₹3+ crore`, `₹2.3 crore+`, and `2,200+` metrics.
- The journey contains `Apr–Sep 2026`, `Oct–Dec 2026`, and the current open-role entry.
- No visible `1.5`, `2,000+`, or `Hagerstone ... present` remains.

- [ ] **Step 4: Verify mobile controls, filters, links, and overflow**

At approximately `390px` wide:

- Open and close the navigation menu.
- Change the Work filter to `AI`, then return to `All`.
- Confirm the private and build-approach cards remain readable without clipping.
- Activate the Sam V1 link and confirm it opens a new tab.
- Focus and submit the contact form with invalid required fields; confirm native validation remains usable and no layout jump prevents interaction.
- Evaluate:

```js
({
  width: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  height: document.documentElement.scrollHeight,
})
```

Expected: `width === 0` at both `390px` and `1024px` widths.

- [ ] **Step 5: Check browser console and finish the branch**

With the page freshly loaded, after menu interaction, filter changes, link activation, and contact-form interaction, confirm the browser console has no errors. Stop the server, inspect the final diff, and run:

```bash
git status --short --branch
```

Expected: only the intended implementation commits are present and no generated build output is untracked. If all checks pass, commit any final surgical fix with a specific message, then report the exact commands and browser scenarios exercised.

## Self-review checklist

- **Spec coverage:** Tasks 1–3 cover every content, model, component, timeline, status, CTA, and secondary-services requirement; Task 4 covers every listed verification and acceptance criterion.
- **Placeholder scan:** No task contains `TBD`, `TODO`, `implement later`, or an unspecified test. Every code edit has an exact path and replacement snippet.
- **Type consistency:** `Project.status` is defined in Task 1, every project receives it in Task 1, and `Work.tsx` consumes it through `Record<Project['status'], string>` in Task 3. `POSITIONING.hero.availability` and all new CTA labels are defined in Task 1 before Task 2 consumes them.
