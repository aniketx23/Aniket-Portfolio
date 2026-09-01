// PART A — CANONICAL CONTENT from brief
// All verified metrics as of August 2026

export const IDENTITY = {
  name: "Aniket Awasthi",
  location: "Delhi NCR, India",
  email: "aniketawasthi.work@gmail.com",
  linkedin: "https://www.linkedin.com/in/aniket-awasthi08/",
  github: "https://github.com/aniketx23",
  whatsapp: "919837266622", // country code + digits, no "+"
  calendly: "", // TODO: Add booking link
};

export const POSITIONING = {
  hero: {
    h1: "I build operating systems for real businesses.",
    sub: "Custom procurement, expense, and workflow systems — AI-assisted, WhatsApp-native, live in production with ₹3+ crore moving through them. And websites that actually convert.",
    // Rendered under the h1. Shorter and plainer than `sub` above, which is the
    // long-form positioning paragraph kept for other surfaces.
    subheadline:
      "I turn WhatsApp and Excel into software — procurement, expense, and approval systems, live in production.",
    // The role term, demoted out of the h1 but kept on the page for scanning/SEO.
    role: "Full-Stack Software Engineer",
  },
  oneLiner: "Full-stack engineer who builds the operating systems of real businesses — AI-assisted procurement, expense, and workflow platforms moving crores in live production.",
};

export const CANONICAL_NUMBERS = [
  { label: "Purchase orders raised", value: 30000000, display: "₹3+ crore", asOf: "Aug 2026" },
  { label: "Paid to vendors", value: 23000000, display: "₹2.3 crore+", asOf: "Aug 2026" },
  { label: "Project sites", value: 85, display: "85+", asOf: "Jun 2026" },
  { label: "Employees onboarded", value: 76, display: "76", asOf: "Jul 2026" },
  { label: "AI-verified expenses", value: 2200, display: "2,200+", asOf: "Aug 2026" },
];

export const PROOF_STRIP = {
  numbers: [
    "₹3+ crore of purchase orders raised",
    "₹2.3 crore+ paid to vendors",
    "85+ project sites",
    "76 employees onboarded across 13 departments",
    "2,200+ AI-verified expenses",
  ],
  caption: "All figures from live production systems · August 2026",
};

export const CASE_STUDIES = [
  {
    id: "SYS-01",
    title: "Procurement Operating System",
    subtitle: "A Delhi-NCR interior design & build firm",
    hook: "How a mid-sized company moved ₹3+ crore of procurement from WhatsApp chaos to a founder-controlled, AI-assisted system — built and shipped by one engineer.",
    numbers: [
      { label: "Committed PO value", value: "₹3+ crore" },
      { label: "Vendor payments", value: "₹2.3 crore+" },
      { label: "Suppliers in master", value: "760+" },
    ],
    revision: "REV. LIVE · JUL 2026",
    slug: "procurement-operating-system",
  },
  {
    id: "SYS-02",
    title: "Expense & Cash-Advance Automation",
    subtitle: "Field cash accountability at scale",
    hook: "An AI-verified expense and cash-advance platform for 85+ project sites — where an engineer can't file an expense without an approved advance, and the founder signs off on every payout from WhatsApp.",
    numbers: [
      { label: "Project sites", value: "85+" },
      { label: "AI-verified expenses", value: "2,000+" },
      { label: "Approval stages", value: "Up to 11" },
    ],
    revision: "REV. LIVE · JUL 2026",
    slug: "expense-cash-advance-automation",
  },
  {
    id: "SYS-03",
    title: "The Unified Operations Platform",
    subtitle: "Three systems, one company brain",
    hook: "Consolidating procurement, finance, and HR from three disconnected apps into one platform — with a company-wide performance score, WhatsApp-to-task AI, and a founder cockpit that answers questions in plain language.",
    numbers: [
      { label: "Systems unified", value: "3 → 1" },
      { label: "Database tables", value: "141" },
      { label: "WhatsApp groups monitored", value: "77" },
    ],
    revision: "REV. LIVE · JUL 2026",
    slug: "unified-operations-platform",
  },
];

export const SERVICES = [
  {
    title: "Custom Business Systems & Automation",
    description: "End-to-end internal platforms: procurement, expense/cash-advance management, approvals, task delegation, attendance, vendor management. Built around how the company already works — approvals on WhatsApp, AI to remove data entry, audit trails to remove doubt. Delivered as working software in production, not a slide deck.",
    engagement: "Scoped build (4–10 weeks) + optional monthly retainer for extension and support.",
  },
  {
    title: "Websites & E-commerce",
    description: "Fast, SEO-ready marketing sites and full e-commerce builds for brands that need their site to sell. Design, build, deploy, and iterate — sprint-based.",
    engagement: "Fixed-scope sprint(s), typically 3–6 weeks.",
  },
];

export const HOW_I_WORK = [
  {
    step: "01",
    title: "Scope call",
    description: "Understand your operations, pain points, and what success looks like.",
  },
  {
    step: "02",
    title: "Fixed-scope sprint plan",
    description: "Clear deliverables, timeline, and cost — no hourly billing uncertainty.",
  },
  {
    step: "03",
    title: "Build in weekly demos",
    description: "You see progress every week, give feedback, and steer the direction.",
  },
  {
    step: "04",
    title: "Ship + support",
    description: "Deploy to production, train your team, and provide post-launch support.",
  },
];

export const SECONDARY_WORK = [
  {
    title: "Corporate website rebuild",
    description: "WordPress to React migration, server-rendered. 102 inbound leads captured through the site since November 2025.",
    tech: "React · Tailwind · SEO",
    note: "Design & build firm (anonymized client)",
  },
  {
    title: "3TATTAVA E-commerce",
    description: "Full e-commerce for Performance Ayurveda brand: product pages, checkout, knowledge center, lab verification.",
    tech: "Next.js · E-commerce · CMS",
    link: "https://www.3tattava.com",
  },
  {
    title: "AI Invoice Extraction",
    description: "Every LLM output confidence-scored and human-verified before it touches a financial record, with thresholds and tolerances as deployment variables.",
    tech: "LLM API · Node.js · Integration",
  },
  {
    title: "Automation Suite",
    description: "n8n in queue mode — dedicated worker, Redis, Postgres — running daily reports, lead pipelines, resume screening and WhatsApp summaries.",
    tech: "n8n · WhatsApp API · Webhooks",
  },
];

export const ABOUT = {
  bio: "I'm Aniket Awasthi, a full-stack engineer in Delhi NCR. Over the last ~1.5 years I've built, shipped, and operated the complete internal platform of a mid-sized design & build company — procurement, expenses, approvals, task management — as effectively a one-person product team. The systems carry ₹3+ crore of purchase orders raised, serve 76 employees onboarded across 13 departments and 85+ sites, and run approvals where Indian founders actually live: WhatsApp. Now I build the same class of systems, plus high-conversion websites and e-commerce, for other growing companies.",
  workHistory: "AI & Automation Engineer, Hagerstone International (P) Ltd., Apr 2025–present · B.Tech CSE, Bennett University, 2025 · Co-founder, YUMMMO (incubated, Bennovate 3.0).",
};

export const FINAL_CTA = {
  headline: "Your operations are already running — just on WhatsApp and Excel.",
  subheadline: "Let's turn them into software.",
};

export const COPY_BANK = {
  sectionHeaders: {
    casestudies: "Three systems. One engineer. Real money.",
    services: "Two ways we can work",
    process: "How a project runs",
  },
  buttons: {
    primary: "Start a project",
    whatsapp: "WhatsApp me",
    caseStudy: "Read the case study",
    bookCall: "Book a call",
  },
};

// PART B — DERIVED DATA for the Aurora rebuild

export const SOCIALS = {
  github: IDENTITY.github,
  linkedin: IDENTITY.linkedin,
  email: IDENTITY.email,
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const HERO_ROLES = [
  "Full-Stack Engineer",
  "Systems Builder",
  "AI & Automation",
  "Product Engineer",
];

/** Headline stats for the About bento / stat band. */
export const QUICK_STATS = [
  { value: 3, suffix: "cr+", prefix: "\u20B9", label: "Procurement moved" },
  { value: 85, suffix: "+", label: "Project sites" },
  { value: 70, suffix: "+", label: "Daily users" },
  { value: 2000, suffix: "+", label: "AI-verified expenses" },
];

export type SkillGroup = {
  group: string;
  items: { name: string; level: number }[];
};

export const SKILLS: SkillGroup[] = [
  {
    group: "Frontend",
    items: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 94 },
      { name: "Framer Motion", level: 85 },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", level: 90 },
      { name: "Express", level: 88 },
      { name: "PostgreSQL", level: 88 },
      { name: "Prisma", level: 82 },
      { name: "REST APIs", level: 90 },
    ],
  },
  {
    group: "AI & Automation",
    items: [
      { name: "LLMs", level: 88 },
      { name: "n8n", level: 90 },
      { name: "WhatsApp API", level: 85 },
      { name: "RAG / Prompting", level: 80 },
    ],
  },
  {
    group: "Infra & Tools",
    items: [
      { name: "Vercel", level: 88 },
      { name: "Docker", level: 76 },
      { name: "Supabase", level: 80 },
      { name: "Git", level: 92 },
    ],
  },
];

/** Tech marquee — `icon` maps to a react-icons/si key in the component. */
export const TECH_STACK = [
  "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express",
  "PostgreSQL", "Prisma", "Tailwind CSS", "Framer Motion", "LLMs", "n8n",
  "Docker", "Vercel", "Supabase", "Redis", "Git", "Python",
];

export type ProjectCategory = "Systems" | "Web" | "AI";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  blurb: string;
  tags: string[];
  metric?: string;
  link?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "SYS-01",
    title: "Procurement Operating System",
    category: "Systems",
    blurb:
      "Moved a mid-sized design & build firm's procurement from WhatsApp chaos to a founder-controlled, AI-assisted system \u2014 built and shipped solo.",
    tags: ["Next.js", "PostgreSQL", "LLM", "WhatsApp API"],
    metric: "\u20B93+ crore raised",
  },
  {
    id: "SYS-02",
    title: "Expense & Cash-Advance Automation",
    category: "Systems",
    blurb:
      "AI-verified expense and cash-advance platform across 85+ project sites \u2014 12 approval stages across 3 routes, with a founder gate on WhatsApp.",
    tags: ["Next.js", "Node.js", "LLM", "PostgreSQL"],
    metric: "2,200+ expenses verified",
  },
  {
    id: "SYS-03",
    title: "Unified Operations Platform",
    category: "Systems",
    blurb:
      "Consolidated procurement, finance and HR from three apps into one company brain \u2014 ~245 tables across 8 schemas, WhatsApp-to-task AI, and a plain-language founder cockpit.",
    tags: ["Next.js", "PostgreSQL", "LLM", "Automation"],
    metric: "3 systems \u2192 1",
  },
  {
    id: "WEB-01",
    title: "Corporate Website Rebuild",
    category: "Web",
    blurb:
      "WordPress \u2192 React migration, server-rendered. 102 inbound leads captured through the site since November 2025.",
    tags: ["React", "Tailwind", "SEO"],
    metric: "102 leads captured",
  },
  {
    id: "WEB-02",
    title: "3TATTAVA E-commerce",
    category: "Web",
    blurb:
      "Full e-commerce for a Performance Ayurveda brand: product pages, checkout, knowledge center and lab verification.",
    tags: ["Next.js", "E-commerce", "CMS"],
    link: "https://www.3tattava.com",
  },
  {
    id: "AI-01",
    title: "Auditable AI Pipelines",
    category: "AI",
    blurb:
      "Every LLM output confidence-scored and human-verified before it touches a financial record. Confidence thresholds and amount/date tolerances are deployment variables, not hardcoded. Two eval harnesses run in production across two LLM providers \u2014 10,000+ verification events logged.",
    tags: ["LLM", "Evals", "Node.js"],
    metric: "2 eval harnesses in production",
  },
  {
    id: "AI-02",
    title: "Automation Suite",
    category: "AI",
    blurb:
      "n8n in queue mode \u2014 dedicated worker, Redis, Postgres \u2014 running daily reports, lead pipelines, resume screening and WhatsApp summaries. 76,000+ workflow executions.",
    tags: ["n8n", "WhatsApp API", "Webhooks"],
    metric: "76,000+ executions",
  },
];

export const PROJECT_FILTERS: ("All" | ProjectCategory)[] = ["All", "Systems", "Web", "AI"];

export type JourneyEntry = {
  year: string;
  title: string;
  body: string;
};

export const JOURNEY: JourneyEntry[] = [
  {
    year: "2021",
    title: "First lines of code",
    body: "Started with the web fundamentals \u2014 HTML, CSS, JavaScript \u2014 and building small projects for the joy of shipping.",
  },
  {
    year: "2023",
    title: "Full-stack foundations",
    body: "Went deep on React, Node and databases; started building real end-to-end applications and automations.",
  },
  {
    year: "2024",
    title: "Co-founded YUMMMO",
    body: "Co-founded a startup incubated through Bennett University's Bennovate 3.0 program \u2014 first taste of building a real product for real users.",
  },
  {
    year: "2025",
    title: "B.Tech CSE + first engineering role",
    body: "Graduated B.Tech Computer Science from Bennett University and joined Hagerstone International as AI & Automation Intern \u2014 converted to AI & Automation Engineer in January 2026.",
  },
  {
    year: "2026",
    title: "Shipped \u20B93cr+ production systems",
    body: "Built and operated a company's full internal platform solo \u2014 procurement, expenses, approvals \u2014 moving \u20B93+ crore across 85+ sites.",
  },
  {
    year: "Now",
    title: "Systems for growing companies",
    body: "Building the same class of business systems, plus high-conversion websites and e-commerce, for other growing companies.",
  },
];

export type Highlight = {
  title: string;
  org: string;
  year: string;
  note: string;
};

export const HIGHLIGHTS: Highlight[] = [
  {
    title: "\u20B93+ crore procurement system",
    org: "A Delhi-NCR design & build firm",
    year: "2026",
    note: "Designed, built and operated a full procurement OS solo \u2014 live in production, founder-controlled.",
  },
  {
    title: "AI expense automation, 85+ sites",
    org: "A Delhi-NCR design & build firm",
    year: "2026",
    note: "AI-verified expense & cash-advance platform enforcing advance-before-expense across every project site.",
  },
  {
    title: "YUMMMO \u2014 Co-founder",
    org: "Bennovate 3.0 (incubated)",
    year: "2024",
    note: "Startup incubated through Bennett University's flagship Bennovate 3.0 program.",
  },
  {
    title: "B.Tech, Computer Science",
    org: "Bennett University",
    year: "2025",
    note: "Graduated with a focus on software engineering and applied AI.",
  },
];
