# her era. by aura

Website for **Her Era by Aura**: a community, a women-only pop-up with an SME business pitch, and the Her Era Foundation, which empowers young girls and women.

> We empower African women, redefine norms, and ignite change.

Built with [Next.js](https://nextjs.org) (App Router, TypeScript). Every page is static.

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

## Update content

- **Donation tracker:** edit `DONATIONS` in `lib/site.ts` (amount raised, goal, donors).
- **Partner email, keywords, tagline:** `SITE` in `lib/site.ts`.
- **Menu links:** `NAV_LINKS` in `lib/site.ts`; the menu itself is `components/Header.tsx`.
- **Page content:** `app/<page>/page.tsx`. The footer is `components/Footer.tsx`.
- **Placeholders:** anything in square brackets, such as `[Prize]`, `[Deadline]`, `[donation link]`, `[instagram link]`, `[000]+` and `[Photo]`, still needs real content. The pop-up's date and venue read "coming soon" and the timings "TBA".
- **Forms:** the join, application and partner forms show a thank-you message but don't send data yet. Connect them to a form service (Google Forms, Typeform, Formspree, Mailchimp) or an API route to collect entries.

## SEO and sharing

- Page titles, descriptions, keywords, Open Graph and Twitter cards: `app/layout.tsx` and each page's `metadata`.
- Share image: `app/opengraph-image.tsx` (generated at build, 1200×630).
- Favicon: `app/icon.svg`. Home-screen icon: `app/apple-icon.tsx`.
- `sitemap.xml`, `robots.txt` and the web app manifest are generated from `app/sitemap.ts`, `app/robots.ts` and `app/manifest.ts`.

## Brand

Colours: Aura Red `#991B1B`, Ink `#0A0F0A`, Blush `#F5D6CC`, Cream `#FBF5F0`.
Fonts (self-hosted in `app/fonts`, SIL Open Font License): Outfit for the wordmark, Oswald for headlines, Josefin Sans for labels and body.
