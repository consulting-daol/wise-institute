// Client-safe program types and defaults (no Contentful SDK import).

export type ProgramType = 'Event' | 'Residency' | 'Study Club';
export type ProgramStatus = 'Open' | 'Closed' | 'Completed' | 'Waitlist';

export type Program = {
  id: string;
  title: string;
  type: ProgramType;
  startDate: string;
  endDate?: string;
  duration: string;
  capacity: string;
  location: string;
  status: ProgramStatus;
  description: string;
  price?: string;
  ceCredits?: string;
  /** Shown under “Pricing Options” on Schedule residency cards */
  pricingOptions?: Array<{ amount: string; note: string }>;
  moduleDates?: string[];
  timelineDates?: string;
  isVisible: boolean;
};

export const DEFAULT_PROGRAMS: Program[] = [
  {
    id: 'hiossen-residency-2027',
    title: 'FOUNDATIONS OF IMPLANT DENTISTRY',
    type: 'Residency',
    startDate: 'April 17, 2027',
    endDate: 'July 11, 2027',
    duration: '8 days (4 modules)',
    capacity: 'Limited seats',
    location: 'AIC Training Centre, 122-8337 Eastlake Dr, Burnaby, BC',
    status: 'Open',
    description: 'Foundations of Implant Dentistry: A Comprehensive Residency Program – Spring 2027 Vancouver. Module 1: April 17-18 (Surgical), Module 2: May 15-16 (Surgical), Module 3: June 19-20 (Prosthetic & Treatment Planning), Module 4: July 10-11 (Live Surgery Days). 56 CE Credits. 6 Workshop Days + 2 Live Surgery Days. Co-led by Dr. Lee & Dr. Yoon. Powered by HiOssen AIC Education.',
    price: '$8,500 – $10,500 + Tax',
    ceCredits: '56 CE Credits',
    pricingOptions: [
      { amount: '$10,500 CAD', note: '+ Tax — Modules 1-4 (Live Surgery)' },
      { amount: '$8,500 CAD', note: '+ Tax — Modules 1-3 (No Surgery)' },
    ],
    moduleDates: [
      'Module 1: April 17-18, 2027',
      'Module 2: May 15-16, 2027',
      'Module 3: June 19-20, 2027',
      'Module 4: July 10-11, 2027 (Live Surgery)',
    ],
    timelineDates: 'April 17 – July 11, 2027',
    isVisible: true,
  },
  {
    id: 'straumann-neodent-2026',
    title: 'WISE STRAUMANN / NEODENT',
    type: 'Study Club',
    startDate: 'June 14, 2026',
    endDate: 'November 8, 2026',
    duration: '4 sessions',
    capacity: 'Limited seats',
    location: 'Coquitlam City Dentist',
    status: 'Open',
    description: 'WISE Straumann/Neodent group is currently accepting enrollment. Participant-driven, case-based live surgical education program.',
    price: '$4,999 CAD',
    ceCredits: '36 CE Credits',
    moduleDates: [
      'March 22, 2026',
      'June 14, 2026',
      'September 13, 2026',
      'November 8, 2026',
    ],
    timelineDates: 'June 14 – November 8, 2026',
    isVisible: true,
  },
  {
    id: 'hiossen-group-1-2026-2027',
    title: 'WISE HIOSSEN GROUP 1',
    type: 'Residency',
    startDate: 'September 20, 2026',
    endDate: 'May 2, 2027',
    duration: '4 modules',
    capacity: 'Limited seats',
    location: 'AIC Training Centre, 122-8337 Eastlake Dr, Burnaby, BC',
    status: 'Waitlist',
    description: 'WISE Hiossen Group 1 (2026–2027). Cohort is currently on waitlist for next year. Powered by HiOssen AIC Education.',
    price: '$7,500 – $9,500 + Tax',
    ceCredits: '56 CE Credits',
    moduleDates: [
      'September 20, 2026',
      'November 29, 2026',
      'February 7, 2027',
      'May 2, 2027',
    ],
    timelineDates: 'September 20, 2026 – May 2, 2027',
    isVisible: true,
  },
  {
    id: 'hiossen-group-2-2026-2027',
    title: 'WISE HIOSSEN GROUP 2',
    type: 'Residency',
    startDate: 'October 4, 2026',
    endDate: 'June 6, 2027',
    duration: '4 modules',
    capacity: 'Limited seats',
    location: 'AIC Training Centre, 122-8337 Eastlake Dr, Burnaby, BC',
    status: 'Waitlist',
    description: 'WISE Hiossen Group 2 (2026–2027). Cohort is currently on waitlist for next year. Powered by HiOssen AIC Education.',
    price: '$7,500 – $9,500 + Tax',
    ceCredits: '56 CE Credits',
    moduleDates: [
      'October 4, 2026',
      'January 17, 2027',
      'April 4, 2027',
      'June 6, 2027',
    ],
    timelineDates: 'October 4, 2026 – June 6, 2027',
    isVisible: true,
  },
  {
    id: 'residency-2026',
    title: 'FOUNDATIONS OF IMPLANT DENTISTRY',
    type: 'Residency',
    startDate: 'April 11, 2026',
    endDate: 'July 12, 2026',
    duration: '8 days (4 modules)',
    capacity: 'Limited seats',
    location: 'AIC Training Centre, 122-8337 Eastlake Dr, Burnaby, BC',
    status: 'Completed',
    description: 'Foundations of Implant Dentistry: A Comprehensive Residency Program – Spring 2026 Vancouver. Module 1: April 11-12 (Surgical Foundations & Guided Surgery), Module 2: May 2-3 (Sinus Lift & Basic GBR), Module 3: June 6-7 (Prosthetic & Treatment Planning), Module 4: July 11-12 (Live Surgery Days). 56 CE Credits. 6 Workshop Days + 2 Live Surgery Days. Co-led by Dr. Lee & Dr. Yoon. Powered by HiOssen AIC Education.',
    price: '$7,500 – $9,500 + Tax',
    ceCredits: '56 CE Credits',
    pricingOptions: [
      { amount: '$9,500 CAD', note: '+ Tax — Modules 1-4 (Live Surgery)' },
      { amount: '$7,500 CAD', note: '+ Tax — Modules 1-3 (No Surgery)' },
    ],
    moduleDates: [
      'Module 1: April 11-12, 2026',
      'Module 2: May 2-3, 2026',
      'Module 3: June 6-7, 2026',
      'Module 4: July 11-12, 2026 (Live Surgery)',
    ],
    timelineDates: 'April 11 – July 12, 2026',
    isVisible: true,
  },
];

/** Programs that register via Hiossen Representative (no Square checkout). */
export const HIOSSEN_REP_PROGRAM_IDS = new Set([
  'residency-2026',
  'hiossen-residency-2027',
]);

export function isHiossenRepProgram(program: Pick<Program, 'id' | 'title'>): boolean {
  if (HIOSSEN_REP_PROGRAM_IDS.has(program.id)) return true;
  const title = program.title.trim().toUpperCase();
  return (
    title.includes('FOUNDATIONS OF IMPLANT DENTISTRY') ||
    title === 'HIOSSEN RESIDENCY'
  );
}
