# Job-search portfolio refresh

**Date:** 2026-12-22  
**Status:** Design approved; implementation not started  
**Repository:** `aniketx23/Aniket-Portfolio`

## Goal

Reposition the portfolio for AI Engineer, Forward-Deployed Engineer, and product-engineering applications while preserving its existing dark ledger visual system and production evidence. The first screen should make hiring intent clear; client-services content remains available but secondary.

## Non-goals

- No new visual theme, asset-generation pass, or unrelated refactor.
- No claim that Sam V1 is production software; it is a build approach/proposal.
- No layoff language.
- No employer code, client data, private repository links, or unverifiable metrics.
- No removal of the existing production case studies or contact channels.

## Content decisions

### Hero

- Keep the existing headline: “I build operating systems for real businesses.”
- Replace the project-services status with: “Open to full-time AI / Forward-Deployed Engineering roles.”
- Rewrite the supporting copy around reliable AI products, messy operational workflows, evidence, evaluation, and human control.
- Make the primary CTA resume-oriented (`View resume`) and keep a secondary path to selected work/contact.

### Work

- Change the section framing from “shipped to production” to a claim that covers both shipped systems and clearly labelled proposals.
- Keep the existing production projects and their verified metrics.
- Add a private-work card for the DigeeSell/Vibbber hiring-assessment platform:
  - Node/Express, MongoDB, Claude/OpenAI/DeepSeek, evaluation experiments, and multi-tenant isolation.
  - No external link; label it private work.
- Add a Sam V1 card:
  - Label: `BUILD APPROACH`.
  - Link: `https://unboxx-sam-deck.vercel.app`.
  - Describe the proposed cited project-memory layer and controlled weekly status draft.
  - Never describe it as shipped or live client software.
- Extend the project card model only as needed for status/visibility metadata and accessible external links.

### Timeline and facts

- Hagerstone: `AI & Automation Engineer, Apr 2025–Sep 2026`.
- DigeeSell Media Solutions / Vibbber: `AI Engineer, Oct–Dec 2026`.
- Current state: open to full-time AI / Forward-Deployed Engineering roles.
- Update experience to approximately `1.8 years` as of December 2026.
- Centralize stale source values so visible and canonical content agree, especially `2,200+ AI-verified expenses` and other existing production figures.
- Preserve the August 2026 as-of caption on the Hagerstone production metrics.

### Contact and services

- Change the contact lead from a client-only invitation to a hiring-compatible statement while retaining email, LinkedIn, GitHub, WhatsApp, and resume links.
- Keep services content, but make it secondary to the full-time role signal. Do not remove the existing client-work proof.

## Implementation boundaries

Likely files:

- `data/content.ts` — canonical identity, positioning, project records, journey, facts, and CTA copy.
- `components/Hero.tsx` — status/supporting copy/CTA rendering if the current data shape cannot express the new CTA.
- `components/About.tsx` — hardcoded experience count and hiring-oriented copy.
- `components/Work.tsx` — status label and accessible project-link treatment.
- `components/Journey.tsx` — renders the updated canonical journey.
- `components/Contact.tsx` — hiring-compatible CTA copy and WhatsApp message if required.
- `components/Services.tsx` — only if its heading or framing must be made secondary.
- `components/Highlights.tsx` — only if the role timeline or current status is duplicated there.

The existing token, typography, motion, card, and responsive systems remain unchanged unless a changed row introduces overflow or a real usability defect.

## Verification

Before declaring the update complete:

1. Run the repository's existing lint/build commands.
2. Verify the rendered desktop page at approximately 1440px: hero role signal, resume CTA, Sam V1 link, private-work label, and corrected timeline.
3. Verify the rendered mobile page at approximately 390px: menu, cards, links, and contact form remain usable.
4. Measure `document.documentElement.scrollWidth - document.documentElement.clientWidth` at approximately 390px and 1024px; both must be `0`.
5. Exercise project filters and the Sam V1 link; confirm external links have accessible labels and open in a new tab where appropriate.
6. Check the browser console for errors during initial load, menu interaction, filter changes, and contact-form interaction.
7. Confirm no old “Hagerstone … present”, `1.5 Years`, or stale `2,000+` visible claims remain.

## Acceptance criteria

- A recruiter can identify Aniket as open to full-time AI / Forward-Deployed Engineering roles from the first viewport.
- The portfolio still communicates the production procurement and expense systems with verified numbers.
- The Sam V1 deck is reachable from the portfolio and is explicitly marked as a build approach, not production work.
- The DigeeSell/Vibbber platform experience is represented without exposing confidential material.
- Timeline, experience, and metrics are internally consistent.
- Desktop and mobile layout remain visually coherent with zero horizontal overflow.
- Existing navigation, filters, contact channels, and resume link continue to work.
