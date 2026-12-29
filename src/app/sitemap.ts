import type { MetadataRoute } from 'next';
import { SITE_ORIGIN } from '@/lib/site';
import { WORK } from '@/lib/work';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const workUrls = WORK.map((project) => ({
    url: `${SITE_ORIGIN}/work/${project.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: SITE_ORIGIN,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 1,
    },
    {
      url: `${SITE_ORIGIN}/work`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    ...workUrls,
    {
      url: `${SITE_ORIGIN}/lab`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${SITE_ORIGIN}/lab/design-system`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${SITE_ORIGIN}/lab/izkito`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${SITE_ORIGIN}/lab/drawings`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ];
}
