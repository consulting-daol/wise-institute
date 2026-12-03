import { getPrograms, type Program } from '@/lib/programs';
import { absoluteUrl, jsonLdString, ORG_ID, SITE_NAME, SITE_URL, WEBSITE_ID, DEFAULT_OG_IMAGE } from '@/lib/seo';

/** US-style dates from CMS, e.g. "April 11, 2026" → ISO 8601 date (YYYY-MM-DD). */
const MONTH_INDEX: Record<string, number> = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

function toIsoDate(value: string | undefined): string | undefined {
  if (!value?.trim()) return undefined;
  const trimmed = value.trim();

  const usMatch = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (usMatch) {
    const month = MONTH_INDEX[usMatch[1].toLowerCase()];
    const day = Number(usMatch[2]);
    const year = Number(usMatch[3]);
    if (month === undefined || !day || !year) return undefined;
    const d = new Date(Date.UTC(year, month, day));
    return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
  }

  const d = new Date(trimmed);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}

function extractFirstNumber(value: string | undefined): number | undefined {
  const match = value?.match(/\d+/);
  return match ? Number(match[0]) : undefined;
}

/** Lowest CAD amount from copy like "$7,500 – $9,500 + Tax" → 7500. */
function extractPrice(price: string | undefined): number | undefined {
  if (!price?.trim()) return undefined;
  if (/\bfree\b/i.test(price)) return 0;
  const nums = (price.match(/\d[\d,]*(?:\.\d+)?/g) || [])
    .map((n) => Number(n.replace(/,/g, '')))
    .filter((n) => Number.isFinite(n) && n > 0);
  return nums.length ? Math.min(...nums) : undefined;
}

function extractHighPrice(price: string | undefined): number | undefined {
  const nums = (price?.match(/\d[\d,]*(?:\.\d+)?/g) || [])
    .map((n) => Number(n.replace(/,/g, '')))
    .filter((n) => Number.isFinite(n) && n > 0);
  return nums.length > 1 ? Math.max(...nums) : undefined;
}

function availabilityFor(status: Program['status']): string {
  switch (status) {
    case 'Waitlist':
    case 'Closed':
    case 'Completed':
      return 'https://schema.org/SoldOut';
    default:
      return 'https://schema.org/InStock';
  }
}

/** Event/Course venue. Parses "Venue, 123 Street, City, BC" style copy from the CMS. */
function buildPlace(location: string) {
  const trimmed = location.trim();
  const parts = trimmed.split(',').map((p) => p.trim()).filter(Boolean);
  const lower = trimmed.toLowerCase();

  let name = parts[0] || SITE_NAME;
  let streetAddress: string | undefined;
  let addressLocality = lower.includes('coquitlam')
    ? 'Coquitlam'
    : lower.includes('burnaby')
      ? 'Burnaby'
      : lower.includes('new westminster')
        ? 'New Westminster'
        : 'Vancouver';
  let addressRegion = 'BC';

  if (parts.length >= 3 && /^[A-Z]{2}$/i.test(parts[parts.length - 1])) {
    addressRegion = parts[parts.length - 1].toUpperCase();
    addressLocality = parts[parts.length - 2];
    const streetParts = parts.slice(0, -2).filter((p) => /\d/.test(p));
    streetAddress = streetParts.join(', ') || undefined;
    name = parts.slice(0, -2).find((p) => !/\d/.test(p)) || name;
  } else if (/\d/.test(trimmed)) {
    streetAddress = trimmed;
  }

  return {
    '@type': 'Place',
    name,
    address: {
      '@type': 'PostalAddress',
      ...(streetAddress ? { streetAddress } : {}),
      addressLocality,
      addressRegion,
      addressCountry: 'CA',
    },
  };
}

const DIRECTORS = [
  { '@type': 'Person', '@id': `${absoluteUrl('/directors')}#chris-lee`, name: 'Dr. Chris Lee', url: absoluteUrl('/directors') },
  { '@type': 'Person', '@id': `${absoluteUrl('/directors')}#stephen-yoon`, name: 'Dr. Stephen Yoon', url: absoluteUrl('/directors') },
];

export default async function StructuredData({ includePrograms = false }: { includePrograms?: boolean }) {
  const programs = includePrograms
    ? (await getPrograms().catch(() => [] as Program[])).filter((p) => p.isVisible !== false)
    : [];
  const today = new Date().toISOString().slice(0, 10);

  const organization = {
    '@type': 'EducationalOrganization',
    '@id': ORG_ID,
    name: SITE_NAME,
    alternateName: ['Western Implant and Surgical Excellence', 'WISE'],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/logo/Transparent-PNG.webp'),
    },
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description:
      'WISE Institute (Western Implant and Surgical Excellence) provides hands-on implant dentistry education for general dentists in Greater Vancouver, BC, including an 8-day implant residency with live surgery and 56 CE credits.',
    email: 'info@wiseinstitute.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Vancouver',
      addressRegion: 'BC',
      addressCountry: 'CA',
    },
    location: {
      '@type': 'Place',
      name: 'Greater Vancouver, British Columbia',
      geo: { '@type': 'GeoCoordinates', latitude: 49.2827, longitude: -123.1207 },
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'British Columbia' },
      { '@type': 'Country', name: 'Canada' },
    ],
    knowsAbout: [
      'Implant dentistry',
      'Dental implant surgery',
      'Guided implant surgery',
      'Sinus lift',
      'Guided bone regeneration',
      'Implant prosthodontics',
      'Continuing dental education',
    ],
    employee: [
      ...DIRECTORS,
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'info@wiseinstitute.com',
      contactType: 'customer service',
      areaServed: 'CA',
      availableLanguage: ['English'],
    },
    sameAs: ['https://www.instagram.com/wise_institute'],
  };

  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: 'en-CA',
    publisher: { '@id': ORG_ID },
  };

  const upcoming = programs
    .map((p) => {
      const startDate = toIsoDate(p.startDate);
      if (!startDate) return null;
      let endDate = toIsoDate(p.endDate) ?? startDate;
      if (endDate < startDate) endDate = startDate;
      return { p, startDate, endDate };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null && x.endDate >= today && x.p.status !== 'Completed');

  const events = upcoming.map(({ p, startDate, endDate }) => {
    const price = extractPrice(p.price);
    return {
      '@type': 'EducationEvent',
      '@id': `${absoluteUrl('/schedule')}#event-${p.id}`,
      name: p.title,
      description: p.description,
      startDate,
      endDate,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      image: [absoluteUrl(DEFAULT_OG_IMAGE)],
      url: absoluteUrl('/schedule'),
      location: buildPlace(p.location || ''),
      organizer: { '@id': ORG_ID },
      performer: { '@id': ORG_ID },
      ...(price !== undefined
        ? {
            offers: {
              '@type': 'Offer',
              url: absoluteUrl('/schedule'),
              price,
              priceCurrency: 'CAD',
              availability: availabilityFor(p.status),
              validFrom: `${new Date().getUTCFullYear() - 1}-01-01`,
            },
          }
        : {}),
    };
  });

  const courses = upcoming
    .filter(({ p }) => p.type === 'Residency')
    .map(({ p, startDate, endDate }) => {
      const credits = extractFirstNumber(p.ceCredits);
      const price = extractPrice(p.price);
      const highPrice = extractHighPrice(p.price);
      return {
        '@type': 'Course',
        '@id': `${absoluteUrl('/programs')}#course-${p.id}`,
        name: p.title,
        description: p.description,
        url: absoluteUrl('/programs'),
        provider: { '@id': ORG_ID },
        inLanguage: 'en',
        educationalLevel: 'Professional',
        audience: { '@type': 'EducationalAudience', educationalRole: 'General dentists' },
        ...(credits
          ? {
              educationalCredentialAwarded: `${credits} CE Credits`,
              numberOfCredits: { '@type': 'StructuredValue', value: credits },
            }
          : {}),
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'Onsite',
          startDate,
          endDate,
          location: buildPlace(p.location || ''),
          ...(p.duration ? { courseWorkload: p.duration } : {}),
          instructor: [
            ...DIRECTORS,
          ],
        },
        ...(price !== undefined
          ? {
              offers: highPrice
                ? {
                    '@type': 'AggregateOffer',
                    lowPrice: price,
                    highPrice,
                    priceCurrency: 'CAD',
                    category: 'Paid',
                    url: absoluteUrl('/schedule'),
                    availability: availabilityFor(p.status),
                  }
                : {
                    '@type': 'Offer',
                    price,
                    priceCurrency: 'CAD',
                    category: 'Paid',
                    url: absoluteUrl('/schedule'),
                    availability: availabilityFor(p.status),
                  },
            }
          : {}),
      };
    });

  const graph = includePrograms ? [...events, ...courses] : [organization, website];
  if (graph.length === 0) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdString({ '@context': 'https://schema.org', '@graph': graph }) }}
    />
  );
}
