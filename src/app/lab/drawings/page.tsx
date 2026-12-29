import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { Drawings } from '@/components/lab/Drawings';
import {
  DRAWINGS,
  shouldLoadFixture,
  sortDrawings,
  validateDrawingList,
} from '@/lib/drawings';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({
    title: t('drawingsTitle'),
    description: t('drawingsDescription'),
    path: '/lab/drawings',
    locale,
  });
}

export default async function DrawingsPage({
  searchParams,
}: {
  searchParams: Promise<{ fixture?: string }>;
}) {
  const { fixture } = await searchParams;
  const drawings = shouldLoadFixture(fixture)
    ? sortDrawings((await import('@/lib/drawings.fixture')).FIXTURE_DRAWINGS)
    : sortDrawings(DRAWINGS);
  validateDrawingList(drawings);
  return <Drawings drawings={drawings} />;
}
