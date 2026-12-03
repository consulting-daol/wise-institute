import type { Metadata } from 'next';
import { breadcrumbJsonLd, jsonLdString } from '@/lib/seo';

const title = 'Gallery';
const description =
  'Photos and videos from WISE Institute implant programs, live surgery sessions, hands-on training and community moments.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/gallery' },
  openGraph: {
    title: 'WISE Institute Gallery',
    description,
    url: '/gallery',
    images: ['/gallery/wise2.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WISE Institute Gallery',
    description,
    images: ['/gallery/wise2.webp'],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }}
      />
      {children}
    </>
  );
}
