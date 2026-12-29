import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { SelectedWork } from '@/components/home/SelectedWork';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, pageJsonLd, pageMetadata } from '@/lib/seo';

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

export default async function WorkPage() {
  const locale = await getLocale();
  const tMeta = await getTranslations({ locale, namespace: 'meta' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  return (
    <>
      <JsonLd
        data={pageJsonLd([
          breadcrumbJsonLd([
            { name: tNav('home'), path: '/' },
            { name: tMeta('workIndexTitle'), path: '/work' },
          ]),
        ])}
      />
      <SelectedWork variant="index" heading="h1" />
    </>
  );
}
