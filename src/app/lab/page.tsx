import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { LabExplorer } from '@/components/lab/LabExplorer';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageJsonLd, pageMetadata } from '@/lib/seo';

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

export default async function LabPage() {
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
          ]),
        ])}
      />
      <LabExplorer />
    </>
  );
}
