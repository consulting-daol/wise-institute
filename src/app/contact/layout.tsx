import type { Metadata } from 'next';
import ReCaptchaProvider from '@/components/ReCaptchaProvider';
import { breadcrumbJsonLd, jsonLdString } from '@/lib/seo';

const title = 'Contact Us';
const description =
  'Contact WISE Institute about implant residency programs, registration and live surgery training for general dentists in Vancouver, BC.';

export const metadata: Metadata = {
  title,
  description,
  keywords: ["contact WISE Institute", "dental education inquiry", "implant course contact", "WISE Institute email"],
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact WISE Institute',
    description,
    url: '/contact',
    images: ['/gallery/wise.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact WISE Institute',
    description,
    images: ['/gallery/wise.webp'],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What experience level is required for your programs?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Our programs are designed for general dentists with varying levels of implant experience. We welcome beginners who have placed 0-5 implants, intermediate practitioners (5-50 implants), and advanced clinicians (50+ implants) looking to refine their skills.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need to bring my own patients for WISE STRAUMANN / NEODENT?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Yes, for WISE STRAUMANN / NEODENT, participants are encouraged to bring their own patients. This allows you to work on cases that are relevant to your practice while receiving direct mentorship from our experienced directors.',
        },
      },
      {
        '@type': 'Question',
        name: 'What materials are included in the program fees?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'The Implant Residency program includes comprehensive printed course notes, all hands-on training materials, and access to our online resources. All surgical instruments and materials for hands-on practice are provided.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I register for upcoming programs?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            "You can register your interest using the form on our Schedule page, or contact us directly via email or phone. We'll provide you with detailed program information and registration instructions.",
        },
      },
      {
        '@type': 'Question',
        name: 'What is the cancellation policy?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            "We understand that schedules can change. Please contact us as soon as possible if you need to cancel or reschedule. We'll work with you to find the best solution, including transferring to a future program.",
        },
      },
    ],
  };

  const breadcrumb = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumb) }}
      />
      <ReCaptchaProvider>{children}</ReCaptchaProvider>
    </>
  );
}
