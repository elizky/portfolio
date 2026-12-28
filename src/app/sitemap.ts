import { MetadataRoute } from 'next';
import { WORK } from '@/lib/work';

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();
  const origin = 'https://www.izky.dev';

  const workUrls = WORK.map((project) => ({
    url: `${origin}/work/${project.slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: origin,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${origin}/about`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${origin}/work`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...workUrls,
    {
      url: `${origin}/lab`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${origin}/lab/design-system`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
