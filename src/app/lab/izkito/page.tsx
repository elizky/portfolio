import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { IzkitoCase } from '@/components/lab/IzkitoCase';
import { JsonLd } from '@/components/JsonLd';
import { IZKITO_IMAGES, izkitoSrc } from '@/lib/izkito';
import {
  absoluteUrl,
  breadcrumbJsonLd,
  creativeWorkJsonLd,
  pageJsonLd,
  pageMetadata,
  SCHEMA_SOFTWARE,
} from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({
    title: t('izkitoTitle'),
    description: t('izkitoDescription'),
    path: '/lab/izkito',
    locale,
  });
}

export default async function IzkitoPage() {
  const locale = await getLocale();
  const tMeta = await getTranslations({ locale, namespace: 'meta' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const cover = izkitoSrc(IZKITO_IMAGES.cover, locale);

  return (
    <>
      <link
        rel="preload"
        as="image"
        href={cover}
        type="image/webp"
        fetchPriority="high"
      />
      <JsonLd
        data={pageJsonLd([
          creativeWorkJsonLd({
            type: SCHEMA_SOFTWARE,
            name: tMeta('izkitoTitle'),
            description: tMeta('izkitoDescription'),
            path: '/lab/izkito',
            image: absoluteUrl(cover),
            extra: {
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'ESP-IDF',
            },
          }),
          breadcrumbJsonLd([
            { name: tNav('home'), path: '/' },
            { name: tMeta('labTitle'), path: '/lab' },
            { name: tMeta('izkitoTitle'), path: '/lab/izkito' },
          ]),
        ])}
      />
      <IzkitoCase />
    </>
  );
}
