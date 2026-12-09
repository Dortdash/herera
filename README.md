# her era. by aura

Website for **Her Era by Aura**: a community and pop-up by women, for women, and the Her Era Foundation, which empowers young girls and women.

> We empower African women, redefine norms, and ignite change.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | About us |
| `events.html` | Events: the pop-up and the SME business pitch |
| `foundation.html` | The Her Era Foundation, with the donation tracker |
| `join.html` | Join our community (sign-up form) |
| `apply.html` | Apply for a pop-up stall or the business pitch |
| `partner.html` | Partner with us (partnership@aura.ng) |

`site.js` runs the mobile menu, form choices, form thank-you messages and the donation tracker. `favicon.svg` is the tab icon.

## Run it

It's a static site with no build step. Open `index.html` in a browser, or publish it with GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / root**.

## Update content

- **Donation tracker:** edit the `DONATIONS` numbers at the top of `site.js`.
- **Event date and venue:** they read "coming soon"; search the HTML files for `Coming soon` and `TBA`.
- **Placeholders:** anything in square brackets, such as `[Prize]`, `[Deadline]`, `[donation link]`, `[instagram link]`, `[000]+` and `[Photo]`, still needs real content.
- **Forms:** the join, application and partner forms show a thank-you message but don't send data yet. Connect them to a form service (Google Forms, Typeform, Formspree, Mailchimp) to collect entries.

## Brand

Colours: Aura Red `#991B1B`, Ink `#0A0F0A`, Blush `#F5D6CC`, Cream `#FBF5F0`.
Fonts: Outfit (wordmark), Oswald (headlines), Josefin Sans (labels and body), loaded from Google Fonts.
