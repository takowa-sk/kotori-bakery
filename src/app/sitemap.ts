import { MetadataRoute } from 'next';
import { NEWS_ARTICLES } from '@/lib/news';

// Fixed timestamp representing the most recent structural / content update
// to the site. Update this manually when making significant changes.
const SITE_LAST_UPDATED = new Date('2026-05-14T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://kotori-bakery.vercel.app';

  const staticRoutes = [
    '',
    '/menu',
    '/story',
    '/news',
    '/access',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: SITE_LAST_UPDATED,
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
