import { getNewsItems, type NewsItem } from '@/lib/news';
import { absoluteUrl, clampDescription, jsonLdString, ORG_ID, parseDate, DEFAULT_OG_IMAGE } from '@/lib/seo';
import { notFound } from 'next/navigation';
import NewsDetailClient from './NewsDetailClient';

export const revalidate = 300;

export async function generateStaticParams() {
  const items = await getNewsItems().catch(() => [] as NewsItem[]);
  return items.map((item) => ({ id: item.id }));
}

export default async function NewsDetailPage({ params }: { params: { id: string } }) {
  const items = await getNewsItems().catch(() => [] as NewsItem[]);
  const item = items.find((n) => n.id === params.id) ?? null;
  // Only 404 when the CMS answered and the id really doesn't exist (don't cache a 404 on a CMS outage).
  if (items.length > 0 && !item) notFound();

  const published = parseDate(item?.date) ?? parseDate(item?.createdAt);
  const articleSchema = item
    ? {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        '@id': `${absoluteUrl(`/news/${item.id}`)}#article`,
        mainEntityOfPage: absoluteUrl(`/news/${item.id}`),
        headline: item.title.slice(0, 110),
        description: clampDescription(item.description),
        articleBody: item.description || undefined,
        articleSection: item.category || undefined,
        image: [item.image || absoluteUrl(DEFAULT_OG_IMAGE)],
        ...(published ? { datePublished: published.toISOString(), dateModified: published.toISOString() } : {}),
        author: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-CA',
      }
    : null;

  // Related links so every article is reachable from other articles (no orphan pages).
  const related = items.filter((n) => n.id !== params.id).slice(0, 4);

  return (
    <>
      {articleSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(articleSchema) }} />
      )}
      <NewsDetailClient newsId={params.id} initialItem={item} />
      {related.length > 0 && (
        <nav aria-label="More news" className="bg-white pb-16">
          <div className="container-custom">
            <h2 className="text-xl sm:text-2xl font-bold text-secondary-900 mb-4">More from WISE Institute</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {related.map((n) => (
                <li key={n.id}>
                  <a
                    href={`/news/${n.id}`}
                    className="block rounded-lg border border-secondary-200 px-4 py-3 text-secondary-800 hover:border-primary-600 hover:text-primary-600 transition-colors"
                  >
                    <span className="block text-xs text-secondary-500 mb-1">{n.date}</span>
                    <span className="font-semibold">{n.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </>
  );
}
