import type { Metadata } from 'next';
import ReCaptchaProvider from '@/components/ReCaptchaProvider';
import { breadcrumbJsonLd, jsonLdString } from '@/lib/seo';
import StructuredData from '@/components/StructuredData';

const title = 'Schedule & Registration';
const description =
  'Upcoming WISE Institute implant course dates in Vancouver, BC, with fees and registration. Spring 2027 residency begins April 17, 2027. Limited seats.';

export const metadata: Metadata = {
  title,
  description,
  keywords: ["implant dentistry schedule", "dental program dates", "register for implant course", "WISE Institute registration", "dental CE course schedule"],
  alternates: { canonical: '/schedule' },
  openGraph: {
    title: 'WISE Institute Schedule & Registration',
    description,
    url: '/schedule',
    images: ['/gallery/wise.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WISE Institute Schedule & Registration',
    description,
    images: ['/gallery/wise.webp'],
  },
};

export default function ScheduleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Schedule', path: '/schedule' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }}
      />
      <StructuredData includePrograms />
      <ReCaptchaProvider>{children}</ReCaptchaProvider>
    </>
  );
}
