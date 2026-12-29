import type { Metadata } from 'next';
import { SITE_ORIGIN, SOCIAL_LINKS } from '@/lib/site';

export const PERSON_ID = `${SITE_ORIGIN}/#nicolas-gonzalez`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const PERSON_IMAGE = `${SITE_ORIGIN}/avatar.png`;

export function absoluteUrl(path: string): string {
  if (path === '/' || path === '') return SITE_ORIGIN;
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

export function ogImageUrl(path: string, locale: string): string {
  const base = path === '/' || path === '' ? '' : path;
  return `${base}/opengraph-image/${locale}`;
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
    url: ogImageUrl(path, locale),
    width: 1200,
    height: 630,
    alt: title,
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
      '@id': PERSON_ID,
      name: 'Nicolás González',
      alternateName: 'Izky',
      jobTitle: 'Frontend engineer',
      url: SITE_ORIGIN,
      image: PERSON_IMAGE,
      sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Córdoba',
        addressCountry: 'Argentina',
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: 'Izky',
      url: SITE_ORIGIN,
      publisher: { '@id': PERSON_ID },
      inLanguage: ['en', 'es'],
    },
  ],
} as const;

export function breadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    '@type': 'BreadcrumbList' as const,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem' as const,
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const SCHEMA_SOFTWARE = ['CreativeWork', 'SoftwareApplication'] as const;
export const SCHEMA_CREATIVE = 'CreativeWork' as const;

export function creativeWorkJsonLd({
  type,
  name,
  description,
  path,
  image,
  extra,
}: {
  type: string | readonly string[];
  name: string;
  description: string;
  path: string;
  image?: string;
  extra?: Record<string, unknown>;
}) {
  const url = absoluteUrl(path);
  return {
    '@type': type,
    '@id': `${url}#work`,
    name,
    description,
    url,
    inLanguage: ['en', 'es'],
    author: { '@id': PERSON_ID },
    creator: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
    ...(image ? { image } : {}),
    ...extra,
  };
}

export function pageJsonLd(nodes: unknown[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
