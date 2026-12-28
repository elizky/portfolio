import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { DesignSystem } from '@/components/lab/DesignSystem';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({
    title: t('designSystemTitle'),
    description: t('designSystemDescription'),
    path: '/lab/design-system',
    locale,
  });
}

export default function DesignSystemPage() {
  return <DesignSystem />;
}
