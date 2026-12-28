import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { LabExplorer } from '@/components/lab/LabExplorer';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({
    title: t('labTitle'),
    description: t('labDescription'),
    path: '/lab',
    locale,
  });
}

export default function LabPage() {
  return <LabExplorer />;
}
