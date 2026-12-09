import { readJSON, writeJSON } from './store';

export type Story = { category: string; title: string; link: string; image: string };
export type ScheduleItem = { time: string; label: string };
export type Faq = { q: string; a: string };

export type SiteContent = {
  general: {
    announcement: string;
    ticketLink: string;
    donationLink: string;
    instagram: string;
  };
  home: {
    statWomen: string;
    statEvents: string;
    statBrands: string;
    stories: Story[];
  };
  partners: { logos: string[] };
  about: { photos: string[] };
  event: {
    date: string;
    time: string;
    venue: string;
    summary: string;
    schedule: ScheduleItem[];
    recapPhotos: string[];
    pitchJudges: string;
    pitchPrizeShort: string;
    pitchPrize: string;
    pitchDeadline: string;
    faqs: Faq[];
  };
  foundation: {
    statGirls: string;
    statMentors: string;
    statBusinesses: string;
    raised: number;
    goal: number;
    donors: number;
    updated: string;
  };
  join: { members: string };
  market: { stallFee: string; deadline: string };
};

export const DEFAULT_CONTENT: SiteContent = {
  general: {
    announcement: 'The next pop-up · Coming soon',
    ticketLink: 'https://aura.ng',
    donationLink: 'mailto:partnership@aura.ng?subject=Donation%20to%20the%20Her%20Era%20Foundation',
    instagram: 'https://instagram.com',
  },
  home: {
    statWomen: '[000]+',
    statEvents: '[00]',
    statBrands: '[000]+',
    stories: [
      { category: 'Founder story', title: '[Feature story title]', link: 'https://aura.ng', image: '' },
      { category: 'Money', title: '[Story title]', link: 'https://aura.ng', image: '' },
      { category: 'Event recap', title: '[Story title]', link: 'https://aura.ng', image: '' },
    ],
  },
  partners: { logos: ['', '', '', '', ''] },
  about: { photos: ['', '', ''] },
  event: {
    date: 'Coming soon',
    time: 'Coming soon',
    venue: 'Lagos · Venue coming soon',
    summary: 'Date and venue coming soon.',
    schedule: [
      { time: 'TBA', label: 'Doors open · The market' },
      { time: 'TBA', label: 'The business pitch' },
      { time: 'TBA', label: 'The panel' },
      { time: 'TBA', label: 'Live sets' },
      { time: 'TBA', label: 'Performances' },
      { time: 'TBA', label: 'Close' },
    ],
    recapPhotos: ['', '', ''],
    pitchJudges: '[judges and investors]',
    pitchPrizeShort: '[prize or funding]',
    pitchPrize: '[Prize]',
    pitchDeadline: '[Deadline]',
    faqs: [
      { q: 'Who can come?', a: 'Her Era is a women-only space. Bring your friends, sisters, colleagues and co-founders.' },
      { q: 'Can I bring a plus-one?', a: 'No plus-ones. Just your girls.' },
      { q: 'Where do I get tickets?', a: 'Tickets are sold on aura.ng. Prices: [Ticket prices].' },
      { q: 'How do I sell at the market?', a: 'Apply through our application page. Each pop-up features a curated selection of women-owned brands, and our team reviews every application.' },
      { q: 'How do I enter the business pitch?', a: 'Women-led SMEs can apply through our application page. Shortlisted businesses pitch live on the day. Applications close [Deadline].' },
    ],
  },
  foundation: {
    statGirls: '0',
    statMentors: '0',
    statBusinesses: '0',
    raised: 0,
    goal: 0,
    donors: 0,
    updated: '[Date]',
  },
  join: { members: '[000]+' },
  market: { stallFee: '[Your price]', deadline: '[Deadline]' },
};

const CONTENT_PATH = 'content/site.json';

// Deep-merge stored content over the defaults, so new fields always have a value.
function merge<T>(base: T, over: unknown): T {
  if (Array.isArray(base)) {
    if (!Array.isArray(over)) return base;
    if (base.length && typeof base[0] === 'object') {
      return over.map((item, i) => merge(base[i] ?? base[0], item)) as T;
    }
    return base.map((b, i) => (over[i] === undefined ? b : over[i])) as T;
  }
  if (base && typeof base === 'object') {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    if (over && typeof over === 'object') {
      for (const k of Object.keys(out)) {
        if (k in (over as Record<string, unknown>)) out[k] = merge(out[k], (over as Record<string, unknown>)[k]);
      }
    }
    return out as T;
  }
  if (typeof base === 'number') {
    const n = Number(over);
    return (Number.isFinite(n) ? n : base) as T;
  }
  return (typeof over === 'string' ? over : base) as T;
}

export async function getContent(): Promise<SiteContent> {
  const stored = await readJSON<unknown>(CONTENT_PATH, null);
  return merge(DEFAULT_CONTENT, stored);
}

export async function saveContent(next: unknown): Promise<SiteContent> {
  const clean = merge(DEFAULT_CONTENT, next);
  await writeJSON(CONTENT_PATH, clean);
  return clean;
}

export const bg = (url: string) => (url ? `url("${url}")` : undefined);
export const hideIf = (url: string) => (url ? 'none' : undefined);

const naira = (n: number) => '₦' + n.toLocaleString('en-NG');

export function donationDisplay(f: SiteContent['foundation']) {
  const pct = f.goal > 0 ? Math.min(100, Math.round((f.raised / f.goal) * 100)) : 0;
  return {
    raisedText: naira(f.raised),
    goalText: f.goal > 0 ? naira(f.goal) : '₦[Goal]',
    pct,
    pctText: `${pct}%`,
    width: `${pct}%`,
    donorsText: f.donors.toLocaleString('en-NG'),
  };
}
