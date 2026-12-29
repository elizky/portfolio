import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { DesignSystem } from '@/components/lab/DesignSystem';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageJsonLd, pageMetadata } from '@/lib/seo';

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

export default async function DesignSystemPage() {
  const locale = await getLocale();
  const tMeta = await getTranslations({ locale, namespace: 'meta' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  return (
    <>
      <JsonLd
        data={pageJsonLd([
          breadcrumbJsonLd([
            { name: tNav('home'), path: '/' },
            { name: tMeta('labTitle'), path: '/lab' },
            { name: tMeta('designSystemTitle'), path: '/lab/design-system' },
          ]),
        ])}
      />
      <DesignSystem />
    </>
  );
}
