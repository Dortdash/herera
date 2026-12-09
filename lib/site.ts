export const SITE = {
  name: 'Her Era by Aura',
  shortName: 'her era.',
  tagline: 'We empower African women, redefine norms, and ignite change.',
  description:
    'Her Era by Aura is a community for women building businesses, careers and lives on their own terms. Events, a women-only pop-up, an SME business pitch and the Her Era Foundation for girls and women.',
  email: 'partnership@aura.ng',
  instagram: '[instagram link]',
  keywords: [
    'Her Era',
    'Her Era by Aura',
    'her era',
    'Aura magazine',
    'Aura Nigeria',
    'women community Lagos',
    'women community Nigeria',
    'African women empowerment',
    'women empowerment Nigeria',
    'women-owned businesses Nigeria',
    'women-led SMEs',
    'SME business pitch Lagos',
    'women pop-up market Lagos',
    'women-only event Lagos',
    'women entrepreneurs Nigeria',
    'female founders Africa',
    'Her Era Foundation',
    'girls empowerment Nigeria',
    'mentorship for girls and women',
    'women NGO Nigeria',
  ],
};

export const SITE_URL = (() => {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return 'http://localhost:3000';
})();

export const NAV_LINKS = [
  { label: 'About us', href: '/about' },
  { label: 'Events', href: '/events' },
  { label: 'Foundation', href: '/foundation' },
  { label: 'Partner with us', href: '/partner' },
];

// Update these figures to change the donation tracker on the Foundation page.
export const DONATIONS = {
  raised: 0, // amount raised so far, in naira
  goal: 0, // fundraising goal, in naira (0 shows a placeholder)
  donors: 0, // number of donors
};

const naira = (n: number) => '₦' + n.toLocaleString('en-NG');

export function donationDisplay() {
  const { raised, goal, donors } = DONATIONS;
  const pct = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;
  return {
    raisedText: naira(raised),
    goalText: goal > 0 ? naira(goal) : '₦[Goal]',
    pct,
    pctText: `${pct}%`,
    width: `${pct}%`,
    donorsText: donors.toLocaleString('en-NG'),
  };
}
