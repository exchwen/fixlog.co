import { MetadataRoute } from 'next';
import { blogArticles } from './blog/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPages: MetadataRoute.Sitemap = [
    {
      url: 'https://fixlog.co/asansor-bakim-programi',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://fixlog.co',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: 'https://fixlog.co/blog',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  return [
    ...publicPages,
    ...blogArticles.map(({ slug, publishedAt }) => ({
      url: `https://fixlog.co/blog/${slug}`,
      lastModified: new Date(publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
