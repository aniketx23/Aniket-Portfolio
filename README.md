# The Operator's Record

Source of [aniket-portfolio-murex.vercel.app](https://aniket-portfolio-murex.vercel.app) — my portfolio of production systems built for a Delhi-NCR interior design & build firm and independent clients.

## What it presents

Case studies of internal business systems I designed, built and operate solo: procurement (requisition → RFQ → AI-parsed quotes → PO), AI expense verification and cash advances, a unified company platform, facade estimation & tendering, and labour & contractor billing — plus web work. Every number on the site is counted from live production databases; money figures use floor language (₹3+ crore raised, ₹2.3 crore+ paid) and dormant systems are described in the past tense. If a metric couldn't be verified, it isn't on the site.

## Stack

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion + Lenis · deployed on Vercel, server-rendered.

## Design

"The Operator's Record" — an all-dark ledger aesthetic: warm ink `#100F0D`, a single gold accent `#E9B872`, Fraunces for display, IBM Plex Sans for body, IBM Plex Mono for figures. The recurring motif is a ledger row: label · dotted leader · tabular figure.

## Running locally

```bash
npm install
npm run dev
```

Content lives in `data/content.ts` (with some sections still hardcoded in components — see `About.tsx`, `CoreExpertise.tsx`).

---

Aniket Awasthi · [LinkedIn](https://www.linkedin.com/in/aniket-awasthi08/) · aniketawasthi.work@gmail.com
