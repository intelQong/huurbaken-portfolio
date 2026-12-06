# Huurbaken website — design

Date: 2026-12-06 · Status: approved by user 2026-12-06

## 1. Intent

This is a 24-hour build challenge for the role of Senior Web Developer (AI-Native Builder) at Marstark. The deliverable is a complete, live, bilingual website for **Huurbaken**, a fictional company that buys rented homes and buildings directly from their owners.

- **Business goal of the site:** property owners leave their details so Huurbaken can contact them. Every page leads to that.
- **Real goal:** get selected. Reviewers will judge the design quality, whether things actually work (form, language switch, responsiveness), the code and repo hygiene, and how well AI tools were used.

### The brief (verbatim requirements from Marstark)
- Build the complete website for Huurbaken, a fictional German company that buys rented homes and buildings directly from their owners.
- Primary goal: property owners leave their details so Huurbaken can contact them.
- 24-hour limit. Work alone; any AI tools are allowed, as are open-source libraries and free stock photos.
- Don't copy an existing website, or another company's name, logo or copy.
- **Bilingual: Dutch AND English** with a working language switch (test data only). German is not required.
- The builder chooses the pages, content, **tech stack** and hosting. No stack is mandated.
- Fully responsive (phone, tablet, desktop).
- Deliver a live HTTPS link and a Git repository, plus the logo files (SVG + favicon), colour codes and font names, which can also go in the README.

## 2. Goals, non-goals, anti-goals

**Goals**
- A working lead form whose submissions are stored server-side. The reviewer can submit it and get a reference number.
- Full Dutch (NL) and English (EN) versions, with a language switch that keeps the visitor on the equivalent page.
- Fully responsive on phone (360px and up), tablet (768px) and desktop (1280px and up).
- An original brand: SVG logo, favicon set, colour palette and font pairing, documented in the README.
- A live HTTPS URL and a public GitHub repo with a clean history.
- Lighthouse 95 or higher on Performance, Accessibility, Best Practices and SEO, and WCAG 2.2 AA basics.

**Non-goals**
- A CMS, user accounts, a property search or listing portal, or a valuation algorithm.
- A full admin dashboard. Leads can be inspected with `wrangler d1` and through one protected JSON endpoint (see §7).
- German-language content. The brief asks for NL and EN only.

**Anti-goals (failure even if it "works")**
- A generic AI-template look: purple gradients, a centred hero with three icon cards, stock-photo handshakes.
- A form that only pretends to submit, or a language switch that dumps the visitor on the homepage.
- Copying any real competitor's copy, layout or name ("inspiration only").
- Copy that is clearly machine-translated in either language.

## 3. Constraints

- 24 hours from receipt of the brief. The brief arrived at about 04:00 on 2026-12-06 Bangladesh time (UTC+6), so the **hard deadline is 2026-12-07 04:00 BST (2026-12-06 22:00 UTC)**. The submission email is to be sent by about 02:30 BST. Target: live early, which leaves a buffer for polish and the submission email.
- Solo work. AI tools and open-source libraries are allowed, as are free stock photos (Unsplash or Pexels, with licences noted in the README).
- Free-tier hosting only.
- All content is test data. Testimonials, figures and the company address are fictional, and the footer says so.

## 4. Fictional company framing

The brief calls Huurbaken German, but the name is Dutch (*huur* = rent, *baken* = beacon) and the site is NL/EN. Resolution: **Huurbaken is a German-backed property investor that buys rented residential property in the Netherlands.** The NL office is fictional (Utrecht), and the parent company is in Düsseldorf. This makes Dutch the primary language and English the secondary one, for international owners and expats.

**Value proposition:** sell your rented property **with tenants in place**. There are no viewings, nobody has to leave and tenancies continue unchanged. You get a firm offer quickly, there are no agent fees, and the notary transfer happens on your timeline.

## 5. Approaches considered

| Approach | Trade-off | Verdict |
|---|---|---|
| **A. Astro + Tailwind, static, on Cloudflare Pages + Pages Functions + D1** | Fast static pages with first-class i18n routing. The form backend runs on the same free platform. It is less of a "React showcase", but React islands remain possible. | **Chosen** |
| B. Next.js on Cloudflare via OpenNext | Shows off React and Next, but has more deploy friction on Cloudflare, a heavier JS payload and more risk inside 24 hours. | Rejected |
| C. Plain HTML/CSS/JS | Fastest to start, but every page is duplicated per language and it reads as junior for a senior role. | Rejected |

## 6. Brand identity (designer's call)

### Research notes (2026-12-06)
- **Category colours:** green appears in about 26% of real-estate logo briefs, and red in about 29% of real-estate leaders' logos ([99designs](https://99designs.com/logo-design/business-of-color/real-estate)). Blue is the default "trust" colour and is therefore a commodity look ([Luxury Presence](https://www.luxurypresence.com/blogs/real-estate-brand-colors/)). Dark palettes signal sophistication. → **Deep green plus brick red** pairs two proven category signals in a combination no blue-heavy competitor owns. Brick also reads as specifically Dutch (baksteen row houses).
- **Market context for the copy (NL):** private landlords have been selling rented homes after the 2024 rent rules (Wet betaalbare huur) and tax changes. Investors sold about 65,000 rentals in 2025 ([NOS](https://nos.nl/l/2604048), [NOS](https://nos.nl/l/2533843), [Hypotheker](https://www.hypotheker.nl/actueel/nieuwsberichten/2025/steeds-meer-huurwoningen-worden-verkocht/)). A tenancy continues after a sale, and tenant-occupied homes sell below vacant value. → The copy addresses the real situation, "rules changed, you want out without evicting anyone", and is **honest** that the offer reflects the property's rented state (no "top price" claims).
- **Guideline structure** (standard practice: [Frontify](https://www.frontify.com/en/guide/logo-usage-guidelines), [Vistaprint](https://www.vistaprint.com/hub/logo-usage-guidelines)): logo variants, clear space, minimum size, colour values, typography rules, misuse examples, imagery and voice.

### Brand guidelines deliverable
- `BRAND.md` in the repo, plus a public **`/nl/merk` and `/en/brand`** page linked from the footer. Both cover:
  1. Concept and story.
  2. Logo variants (primary horizontal, stacked, mark only, light-on-dark) with download links.
  3. **Clear space** equal to the height of the beacon dot × 2 on all sides.
  4. **Minimum size:** horizontal logo 120px / 30mm wide, mark 16px.
  5. Six "don'ts": no recolouring, no stretching, no effects, no busy photo backgrounds, no rotating, no outlining.
  6. Colour swatches with HEX, RGB and the contrast-safe text pairs.
  7. Typography: font names, weights and a type scale (display 72/56/40/32, body 18/16/14, line-heights).
  8. Imagery rules: real Dutch streets, warm natural light, people only as residents in context, no handshake stock.
  9. Voice: direct, warm, formal "u" in Dutch, and no hype or price promises.
- This answers the brief's "drop the logo files, colour codes and font names" requirement with a link reviewers can open.


**Concept, "the beacon on the gable":** a Dutch gable roofline whose apex carries a small warm "light". Huurbaken is the steady signal that a landlord can sell without disruption.

- **Logo mark:** a geometric house gable (pitched roof plus walls) whose negative space forms an **H**, with a brick-coloured dot (the beacon) at the apex. It works at 16px.
- **Wordmark:** "Huurbaken" in the display font, with a custom-kerned "aa".
- **Files:** `public/brand/huurbaken-logo.svg` (horizontal), `huurbaken-mark.svg`, `huurbaken-logo-light.svg` (for dark backgrounds), `favicon.svg`, `favicon.ico` (32px), `apple-touch-icon.png` (180px) and the `icon-192/512.png` icons plus a web manifest.

**Colours** (these mood words drive them: trustworthy, established, Dutch, calm, not flashy real estate)

| Token | Hex | Use |
|---|---|---|
| `polder` (primary) | `#1F3D36` | deep green: headers, footer, primary surfaces |
| `polder-700` | `#2C5449` | hover and secondary surfaces |
| `baksteen` (accent) | `#C2562F` | brick: CTAs, the beacon dot, highlights |
| `baksteen-600` | `#A8461F` | CTA hover. AA contrast on cream is required for text use |
| `zand` | `#E7DCC8` | warm sand: section backgrounds and dividers |
| `papier` (background) | `#F7F3EC` | page background |
| `inkt` (text) | `#16211E` | body text |
| `mist` | `#5E6B66` | secondary text |

Final hex values may be nudged so that every text/background pair passes WCAG AA. That check is part of the build.

**Fonts** (open licence, self-hosted via Fontsource, no Google Fonts requests)
- Display: **Fraunces** (variable; a soft, warm serif that reads as established and human).
- Body and UI: **Public Sans** (neutral and highly legible, with a trustworthy civic tone).

## 7. Information architecture

Localized slugs. The route map lives in one file. `/` redirects to `/nl/` or `/en/` based on `Accept-Language`, defaulting to `/nl/`.

| Page | NL | EN | Purpose |
|---|---|---|---|
| Home | `/nl/` | `/en/` | Hero with the promise and a short start of the form (postcode, house number, property type), then: how it works in 3 steps, why sell to us, what we buy, key figures, testimonials, FAQ teaser, final CTA |
| How it works | `/nl/hoe-het-werkt` | `/en/how-it-works` | Detailed 5-step process from first contact to notary, with a timeline |
| What we buy | `/nl/wat-wij-kopen` | `/en/what-we-buy` | Single rented homes, apartment buildings, portfolios, mixed-use, rent-controlled versus free-sector units |
| About | `/nl/over-ons` | `/en/about` | Story, German–Dutch background, principles (tenants stay, fair offers, transparency), fictional team |
| FAQ | `/nl/veelgestelde-vragen` | `/en/faq` | About 12 questions in accordions using native `<details>` |
| Get an offer | `/nl/verkopen` | `/en/sell` | The full multi-step lead form |
| Thank you | `/nl/bedankt` | `/en/thank-you` | Confirmation, reference number, what happens next |
| Contact | `/nl/contact` | `/en/contact` | Fictional address, phone, email, map image, short form link |
| Privacy | `/nl/privacy` | `/en/privacy` | GDPR-style notice covering the data collected by the form |
| 404 | — | — | Bilingual not-found page |

**Global:** a sticky header (logo, nav, NL/EN switch, "Get an offer" CTA) and a mobile menu (native `<dialog>` or a disclosure). A floating mobile CTA bar appears on scroll. The footer carries the "fictional company, test data" note. Every page has `hreflang` alternates, a canonical URL, Open Graph tags and a per-locale OG image, plus `sitemap.xml` (via `@astrojs/sitemap`, with hreflang alternates), `robots.txt` (allows all, points to the sitemap, disallows `/api/`) and `llms.txt` (an AI-readable company summary with links to the key NL and EN pages, per the llmstxt.org format). These three files are added as the final step before submission, once all URLs are final.

**Language switch:** it links to the equivalent localized slug, not to the homepage. Its choice is remembered in a cookie, which the root redirect honours.

## 8. Lead capture flow

**Form (3 steps, on one page; progressive enhancement means it works as one long form without JS):**
1. **Property:** postcode, house number, property type (house, apartment, apartment building, portfolio, mixed-use, other), number of units, rental status (fully rented, partly rented), and optionally an estimated value range.
2. **You:** name, email, phone, role (owner, co-owner, representative), and preferred contact moment (morning, afternoon, evening).
3. **Confirm:** an optional message, a privacy consent checkbox (required) and Cloudflare Turnstile.

The home hero's mini-form (postcode, number, type) passes its values to `/sell` as query params so step 1 is prefilled.

**Backend:** a Pages Function `POST /api/lead`:
- Validates every field server-side: a Dutch postcode regex, email, phone, enums and length limits. It uses a honeypot field as well as Turnstile.
- Inserts the lead into the D1 table `leads` (`id`, `ref`, `created_at`, `locale`, the property fields, the contact fields, `message`, `consent_at`, `user_agent`). It stores no IP address, which keeps it privacy-minded.
- Returns a human reference such as `HB-7K3Q9`. JS clients get JSON. Non-JS clients get a 303 redirect to the localized thank-you page with the ref.
- On a validation error it returns field-level messages in the visitor's locale.
- `GET /api/leads` is protected by a bearer token (`ADMIN_TOKEN` secret) and returns the latest 50 leads, so the reviewer can be shown that data is captured. No admin UI.
- Email notification: out of scope by default. It can be added later via Cloudflare Email Routing or Resend.

## 8b. Responsiveness

The site is built **mobile-first**. Base styles target phones, and layout is added upward.

- **Breakpoints** (Tailwind): base 360–639px is phone, `sm` 640, `md` 768 is tablet, `lg` 1024 is small laptop or tablet landscape, `xl` 1280 is desktop, and `2xl` 1536 caps the content width at about 1280px.
- **Fluid type and spacing.** Headings use `clamp()`; for example, the hero h1 scales from 2.25rem on a phone to 4.5rem on desktop. Section padding scales the same way, so in-between widths never look broken.
- **Layout per breakpoint:**
  - *Hero:* on phones the headline, then the mini-form, then the photo are stacked, so the form sits above the fold. From `lg` up they sit in two columns (text and form | photo).
  - *Grids* (steps, property types, testimonials): 1 column on phones, 2 on tablet, 3 or 4 on desktop. Cards use container queries so they adapt to their own width.
  - *Navigation:* a full nav from `lg` up. Below that there is a hamburger that opens a full-screen menu holding the NL/EN switch and the CTA. A sticky bottom "Get an offer" bar appears on phones after the hero scrolls out of view.
  - *Form:* a single column on phones and two-column field pairs from `md` up. It uses the correct mobile keyboards (`inputmode="numeric"` for house numbers, `type="tel"`, `type="email"`, `autocomplete` attributes). The step buttons are full width on phones.
  - *Timeline (How it works):* vertical on phones and tablets, horizontal from `xl`.
  - *Tables* (if any): turn into stacked cards on phones. No sideways-scrolling pages.
- **Touch and comfort:** tap targets of at least 44×44px, no hover-only interactions, safe-area insets on iPhone (`env(safe-area-inset-*)`), and inputs at 16px or larger so iOS doesn't zoom in.
- **Images:** `astro:assets` generates responsive `srcset`s, and art-directed crops (`<picture>`) serve a tighter portrait crop for the hero on phones. Explicit width and height prevent layout shift.
- **Verification** (part of the definition of done):
  - Playwright screenshots of every page at 375×812 (phone), 768×1024 (tablet) and 1440×900 (desktop), in both locales, reviewed by eye.
  - An automated check that no page has horizontal overflow at 320px, 375px, 768px or 1440px.
  - A manual pass in Chrome DevTools device mode, covering iPhone SE, iPhone 15, iPad and Galaxy S.
  - Lighthouse mobile scores of 95 or higher.

## 9. Visual and UX direction

- **Editorial and calm** rather than salesy. A large Fraunces headline sits on paper-coloured backgrounds. There is real photography of Dutch rental streets (row houses, canal houses, 1930s blocks), cropped tight and warm-graded. Sections alternate `papier`, `zand` and `polder`.
- Hero layout is asymmetric: the headline and mini-form are on the left and a photo with a "tenants stay" badge is on the right. On mobile the form comes first.
- Signature detail: the brick-coloured beacon dot recurs as list bullets, step markers and the focus-ring accent.
- **Motion:** subtle reveal on scroll, using CSS and `IntersectionObserver` with no animation library, and full respect for `prefers-reduced-motion`.
- **Trust elements:** key figures (fictional, for example "€140m acquired · 1,100+ homes · offer within 5 working days"), testimonials, a "tenants keep their contract" guarantee and a FAQ.

## 9b. Interactive graphics (user chose: A + timeline)

- **Chosen: A + timeline.** An interactive isometric SVG Dutch street in the hero (row houses, canal house, 1930s block, apartment building). On hover or tap a building lifts, its gable beacon lights up and a label appears (for example "Apartment building · 12 units · tenants stay"). Clicking it prefills the form's property type. It adds about 20 KB, keeps Lighthouse at 95+, works on touch and with the keyboard, and respects reduced motion.
- **Plus:** a scroll-drawn "How it works" timeline built with SVG stroke animation.
- **Alternative B:** a real 3D Three.js low-poly canal-house row, lazy-loaded with a poster fallback. It adds 150–250 KB and 3–5 hours of work. If chosen, it becomes a stretch goal after §11c step 5.
- **Alternative C:** an interactive "indicative offer" range calculator, clearly labelled as illustrative.

## 10. Copy

- Dutch is written as native Dutch. English is natural British/international English, not a literal translation. All strings and page content live in per-locale content files. Build-time type checks fail if a key is missing in either locale.
- Tone: direct, warm, respectful of landlords, never pushy. The Dutch copy uses "u" (formal), because the audience is property owners, often older.

## 11. Tech decisions

- **Astro 5** (static output), **Tailwind CSS 4** with design tokens from §6, TypeScript, and the Astro i18n routing config.
- `astro:assets` for responsive AVIF/WebP images.
- The form's step logic is vanilla TS, keeping it light. A React island is only used if needed.
- **Cloudflare Pages** for hosting, connected to GitHub so pushes to `main` auto-deploy and PRs get preview deploys. **Pages Functions** and **D1** handle the backend, and **Turnstile** blocks spam. The live URL is `https://huurbaken.pages.dev`, or a similar available subdomain.
- Tests and checks: one Vitest file for the lead validation logic, a Playwright smoke test (submit the form in NL and EN, check that the language switch keeps the page) and a Lighthouse check before submission.
- **README:** a live link, brand assets (logo files, colour codes, font names), the stack, the architecture, a local dev guide, AI-tool usage notes, and image credits.

## 11b. Accounts and deploy

- GitHub: the repo `intelQong/huurbaken-portfolio` already exists, `gh` is authenticated and the repo is to be made **public** for the submission.
- Cloudflare (user's decision): the site is hosted on the **Cloudflare Pages free tier**, with the **GitHub repo connected** so every push to `main` deploys automatically and PRs get preview URLs. Mechanism: Cloudflare's native Pages Git integration. The Pages project is created once in the dashboard via Workers & Pages → Create → Pages → Connect to Git, which needs the user's one-time GitHub authorization. The build command is `npm run build` and the output directory is `dist`. `wrangler` (already logged in) creates the D1 database and the Turnstile widget and sets the secrets. Bindings are declared in `wrangler.toml` (`pages_build_output_dir`, `d1_databases`), so the Git builds pick them up. Note: a Pages project created by direct upload cannot be switched to Git later, so the project must not be created with `wrangler pages deploy` first. The project name is `huurbaken`, with a fallback such as `huurbaken-nl`.

## 11c. Priority and cut order

Build in this order, so that a submittable site exists as early as possible:
1. Scaffold, design tokens, the layout with header/footer, the i18n routing and the language switch.
2. The home page plus the full lead form, with the D1 backend working end to end in both locales. **This is the first deploy.**
3. The brand: logo SVGs and the favicon set.
4. The remaining pages: How it works, What we buy, FAQ, About, Contact, Privacy, 404 and Thank you.
5. A responsive verification pass (§8b), accessibility, and Lighthouse.
6. The final touches: sitemap, robots.txt, llms.txt, OG images, the README, and making the repo public.

**If time runs short, cut in this order:** per-locale OG images (use one shared image instead), then the Playwright form test (keep the overflow check and screenshots), then scroll animations, then the About team section, then the `/api/leads` endpoint. **Never cut:** the working form, the language switch, responsiveness, the brand deliverables, the README, or the sitemap, robots and llms files.

## 12. Left to the builder

- Exact component breakdown, file structure and Tailwind class choices.
- Final stock photo selection, within the §9 direction.
- Exact copy wording, within §10 tone and §7 page purposes.
- Fine-tuning of the hex values for AA contrast.
- Turnstile test keys versus production keys. Use the always-pass test sitekey if account setup blocks progress, and note this in the README.
