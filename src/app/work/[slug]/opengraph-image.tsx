import { notFound } from 'next/navigation';
import en from '../../../../messages/en.json';
import es from '../../../../messages/es.json';
import { getWork } from '@/lib/work';
import type { Locale } from '@/lib/config';
import { localeFromOgId, ogImageMetadata, renderOg } from '@/lib/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

type CaseKey = keyof typeof en.meta.cases;

function workOg(locale: Locale, key: CaseKey) {
  const copy = locale === 'es' ? es : en;
  return {
    name: copy.selectedWork[key].name,
    description: copy.meta.cases[key],
    indexTitle: copy.meta.workIndexTitle,
  };
}

export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getWork(slug);
  if (!project) return [];
  const key = project.i18nKey as CaseKey;
  return ogImageMetadata({
    en: `${workOg('en', key).name} — Izky`,
    es: `${workOg('es', key).name} — Izky`,
  });
}

export default async function OpenGraphImage({
  params,
  id,
}: {
  params: Promise<{ slug: string }>;
  id: Promise<string | number>;
}) {
  const { slug } = await params;
  const project = getWork(slug);
  if (!project) notFound();
  const locale = await localeFromOgId(id);
  const copy = workOg(locale, project.i18nKey as CaseKey);
  return renderOg({
    kicker: copy.indexTitle,
    title: copy.name,
    subtitle: copy.description,
  });
}
