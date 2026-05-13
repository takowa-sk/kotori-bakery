import { MetadataRoute } from 'next';
import { NEWS_ARTICLES } from '@/lib/news';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://kotori-bakery.example.com';
  const lastModified = new Date();

  const staticRoutes = [
    '',
    '/menu',
    '/story',
    '/news',
    '/access',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const newsRoutes = NEWS_ARTICLES.map((article) => ({
    url: `${baseUrl}/news/${article.slug}`,
    lastModified: new Date(article.date.replace(/\./g, '-')),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...newsRoutes];
}
