import type { Metadata } from 'next';
import { getNewsItems, type NewsItem } from '@/lib/news';
import { breadcrumbJsonLd, clampDescription, jsonLdString, SITE_NAME, DEFAULT_OG_IMAGE } from '@/lib/seo';

/** Keep <title> ≤ 60 chars: add the brand suffix only when it fits. */
function articleTitle(title: string): string {
  const branded = `${title} | ${SITE_NAME}`;
  if (branded.length <= 60) return branded;
  if (title.length <= 60) return title;
  const cut = title.slice(0, 59);
  return `${cut.slice(0, cut.lastIndexOf(' ') > 30 ? cut.lastIndexOf(' ') : 59)}…`;
}

async function findNews(id: string): Promise<NewsItem | undefined> {
  const items = await getNewsItems().catch(() => [] as NewsItem[]);
  return items.find((item) => item.id === id);
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const path = `/news/${params.id}`;
  const item = await findNews(params.id);

  if (!item) {
    return {
      title: 'News Article',
      description: 'Read the latest news from WISE Institute.',
      alternates: { canonical: path },
    };
  }

  const description = clampDescription(
    item.description || `${item.title} — news from ${SITE_NAME}, hands-on implant dentistry education in Vancouver, BC.`
  );
  const image = item.image || DEFAULT_OG_IMAGE;

  return {
    title: { absolute: articleTitle(item.title) },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      title: item.title,
      description,
      url: path,
      images: [image],
      ...(item.date ? { publishedTime: item.date } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: item.title,
      description,
      images: [image],
    },
  };
}

export default async function NewsDetailLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { id: string };
}) {
  const item = await findNews(params.id);
  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'News', path: '/news' },
    { name: item?.title || 'News Article', path: `/news/${params.id}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }} />
      {children}
    </>
  );
}
