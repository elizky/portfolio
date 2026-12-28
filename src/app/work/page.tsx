import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { SelectedWork } from '@/components/home/SelectedWork';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({
    title: t('workIndexTitle'),
    description: t('workIndexDescription'),
    path: '/work',
    locale,
  });
}

export default function WorkPage() {
  return <SelectedWork variant="index" heading="h1" />;
}
