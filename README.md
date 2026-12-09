# her era. by aura

Website for **Her Era by Aura**: a community, a women-only pop-up with an SME business pitch, and the Her Era Foundation, which empowers young girls and women.

> We empower African women, redefine norms, and ignite change.

Built with [Next.js](https://nextjs.org) (App Router, TypeScript). Public pages read their editable content from storage on each request; there's an admin at `/admin`.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About us |
| `/events` | Events: the pop-up and the SME business pitch |
| `/foundation` | The Her Era Foundation, with the donation tracker |
| `/join` | Join our community (sign-up form) |
| `/apply` | Apply for a pop-up stall or the business pitch |
| `/partner` | Partner with us (partnership@aura.ng) |

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Deploy

The repo is ready for [Vercel](https://vercel.com): import it, keep the default Next.js settings, and deploy. Set `NEXT_PUBLIC_SITE_URL` (for example `https://herera.ng`) once a custom domain is connected, so share links and the sitemap use it.

## Admin

Go to **/admin** to manage the site. Everything is stored in a private Vercel Blob store (`herera-data`).

- **First run:** open `/admin/setup`, enter the `SUPERADMIN_EMAIL` address and the `SETUP_CODE` (find both in Vercel → Project → Settings → Environment Variables), and choose a password. Setup works only once.
- **Super admin:** everything below, plus adding and removing admins, changing roles, resetting passwords, downloading entries as a spreadsheet (CSV) and deleting entries.
- **Admin:** edits website content and images, reads entries, and updates their status and notes.
- **Website content:** images, event date, time and venue, order of the day, pitch details, FAQs, home stories and numbers, Foundation numbers and donation tracker, stall fee and deadlines, top bar text and links. Changes go live as soon as you save.
- **Submissions:** pop-up and pitch applications, community sign-ups, partner enquiries and newsletter emails from the website forms.

Environment variables are listed in `.env.example`.

## Update content (in code)

- **Defaults for admin-editable content:** `DEFAULT_CONTENT` in `lib/content.ts`.
- **Partner email, keywords, tagline:** `SITE` in `lib/site.ts`.
- **Menu links:** `NAV_LINKS` in `lib/site.ts`; the menu itself is `components/Header.tsx`.
- **Page content:** `app/<page>/page.tsx`. The footer is `components/Footer.tsx`.
- **Placeholders:** anything in square brackets, such as `[Prize]`, `[Deadline]`, `[donation link]`, `[instagram link]`, `[000]+` and `[Photo]`, still needs real content. The pop-up's date and venue read "coming soon" and the timings "TBA".
- **Forms:** entries are saved through `app/api/submit/route.ts` and appear in the admin.

## SEO and sharing

- Page titles, descriptions, keywords, Open Graph and Twitter cards: `app/layout.tsx` and each page's `metadata`.
- Share image: `app/opengraph-image.tsx` (generated at build, 1200×630).
- Favicon: `app/icon.svg`. Home-screen icon: `app/apple-icon.tsx`.
- `sitemap.xml`, `robots.txt` and the web app manifest are generated from `app/sitemap.ts`, `app/robots.ts` and `app/manifest.ts`.

## Brand

Colours: Aura Red `#991B1B`, Ink `#0A0F0A`, Blush `#F5D6CC`, Cream `#FBF5F0`.
Fonts (self-hosted in `app/fonts`, SIL Open Font License): Outfit for the wordmark, Oswald for headlines, Josefin Sans for labels and body.
