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
}: {
  title: string;
  description: string;
  path: string;
  locale: string;
}): Metadata {
  const url = absoluteUrl(path);
  const ogLocale = locale === 'es' ? 'es_AR' : 'en_US';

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
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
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
