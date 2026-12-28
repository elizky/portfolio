import { MetadataRoute } from 'next';
import { sideProjects } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();
  const origin = 'https://www.izky.dev';

  const projectUrls = sideProjects.map((project) => ({
    url: `${origin}/projects/${project.slug}`,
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
      url: `${origin}/projects`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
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
    ...projectUrls,
  ];
}
