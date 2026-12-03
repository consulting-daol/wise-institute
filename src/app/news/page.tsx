import { getNewsItems, type NewsItem } from '@/lib/news';
import { absoluteUrl, breadcrumbJsonLd, jsonLdString, ORG_ID } from '@/lib/seo';
import NewsClient from './NewsClient';

export const revalidate = 300;

export default async function NewsPage() {
  const items: NewsItem[] = await getNewsItems().catch(() => []);

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'WISE Institute News & Updates',
    url: absoluteUrl('/news'),
    publisher: { '@id': ORG_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: absoluteUrl(`/news/${item.id}`),
        name: item.title,
      })),
    },
  };

  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'News', path: '/news' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }} />
      {items.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(itemList) }} />
      )}
      <NewsClient initialItems={items} />
    </>
  );
}
