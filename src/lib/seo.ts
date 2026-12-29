import type { Metadata } from 'next';
import { SITE_ORIGIN } from '@/lib/site';

export function absoluteUrl(path: string): string {
  if (path === '/' || path === '') return SITE_ORIGIN;
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  locale,
  image,
}: {
  title: string;
  description: string;
  path: string;
  locale: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const url = absoluteUrl(path);
  const ogLocale = locale === 'es' ? 'es_AR' : 'en_US';
  const ogImage = image ?? {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: 'Nicolás González — Izky',
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Izky',
      locale: ogLocale,
      type: 'website',
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export const jsonLdGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Nicolás González',
      alternateName: 'Izky',
      jobTitle: 'Frontend engineer',
      url: SITE_ORIGIN,
      sameAs: ['https://github.com/elizky'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Córdoba',
        addressCountry: 'Argentina',
      },
    },
    {
      '@type': 'WebSite',
      name: 'Izky',
      url: SITE_ORIGIN,
    },
  ],
} as const;
