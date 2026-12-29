import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { Drawings, DrawingsFallback } from '@/components/lab/Drawings';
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

async function DrawingsBody({ useFixture }: { useFixture: boolean }) {
  const drawings = useFixture
    ? sortDrawings((await import('@/lib/drawings.fixture')).FIXTURE_DRAWINGS)
    : sortDrawings(DRAWINGS);
  validateDrawingList(drawings);
  return <Drawings drawings={drawings} />;
}

export default async function DrawingsPage({
  searchParams,
}: {
  searchParams: Promise<{ fixture?: string }>;
}) {
  const { fixture } = await searchParams;
  const useFixture = shouldLoadFixture(fixture);
  return (
    <Suspense fallback={<DrawingsFallback empty={!useFixture} />}>
      <DrawingsBody useFixture={useFixture} />
    </Suspense>
  );
}
