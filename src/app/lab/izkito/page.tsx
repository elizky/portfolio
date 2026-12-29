import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { IzkitoCase } from '@/components/lab/IzkitoCase';
import { IZKITO_IMAGES, izkitoSrc } from '@/lib/izkito';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'meta' });
  const tCase = await getTranslations({ locale, namespace: 'cases.izkito' });
  return pageMetadata({
    title: t('izkitoTitle'),
    description: t('izkitoDescription'),
    path: '/lab/izkito',
    locale,
    image: {
      url: izkitoSrc(IZKITO_IMAGES.cover, locale),
      width: IZKITO_IMAGES.cover.width,
      height: IZKITO_IMAGES.cover.height,
      alt: tCase('coverAlt'),
    },
  });
}

export default function IzkitoPage() {
  return <IzkitoCase />;
}
