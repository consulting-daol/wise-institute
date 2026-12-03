import type { Metadata } from 'next';

const title = 'News & Updates';
const description =
  'Latest news, program announcements and event highlights from WISE Institute, Vancouver’s hands-on implant dentistry education centre.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/news' },
  openGraph: {
    title: 'WISE Institute News & Updates',
    description,
    url: '/news',
    images: ['/gallery/wise3.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WISE Institute News & Updates',
    description,
    images: ['/gallery/wise3.webp'],
  },
};

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
