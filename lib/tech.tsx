import type { ComponentType } from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiTailwindcss,
  SiFramer,
  SiN8N,
  SiWhatsapp,
  SiVercel,
  SiDocker,
  SiSupabase,
  SiGit,
  SiRedis,
  SiPython,
  SiMongodb,
  SiGraphql,
} from 'react-icons/si';
import {
  Sparkles,
  Brain,
  Network,
  Braces,
  Search,
  LayoutDashboard,
  Webhook,
  Blocks,
  Workflow,
  ShoppingCart,
  Cpu,
} from 'lucide-react';

export type TechIcon = {
  Icon: ComponentType<{ size?: number; className?: string }>;
  /** Official-ish brand colour, tuned for legibility on a near-black surface. */
  color: string;
};

/**
 * Single source of truth for tech-stack logos across the site.
 * Keys are lowercased; `getTech` normalises names + aliases.
 */
const MAP: Record<string, TechIcon> = {
  react: { Icon: SiReact, color: '#61DAFB' },
  'next.js': { Icon: SiNextdotjs, color: '#EDEDED' },
  nextjs: { Icon: SiNextdotjs, color: '#EDEDED' },
  typescript: { Icon: SiTypescript, color: '#3178C6' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  'node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  nodejs: { Icon: SiNodedotjs, color: '#5FA04E' },
  express: { Icon: SiExpress, color: '#CBCBCB' },
  postgresql: { Icon: SiPostgresql, color: '#5A9FD4' },
  prisma: { Icon: SiPrisma, color: '#7C86F0' },
  'tailwind css': { Icon: SiTailwindcss, color: '#38BDF8' },
  tailwind: { Icon: SiTailwindcss, color: '#38BDF8' },
  'framer motion': { Icon: SiFramer, color: '#0FA0CE' },
  framer: { Icon: SiFramer, color: '#0FA0CE' },
  n8n: { Icon: SiN8N, color: '#EA4B71' },
  'whatsapp api': { Icon: SiWhatsapp, color: '#25D366' },
  whatsapp: { Icon: SiWhatsapp, color: '#25D366' },
  vercel: { Icon: SiVercel, color: '#EDEDED' },
  docker: { Icon: SiDocker, color: '#2496ED' },
  supabase: { Icon: SiSupabase, color: '#3FCF8E' },
  git: { Icon: SiGit, color: '#F05032' },
  redis: { Icon: SiRedis, color: '#FF4438' },
  python: { Icon: SiPython, color: '#F7C948' },
  mongodb: { Icon: SiMongodb, color: '#47A248' },
  graphql: { Icon: SiGraphql, color: '#E10098' },

  // Non-branded skills — fitting glyphs in warm/utility tones.
  'openai / llms': { Icon: Sparkles, color: '#10A37F' },
  'openai api': { Icon: Sparkles, color: '#10A37F' },
  openai: { Icon: Sparkles, color: '#10A37F' },
  llm: { Icon: Sparkles, color: '#10A37F' },
  'rag / prompting': { Icon: Brain, color: '#C084FC' },
  'system design': { Icon: Network, color: '#F0B429' },
  'rest apis': { Icon: Braces, color: '#F0B429' },
  seo: { Icon: Search, color: '#34D399' },
  cms: { Icon: LayoutDashboard, color: '#60A5FA' },
  webhooks: { Icon: Webhook, color: '#F0B429' },
  integrations: { Icon: Blocks, color: '#F472B6' },
  integration: { Icon: Blocks, color: '#F472B6' },
  automation: { Icon: Workflow, color: '#F0B429' },
  'e-commerce': { Icon: ShoppingCart, color: '#F0B429' },
};

const FALLBACK: TechIcon = { Icon: Cpu, color: 'var(--accent)' };

export function getTech(name: string): TechIcon {
  return MAP[name.trim().toLowerCase()] ?? FALLBACK;
}
