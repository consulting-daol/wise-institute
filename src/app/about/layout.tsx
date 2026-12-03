import type { Metadata } from 'next';
import { breadcrumbJsonLd, jsonLdString } from '@/lib/seo';

const title = 'About Us';
const description =
  'WISE Institute trains general dentists in implant surgery through hands-on workshops, live surgery and mentorship in Vancouver, BC. Learn about our mission.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About WISE Institute',
    description,
    url: '/about',
    images: ['/gallery/about1.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About WISE Institute',
    description,
    images: ['/gallery/about1.webp'],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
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
