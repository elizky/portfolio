import type { MetadataRoute } from 'next';
import { SITE_ORIGIN } from '@/lib/site';
import { WORK } from '@/lib/work';

export default function sitemap(): MetadataRoute.Sitemap {
  const workUrls = WORK.map((project) => ({
    url: `${SITE_ORIGIN}/work/${project.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: SITE_ORIGIN,
      changeFrequency: 'yearly' as const,
      priority: 1,
    },
    {
      url: `${SITE_ORIGIN}/work`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    ...workUrls,
    {
      url: `${SITE_ORIGIN}/lab`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${SITE_ORIGIN}/lab/design-system`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${SITE_ORIGIN}/lab/izkito`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${SITE_ORIGIN}/lab/drawings`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ];
}
