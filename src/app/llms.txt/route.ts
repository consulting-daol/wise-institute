import { getPrograms, type Program } from '@/lib/programs';
import { getNewsItems, type NewsItem } from '@/lib/news';
import { absoluteUrl } from '@/lib/seo';

export const revalidate = 3600;

/** llms.txt (https://llmstxt.org): a plain-markdown summary that AI answer engines can cite. */
export async function GET() {
  const [programs, news] = await Promise.all([
    getPrograms().catch(() => [] as Program[]),
    getNewsItems().catch(() => [] as NewsItem[]),
  ]);

  const visible = programs.filter((p) => p.isVisible !== false && p.status !== 'Completed');

  const programLines = visible.length
    ? visible
        .map((p) => {
          const bits = [
            p.endDate ? `${p.startDate} – ${p.endDate}` : p.startDate,
            p.location,
            p.price,
            p.ceCredits ? `${p.ceCredits} CE credits` : undefined,
            `status: ${p.status}`,
          ].filter(Boolean);
          return `- **${p.title}** (${p.type}): ${bits.join(' · ')}`;
        })
        .join('\n')
    : '- See the schedule page for current dates.';

  const newsLines = news
    .slice(0, 10)
    .map((n) => `- [${n.title}](${absoluteUrl(`/news/${n.id}`)})${n.date ? ` (${n.date})` : ''}`)
    .join('\n');

  const body = `# WISE Institute

> WISE Institute (Western Implant and Surgical Excellence) is a dental implant education centre in Greater Vancouver, British Columbia, Canada. It trains general dentists in implant surgery through hands-on workshops, live surgery on real patients and one-on-one mentorship, led by Dr. Chris Lee (DMD) and Dr. Stephen Yoon (DMD).

## Key facts

- Audience: general dentists, from beginners (0–5 implants placed) to advanced clinicians (50+ implants).
- Flagship program: Foundations of Implant Dentistry, an 8-day implant residency (6 workshop days + 2 live surgery days) in 4 modules, worth 56 CE credits.
- Module topics: surgical foundations and guided surgery, sinus lift and basic GBR, prosthetics and treatment planning, live surgery days.
- Other programs: WISE HiOssen study groups and WISE Straumann / Neodent, a participant-driven, case-based live surgery program where dentists can bring their own patients.
- Training venue: AIC Training Centre, 122-8337 Eastlake Dr, Burnaby, BC (HiOssen AIC Education).
- Contact: info@wiseinstitute.com · Instagram: https://www.instagram.com/wise_institute

## Directors

- Dr. Chris Lee, DMD, B.Sc. (Pharm): UBC Dentistry 2015 graduate, past clinical instructor at the UBC Faculty of Dentistry, ICOI Fellow, HiOssen AIC Education faculty, Key Opinion Leader for HiOssen and Straumann.
- Dr. Stephen Yoon, DMD, B.Sc.: UBC Dentistry graduate with over 4,500 implants placed, HiOssen AIC Education faculty, Key Opinion Leader for HiOssen and Straumann/Neodent.

## Upcoming programs

${programLines}

## Pages

- [Home](${absoluteUrl('/')}): overview of WISE Institute
- [Programs](${absoluteUrl('/programs')}): implant residency curriculum, live surgery and CE credits
- [Schedule & Registration](${absoluteUrl('/schedule')}): dates, fees, payment and registration form
- [Directors](${absoluteUrl('/directors')}): Dr. Chris Lee and Dr. Stephen Yoon
- [About](${absoluteUrl('/about')}): mission and teaching approach
- [Contact & FAQ](${absoluteUrl('/contact')}): questions about experience level, patients, materials and cancellation
- [Gallery](${absoluteUrl('/gallery')}): photos and videos from programs
- [News](${absoluteUrl('/news')}): announcements and event highlights

## Recent news

${newsLines || '- See the news page.'}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
