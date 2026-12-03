import type { MetadataRoute } from 'next';
import { getNewsItems } from '@/lib/news';
import { absoluteUrl, parseDate } from '@/lib/seo';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  // lastmod must never be in the future.
  const notFuture = (d: Date | undefined) => (d && d.getTime() <= now.getTime() ? d : now);

  let newsRoutes: MetadataRoute.Sitemap = [];
  let latestNews: Date | undefined;
  try {
    const newsItems = await getNewsItems();
    newsRoutes = newsItems.map((item) => {
      const lastModified = notFuture(parseDate(item.date) ?? parseDate(item.createdAt));
      if (!latestNews || lastModified > latestNews) latestNews = lastModified;
      return {
        url: absoluteUrl(`/news/${item.id}`),
        lastModified,
        changeFrequency: 'yearly' as const,
        priority: 0.6,
      };
    });
  } catch (error) {
    console.error('Error fetching news items for sitemap:', error);
  }

  // Only canonical, indexable URLs (each page's <link rel="canonical"> matches its entry here).
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: absoluteUrl('/programs'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: absoluteUrl('/schedule'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/about'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/directors'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/contact'), lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: absoluteUrl('/gallery'), lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: absoluteUrl('/news'), lastModified: latestNews ?? now, changeFrequency: 'weekly', priority: 0.7 },
  ];

  return [...staticRoutes, ...newsRoutes];
}
