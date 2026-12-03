import type { Metadata } from 'next';
import { breadcrumbJsonLd, jsonLdString } from '@/lib/seo';
import StructuredData from '@/components/StructuredData';

const title = 'Implant Residency Programs';
const description =
  '8-day implant residency for general dentists: 6 workshop days + 2 live surgery days, 56 CE credits, mentored by Dr. Chris Lee and Dr. Stephen Yoon.';

export const metadata: Metadata = {
  title,
  description,
  keywords: ["implant residency program", "dental CE credits", "live surgery training", "implant dentistry course", "hands-on dental training", "8-day implant program"],
  alternates: { canonical: '/programs' },
  openGraph: {
    title: 'WISE Institute Programs - Implant Residency Training',
    description,
    url: '/programs',
    images: ['/gallery/WISE.005.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WISE Institute Programs - Implant Residency Training',
    description,
    images: ['/gallery/WISE.005.webp'],
  },
};

export default function ProgramsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Programs', path: '/programs' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }}
      />
      <StructuredData includePrograms />
      {children}
    </>
  );
}
