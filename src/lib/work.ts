export const WORK_SLUGS = [
  'kinecta',
  'calculizky',
  'bitacorizky',
  'dividizky',
  'fondo-agencia',
  'fulbito',
] as const;

export type WorkSlug = (typeof WORK_SLUGS)[number];
export type WorkTier = 'featured' | 'secondary' | 'other';

export type WorkProject = {
  slug: WorkSlug;
  i18nKey: string;
  tier: WorkTier;
  stack: string;
  liveUrl?: string;
  liveLabel?: string;
  accent?: string;
};

export const WORK: WorkProject[] = [
  {
    slug: 'kinecta',
    i18nKey: 'kinecta',
    tier: 'featured',
    accent: '#70CBFF',
    stack:
      'Next.js 16 · React 19 · TypeScript · Tailwind CSS · Radix UI · Prisma · PostgreSQL (Neon) · NextAuth',
  },
  {
    slug: 'calculizky',
    i18nKey: 'calculizky',
    tier: 'secondary',
    accent: '#7C3AED',
    stack:
      'Next.js · React · TypeScript · Tailwind CSS · Prisma · PostgreSQL (Neon) · NextAuth',
    liveUrl: 'https://www.calculizky.com',
    liveLabel: 'calculizky.com',
  },
  {
    slug: 'bitacorizky',
    i18nKey: 'bitacorizky',
    tier: 'secondary',
    accent: '#F97316',
    stack:
      'Next.js · TypeScript · Tailwind CSS · Auth.js · Prisma · PostgreSQL (Neon)',
    liveUrl: 'https://www.bitacorizky.com',
    liveLabel: 'bitacorizky.com',
  },
  {
    slug: 'dividizky',
    i18nKey: 'dividizky',
    tier: 'other',
    accent: '#22C55E',
    stack: 'Next.js · TypeScript · next-intl · Vercel',
    liveUrl: 'https://dividizky.izky.dev',
    liveLabel: 'dividizky.izky.dev',
  },
  {
    slug: 'fondo-agencia',
    i18nKey: 'fondoAgencia',
    tier: 'other',
    stack: 'Next.js · React · TypeScript · Tailwind CSS',
  },
  {
    slug: 'fulbito',
    i18nKey: 'fulbito',
    tier: 'other',
    accent: '#3D7A47',
    stack: 'Next.js · React · TypeScript · Tailwind CSS · Supabase',
  },
];

export function getWork(slug: string): WorkProject | undefined {
  return WORK.find((project) => project.slug === slug);
}

export function nextWork(slug: WorkSlug): WorkProject {
  const index = WORK.findIndex((project) => project.slug === slug);
  return WORK[(index + 1) % WORK.length];
}

export const featuredWork = WORK.filter((project) => project.tier === 'featured');
export const secondaryWork = WORK.filter(
  (project) => project.tier === 'secondary',
);
export const otherWork = WORK.filter((project) => project.tier === 'other');
