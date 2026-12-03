import type { Metadata } from 'next';
import { absoluteUrl, breadcrumbJsonLd, jsonLdString, ORG_ID } from '@/lib/seo';

const title = 'Our Directors';
const description =
  'Meet Dr. Chris Lee and Dr. Stephen Yoon, UBC-trained general dentists and HiOssen AIC faculty who lead implant education at WISE Institute.';

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Dr. Chris Lee", "Dr. Stephen Yoon", "implant dentistry experts", "dental education directors", "WISE Institute directors"],
  alternates: { canonical: '/directors' },
  openGraph: {
    title: 'WISE Institute Directors - Dr. Chris Lee & Dr. Stephen Yoon',
    description,
    url: '/directors',
    images: ['/directors/chris_lee.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WISE Institute Directors - Dr. Chris Lee & Dr. Stephen Yoon',
    description,
    images: ['/directors/chris_lee.png'],
  },
};

export default function DirectorsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Directors', path: '/directors' },
  ]);

  const people = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${absoluteUrl('/directors')}#chris-lee`,
        name: 'Dr. Chris Lee',
        honorificPrefix: 'Dr.',
        honorificSuffix: 'DMD, B.Sc. (Pharm)',
        jobTitle: 'Director',
        image: absoluteUrl('/directors/chris_lee.png'),
        url: absoluteUrl('/directors'),
        worksFor: { '@id': ORG_ID },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of British Columbia' },
        knowsAbout: ['Dental implants', 'Oral surgery', 'Implant dentistry education'],
        description:
          'General dentist in Greater Vancouver focusing on dental surgery and implants. UBC Dentistry 2015 graduate with a UBC Pharmacy background, past clinical instructor at the UBC Faculty of Dentistry, ICOI Fellow, HiOssen AIC Education faculty and Key Opinion Leader for HiOssen and Straumann.',
      },
      {
        '@type': 'Person',
        '@id': `${absoluteUrl('/directors')}#stephen-yoon`,
        name: 'Dr. Stephen Yoon',
        honorificPrefix: 'Dr.',
        honorificSuffix: 'DMD, B.Sc.',
        jobTitle: 'Director',
        image: absoluteUrl('/directors/stephen_yoon.png'),
        url: absoluteUrl('/directors'),
        worksFor: { '@id': ORG_ID },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of British Columbia' },
        knowsAbout: ['Dental implants', 'Oral surgery', 'Live surgery education'],
        description:
          'General dentist in New Westminster and Coquitlam focusing on dental surgery and implants. UBC Dentistry graduate with over 4,500 implants placed, HiOssen AIC Education faculty and Key Opinion Leader for HiOssen and Straumann/Neodent.',
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(people) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }}
      />
      {children}
    </>
  );
}
