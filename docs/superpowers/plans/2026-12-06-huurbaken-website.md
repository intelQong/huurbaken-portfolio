# Huurbaken Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A live, bilingual (NL/EN), fully responsive Huurbaken website whose lead form stores owner details in D1, with an original brand and brand guidelines. It is deployed to Cloudflare Pages from GitHub.

**Architecture:** Astro static site, with localized slugs under `/nl/` and `/en/` and thin per-locale page files that render shared section components with a `locale` prop. All copy lives in typed per-locale objects. Cloudflare Pages Functions (`functions/`) handle `/` (language redirect) and `/api/lead` (validate, then Turnstile, then D1 insert), using the shared validator in `src/lib/lead.ts`.

**Tech Stack:** Astro 5, Tailwind CSS 4 (`@tailwindcss/vite`), TypeScript, Fontsource (Fraunces Variable, Public Sans Variable), `@astrojs/sitemap`, Cloudflare Pages + Pages Functions + D1 + Turnstile, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-06-huurbaken-website-design.md`

## Global Constraints

- Hard deadline: 2026-12-07 04:00 BST (2026-12-06 22:00 UTC). The submission email goes out by about 02:30 BST. Follow the spec §11c cut order if time runs short.
- Locales `nl` (default, formal "u") and `en`. Every page has both. A missing translation key must fail `astro check`.
- Mobile-first. Breakpoints: Tailwind defaults, plus a content max-width of about 1280px. Tap targets ≥44px, inputs ≥16px font size, no horizontal overflow at 320px.
- Colours (tokens): `polder #1F3D36`, `polder-700 #2C5449`, `baksteen #C2562F`, `baksteen-600 #A8461F`, `zand #E7DCC8`, `papier #F7F3EC`, `inkt #16211E`, `mist #5E6B66`. These may only be nudged to pass WCAG AA.
- Fonts: Fraunces (display) and Public Sans (body), self-hosted. No requests to third-party fonts or CDNs. The only external script allowed is Turnstile.
- No animation library. Reveal and timeline motion use CSS and IntersectionObserver, and are disabled under `prefers-reduced-motion`.
- The footer on every page says the company is fictional and the content is test data.
- No IP addresses are stored. Leads are not readable without `ADMIN_TOKEN`.
- Do not copy any real company's name, logo or copy.
- Commit after every task, with Conventional Commit messages.

## Review Focus

1. **Form submitted with JS disabled:** the visitor still ends up on the localized thank-you page with a reference number (a 303 redirect), and validation errors still show in their language. → Test in Task 3.
2. **Language switch on a page with a query string** (`/nl/bedankt?ref=HB-ABCDE`) or on the prefilled sell page: the visitor lands on the equivalent page *with the query preserved*. → Test in Task 1 (`alternate()`) and Task 3 (e2e).
3. **Dutch postcodes typed loosely** (`1234ab`, `1234 AB`, ` 1234AB `): these are accepted and normalized to `1234 AB`. Postcodes starting with 0, and non-NL formats, are rejected with a friendly message. → Test in Task 2.
4. **Submit failures** (Turnstile fails, D1 error, double tap): the button is disabled while sending, a localized error appears, and every typed value is kept. → Test in Task 3.
5. **Small phones and keyboard users:** no horizontal overflow at 320px on any page. The mobile menu opens with the keyboard, traps focus and closes on Esc. → Test in Task 8.

---

## File Structure

```
astro.config.mjs            i18n, sitemap, tailwind vite plugin, site URL
wrangler.toml               pages_build_output_dir="dist", d1 binding DB
db/schema.sql               leads table
functions/index.ts          GET / → 302 to /nl/ or /en/ (cookie hb_lang, then Accept-Language)
functions/api/lead.ts       POST lead
functions/api/leads.ts      GET latest 50 (Bearer ADMIN_TOKEN)
src/i18n/routes.ts          route map + helpers
src/i18n/ui.ts              global strings (nav, footer, form labels, errors)
src/i18n/pages/*.ts         per-page copy { nl, en }
src/lib/lead.ts             validateLead, makeRef, Lead type (shared by function + tests)
src/styles/global.css       @import tailwindcss, @theme tokens, fluid type, base
src/layouts/Base.astro      <head> (meta, hreflang, canonical, OG, favicons), Header, Footer
src/components/             Header, LangSwitch, MobileMenu, Footer, MobileCtaBar, Logo,
                            LeadForm, MiniForm, IsoStreet, Timeline, Faq, Section, Reveal
src/components/sections/    Home sections (Hero, Steps, WhySell, WhatWeBuy, Figures, Testimonials, FaqTeaser, FinalCta)
src/pages/nl/*.astro, src/pages/en/*.astro, src/pages/404.astro
public/brand/*, public/favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest
public/robots.txt, public/llms.txt, public/og/*.png
src/assets/photos/*         stock photos (credits in README)
tests/unit/*.test.ts        vitest
tests/e2e/*.spec.ts         playwright (webServer: wrangler pages dev dist)
BRAND.md, README.md
```

---

### Task 1: Scaffold, tokens, i18n routing, layout shell

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/styles/global.css`, `src/i18n/routes.ts`, `src/i18n/ui.ts`, `src/layouts/Base.astro`, `src/components/{Header,LangSwitch,MobileMenu,Footer,MobileCtaBar,Logo}.astro`, `functions/index.ts`, placeholder `src/pages/{nl,en}/index.astro`, `vitest.config.ts`
- Test: `tests/unit/routes.test.ts`

**Interfaces:**
- Produces:
  - `type Locale = 'nl' | 'en'`; `const locales: Locale[]`
  - `type RouteKey = 'home'|'how'|'buy'|'about'|'faq'|'sell'|'thanks'|'contact'|'privacy'|'brand'`
  - `routes: Record<RouteKey, Record<Locale, string>>`, with these exact values: home `/nl/`·`/en/`, how `/nl/hoe-het-werkt`·`/en/how-it-works`, buy `/nl/wat-wij-kopen`·`/en/what-we-buy`, about `/nl/over-ons`·`/en/about`, faq `/nl/veelgestelde-vragen`·`/en/faq`, sell `/nl/verkopen`·`/en/sell`, thanks `/nl/bedankt`·`/en/thank-you`, contact `/nl/contact`·`/en/contact`, privacy `/nl/privacy`·`/en/privacy`, brand `/nl/merk`·`/en/brand`
  - `path(key: RouteKey, locale: Locale): string`
  - `alternate(pathname: string, search?: string): Record<Locale, string> | null`. It ignores a trailing slash and returns null for unknown paths.
  - `localeFromPath(pathname: string): Locale`, defaulting to `'nl'`
  - `ui: { nl: UiStrings; en: UiStrings }`, where `UiStrings` is the type of the `nl` object and `en` is annotated with it so missing keys fail `astro check`. Also `t(locale: Locale): UiStrings`.
  - `Base.astro` props: `{ locale: Locale; routeKey: RouteKey | null; title: string; description: string; ogImage?: string }`
  - Tailwind theme colour names exactly as the token names in Global Constraints (`bg-polder`, `text-baksteen`, and so on). Font families are `font-display` and `font-sans`.
  - Cookie `hb_lang` (`nl`|`en`, path `/`, 1 year). LangSwitch sets it on click.

- [ ] **Step 1: Scaffold.** Run `npm create astro@latest . -- --template minimal --typescript strict --no-install --no-git`, then `npm i` and `npm i -D tailwindcss @tailwindcss/vite @astrojs/sitemap @astrojs/check typescript vitest @playwright/test wrangler @fontsource-variable/fraunces @fontsource-variable/public-sans`. Configure `astro.config.mjs` with `site: 'https://huurbaken.pages.dev'`, `i18n: { locales: ['nl','en'], defaultLocale: 'nl', routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false } }`, `trailingSlash: 'ignore'` and `build.format: 'directory'`.
- [ ] **Step 2: Write the failing test** in `tests/unit/routes.test.ts`:
  ```ts
  expect(path('how','en')).toBe('/en/how-it-works')
  expect(alternate('/nl/hoe-het-werkt/')).toEqual({ nl:'/nl/hoe-het-werkt', en:'/en/how-it-works' })
  expect(alternate('/nl/bedankt','?ref=HB-ABCDE')).toEqual({ nl:'/nl/bedankt?ref=HB-ABCDE', en:'/en/thank-you?ref=HB-ABCDE' })
  expect(alternate('/nl/')).toEqual({ nl:'/nl/', en:'/en/' })
  expect(alternate('/nope')).toBeNull()
  expect(localeFromPath('/en/faq')).toBe('en'); expect(localeFromPath('/')).toBe('nl')
  // every RouteKey has both locales, each starting with `/${locale}/`
  ```
- [ ] **Step 3: Run** `npx vitest run tests/unit/routes.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 4: Implement** `src/i18n/routes.ts` per the Interfaces block.
- [ ] **Step 5: Run** the test again. Expected: PASS.
- [ ] **Step 6: Build the shell.**
  - `global.css`: `@theme` tokens, `--font-display: 'Fraunces Variable'`, `--font-sans: 'Public Sans Variable'`, fluid heading sizes via `clamp()` (h1 2.25rem→4.5rem), `:focus-visible` ring in `baksteen`, and a `prefers-reduced-motion` reset.
  - `Base.astro`: head with canonical, `hreflang` nl/en/x-default (x-default points to the nl URL), OG tags, favicon links and the `site.webmanifest` link.
  - `Header`: logo, nav (how, buy, about, faq, contact), `LangSwitch` and the CTA to `sell`. The full nav shows from `lg`.
  - `MobileMenu`: a native `<dialog>` below `lg`, with the nav, LangSwitch and CTA. Esc closes it (native), and focus returns to the toggle.
  - `MobileCtaBar`: fixed to the bottom below `md`, appearing after the hero leaves the viewport (IntersectionObserver on `[data-hero]`), with `padding-bottom: env(safe-area-inset-bottom)`.
  - `Footer`: nav, contact, links to privacy and brand, and the fictional/test-data note.
  - `Logo`: temporary text wordmark until Task 6.
- [ ] **Step 7:** `functions/index.ts` `onRequestGet` returns a 302 to `/${hb_lang cookie || (Accept-Language starts with or contains 'nl' ? 'nl' : 'en' when en is first) || 'nl'}/`. Rule: if `hb_lang` is valid, use it; else if the first Accept-Language tag is `en*`, use `en`; else `nl`.
- [ ] **Step 8: Verify.** `npx astro check && npm run build` exits with 0. `npx wrangler pages dev dist` responds to `/` with a 302 to `/nl/`, and `curl -H 'Accept-Language: en-US' -I` returns `/en/`.
- [ ] **Step 9: Commit** with `feat: scaffold astro site with i18n routing and layout shell`.

---

### Task 2: Lead validation, D1 schema, API functions

**Files:**
- Create: `src/lib/lead.ts`, `db/schema.sql`, `wrangler.toml`, `functions/api/lead.ts`, `functions/api/leads.ts`
- Test: `tests/unit/lead.test.ts`

**Interfaces:**
- Consumes: `Locale` (Task 1).
- Produces:
  - `PROPERTY_TYPES = ['house','apartment','building','portfolio','mixed','other'] as const`, `RENTAL = ['full','partial'] as const`, `ROLES = ['owner','co-owner','representative'] as const` and `MOMENTS = ['morning','afternoon','evening'] as const`. The form option values are exactly these.
  - Field names (form `name` attributes = DB columns): `postcode, house_number, property_type, units, rental_status, value_range, name, email, phone, role, contact_moment, message, consent, website` (`website` is the honeypot), plus `cf-turnstile-response`.
  - `type Lead = { postcode: string; house_number: string; property_type; units: number; rental_status; value_range: string | null; name: string; email: string; phone: string; role; contact_moment; message: string | null }`
  - `validateLead(input: Record<string, string | undefined>, locale: Locale): { ok: true; data: Lead } | { ok: false; errors: Partial<Record<keyof Lead | 'consent', string>> }`. Error messages are localized.
  - `makeRef(): string`, matching `/^HB-[2-9A-HJ-NP-Z]{5}$/` (no 0/O/1/I).
  - `POST /api/lead`: accepts `application/x-www-form-urlencoded` or `multipart/form-data`, plus `locale` in a hidden field. With `Accept: application/json` it returns `200 {ok:true, ref}` or `422 {ok:false, errors}`, `403 {ok:false, errors:{form}}` on Turnstile failure, and `500 {ok:false, errors:{form}}` on a DB error. Otherwise it returns a 303 to `path('thanks',locale)+'?ref='+ref`, or a 303 back to `path('sell',locale)+'?error=1&'+the original fields` on failure. A filled honeypot gets a silent fake 303 success with no insert.
  - Env: `DB: D1Database`, `TURNSTILE_SECRET: string`, `ADMIN_TOKEN: string`.

- [ ] **Step 1: Write the failing tests** in `tests/unit/lead.test.ts`:
  ```ts
  const good = { postcode:' 1234ab ', house_number:'12a', property_type:'house', units:'1', rental_status:'full',
    name:'Jan Jansen', email:'jan@example.nl', phone:'+31 6 12345678', role:'owner', contact_moment:'morning', consent:'on' }
  expect(validateLead(good,'nl')).toMatchObject({ ok:true, data:{ postcode:'1234 AB', units:1, message:null } })
  for (const p of ['1234AB','1234 ab']) expect(validateLead({...good,postcode:p},'nl').ok).toBe(true)
  for (const p of ['0123 AB','12345','B-1000','']) expect(validateLead({...good,postcode:p},'nl')).toMatchObject({ ok:false, errors:{ postcode: expect.any(String) } })
  expect(validateLead({...good,email:'nope'},'en')).toMatchObject({ ok:false, errors:{ email: expect.stringMatching(/email/i) } })
  expect(validateLead({...good,consent:undefined},'nl')).toMatchObject({ ok:false, errors:{ consent: expect.any(String) } })
  expect(validateLead({...good,property_type:'castle'},'nl').ok).toBe(false)
  expect(validateLead({...good,units:'0'},'nl').ok).toBe(false); expect(validateLead({...good,units:'10001'},'nl').ok).toBe(false)
  expect(validateLead({...good,message:'x'.repeat(2001)},'nl').ok).toBe(false)
  expect(validateLead({...good,phone:'abc'},'nl').ok).toBe(false)
  expect(makeRef()).toMatch(/^HB-[2-9A-HJ-NP-Z]{5}$/)
  ```
- [ ] **Step 2: Run** `npx vitest run tests/unit/lead.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `src/lib/lead.ts`. The rules:
  - postcode: strip spaces, uppercase, then `/^[1-9]\d{3}[A-Z]{2}$/`, and format as `1234 AB`
  - house number: `/^\d{1,5}\s?[a-zA-Z0-9-]{0,6}$/`
  - phone: `/^\+?[\d\s()-]{8,20}$/`
  - email: a pragmatic regex, max 254 characters
  - name: 2–100 characters
  - units: integer 1–10000
  - message: ≤2000 characters
  - enums from the constants
  - everything trimmed
- [ ] **Step 4: Run** the tests. Expected: PASS.
- [ ] **Step 5:** `db/schema.sql`: `CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, ref TEXT UNIQUE NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')), locale TEXT NOT NULL, …Lead columns…, consent_at TEXT NOT NULL, user_agent TEXT)`. Then `wrangler.toml`: `name="huurbaken"`, `pages_build_output_dir="dist"`, `compatibility_date="2026-12-01"`, and `[[d1_databases]] binding="DB" database_name="huurbaken-leads" database_id=<from create>`.
- [ ] **Step 6:** Create the DB with `npx wrangler d1 create huurbaken-leads`. Put the id in `wrangler.toml`, then run `npx wrangler d1 execute huurbaken-leads --local --file db/schema.sql` and again with `--remote`.
- [ ] **Step 7: Implement** `functions/api/lead.ts`:
  1. Parse the form data.
  2. Honeypot check.
  3. `validateLead`.
  4. Turnstile verify: POST to `https://challenges.cloudflare.com/turnstile/v0/siteverify` with `secret` and `response`.
  5. Insert with a prepared statement. Retry `makeRef` once on a UNIQUE conflict.
  6. Respond per the Interfaces block.

  Then implement `functions/api/leads.ts`: a 401 unless `Authorization === 'Bearer '+ADMIN_TOKEN`, otherwise the latest 50 rows `ORDER BY id DESC`.
- [ ] **Step 8: Verify locally.** Create `.dev.vars` (gitignored) with `TURNSTILE_SECRET=1x0000000000000000000000000000000AA` and `ADMIN_TOKEN=dev`, run `npm run build && npx wrangler pages dev dist`, then:
  - a curl POST with the `good` fields, `cf-turnstile-response=XXXX.DUMMY.TOKEN.XXXX` and `Accept: application/json` returns `{"ok":true,"ref":"HB-…"}`
  - `curl -H 'Authorization: Bearer dev' /api/leads` lists the row
  - a POST without Accept JSON returns a 303 with `Location: /nl/bedankt?ref=…`
- [ ] **Step 9: Commit** with `feat: lead validation, D1 schema and lead API`.

---

### Task 3: Sell form, thank-you page, mini-form prefill, e2e tests

**Files:**
- Create: `src/components/LeadForm.astro` (markup + inline `<script>`), `src/components/MiniForm.astro`, `src/i18n/pages/sell.ts`, `src/i18n/pages/thanks.ts`, `src/pages/{nl/verkopen,en/sell,nl/bedankt,en/thank-you}.astro`, `playwright.config.ts`
- Test: `tests/e2e/lead.spec.ts`

**Interfaces:**
- Consumes: field names, enums, `/api/lead` contract (Task 2), `path`, `alternate`, `t` (Task 1).
- Produces: `<LeadForm locale />` and `<MiniForm locale />`. MiniForm is a GET to `path('sell',locale)` with `postcode`, `house_number` and `property_type`. LeadForm prefills from `Astro.url.searchParams` client-side, because the page is static: the inline script reads `location.search` and sets the values, and server-returned `?error=1` shows a generic localized error banner.

- [ ] **Step 1: Write the failing e2e tests** in `tests/e2e/lead.spec.ts`. The `playwright.config.ts` `webServer` is `npm run build && npx wrangler pages dev dist --port 8788`, with `baseURL http://localhost:8788` and projects for chromium desktop and `devices['iPhone 13']`.
  - `nl happy path`: go to `/nl/verkopen`, fill steps 1–3 (Turnstile test sitekey `1x00000000000000000000AA` auto-passes), submit. Expect URL `/nl/bedankt?ref=HB-` and the page text to contain the ref.
  - `en happy path`: the same on `/en/sell`, landing on `/en/thank-you`.
  - `no-JS submit` (`test.use({ javaScriptEnabled:false })`): all fields are visible as one long form. Submit and expect `/nl/bedankt?ref=HB-`.
  - `step validation`: on step 1 with postcode `12`, Next stays on step 1 and shows the postcode error in Dutch.
  - `keeps values on server error`: `page.route('**/api/lead', r => r.fulfill({ status:500, json:{ok:false,errors:{form:'x'}} }))`. Submit, expect a visible localized error, the name field still holding its value and the submit button enabled again.
  - `lang switch keeps query`: on `/nl/bedankt?ref=HB-ABCDE`, click EN and expect `/en/thank-you?ref=HB-ABCDE`.
  - `mini-form prefill`: on `/nl/`, fill the hero mini-form, submit, and expect `/nl/verkopen` step 1 with the postcode and type prefilled. *(Runs green after Task 4 adds the hero. Mark it `test.fixme` until then.)*
- [ ] **Step 2: Run** `npx playwright install chromium webkit && npx playwright test tests/e2e/lead.spec.ts`. Expected: FAIL (the pages don't exist).
- [ ] **Step 3: Implement LeadForm.**
  - Markup: `<form method="post" action="/api/lead">` with three `<fieldset data-step>` and a hidden `locale` field. The honeypot `website` sits inside a visually hidden, `aria-hidden` wrapper with `tabindex=-1`. The Turnstile widget `<div class="cf-turnstile" data-sitekey={import.meta.env.PUBLIC_TURNSTILE_SITEKEY}>` sits in step 3, with the script `https://challenges.cloudflare.com/turnstile/v0/api.js` loaded `async defer`.
  - Without JS, every fieldset shows. With JS, the `.js` class on `<html>` shows one step at a time, with a progress indicator "Stap 1 van 3".
  - Next validates the current step's fields: native `checkValidity()` plus the postcode pattern. Submit uses `fetch` with `Accept: application/json` and disables the button with "Bezig…". On 200 it sets `location = thanks + '?ref='`. On 422 it shows the errors per field and jumps to the first step with an error. On 403 or 500 it shows a banner error.
  - Fields: correct `type`, `inputmode`, `autocomplete` (`postal-code`, `name`, `email`, `tel`), labels tied to inputs, errors via `aria-describedby`. One column on phones and paired fields from `md`.
  - Thank-you page: shows the ref from `location.search` (sanitized to the ref pattern), "what happens next" in 3 steps, and a link home.
  - The Turnstile sitekey comes from `PUBLIC_TURNSTILE_SITEKEY`, with `.env` defaulting to the test key.
- [ ] **Step 4: Run** the e2e tests. Expected: all PASS except the `fixme`.
- [ ] **Step 5: Commit** with `feat: multi-step lead form, thank-you page and e2e tests`.

---

### Task 4: Home page and interactive isometric street

**Files:**
- Create: `src/components/IsoStreet.astro`, `src/components/Reveal.astro` (or a global `data-reveal` script in Base), `src/components/sections/{Hero,Steps,WhySell,WhatWeBuy,Figures,Testimonials,FaqTeaser,FinalCta}.astro`, `src/i18n/pages/home.ts`, and replace `src/pages/{nl,en}/index.astro`. Photos go in `src/assets/photos/`.
- Test: un-`fixme` the mini-form prefill test in `tests/e2e/lead.spec.ts`, and add `tests/e2e/iso-street.spec.ts`.

**Interfaces:**
- Consumes: `MiniForm` (Task 3), `t`, `path`.
- Produces: `<IsoStreet locale />`, an inline SVG with 5 buildings. Each is a `<g role="button" tabindex="0" data-type="house|apartment|building|portfolio|mixed" aria-label="…">`. Hover, focus or tap lifts the building (`translateY(-8px)`, 200ms), lights its beacon (the dot fills `baksteen` with a glow) and shows a localized label (type · units example · "huurders blijven" / "tenants stay"). Click or Enter dispatches `CustomEvent('hb:select-type', { detail: type, bubbles: true })`, which MiniForm listens for to set `property_type` and focus the postcode field. With reduced motion there is no lift, only the colour change.

- [ ] **Step 1: Write the failing test** in `tests/e2e/iso-street.spec.ts`: on `/nl/`, focus the building `[data-type="building"]`, press Enter and expect the mini-form `property_type` to have the value `building`. On iPhone 13, expect the mini-form's bounding box top to be < 812 (above the fold) and the hero h1 to be visible.
- [ ] **Step 2: Run** it. Expected: FAIL.
- [ ] **Step 3: Implement the home page** per spec §7 and §9.
  - Hero (`data-hero`): asymmetric. On phones, h1 then MiniForm then IsoStreet. From `lg`, two columns with the text and MiniForm on the left and IsoStreet with the "huurders blijven zitten" badge on the right.
  - Steps (3), WhySell (4 points: tenants stay, no viewings, firm offer fast, no agent fees), WhatWeBuy (5 cards linking to `buy`), Figures (`€140m`, `1,100+`, `5 working days`, all fictional), Testimonials (3, fictional), FaqTeaser (4 `<details>` + a link to `faq`), FinalCta.
  - Sections alternate `papier`, `zand`, `polder`.
  - Copy is honest, per spec §6 research: the offer reflects the rented state, with no "top price" claims.
  - Use `astro:assets` `<Image>`/`<Picture>` with AVIF/WebP, explicit sizes and `loading="lazy"` below the fold.
  - Add a `data-reveal` IntersectionObserver fade-up (CSS only, disabled for reduced motion).
- [ ] **Step 4: Run** `npx playwright test`. Expected: all PASS, including the mini-form prefill.
- [ ] **Step 5: Commit** with `feat: home page with interactive isometric street`.

---

### Task 5: First deploy (Cloudflare Pages ← GitHub)

**Files:**
- Modify: `wrangler.toml`, `.gitignore` (`.dev.vars`, `.env`, `dist`, `.wrangler`)

- [ ] **Step 1:** Create the Turnstile widget (Cloudflare dashboard → Turnstile, or the API) for the domains `huurbaken.pages.dev` and `localhost`. Record the sitekey.
- [ ] **Step 2: Push** with `git push origin main`.
- [ ] **Step 3: USER ACTION (about 2 min).** Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git, choose `intelQong/huurbaken-portfolio`, project name `huurbaken`. Build command `npm run build`, output `dist`. Set the env var `PUBLIC_TURNSTILE_SITEKEY=<sitekey>` and `NODE_VERSION=22`.
- [ ] **Step 4: Set secrets.** Run `npx wrangler pages secret put TURNSTILE_SECRET --project-name huurbaken` and the same for `ADMIN_TOKEN`, with a random value of at least 32 characters given to the user privately. Trigger a redeploy so they apply.
- [ ] **Step 5: Verify live.** On `https://huurbaken.pages.dev/`:
  - `/` redirects by language
  - submitting the NL form on a real phone returns a ref
  - `curl -H "Authorization: Bearer $ADMIN_TOKEN" https://huurbaken.pages.dev/api/leads` shows the lead
  - `/api/leads` without the token returns 401
- [ ] **Step 6: Commit** any config changes with `chore: cloudflare pages deploy config`.

---

### Task 6: Brand assets, BRAND.md, brand page

**Files:**
- Create: `public/brand/{huurbaken-logo.svg,huurbaken-logo-stacked.svg,huurbaken-mark.svg,huurbaken-logo-light.svg}`, `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/site.webmanifest`, `BRAND.md`, `src/i18n/pages/brand.ts`, `src/pages/{nl/merk,en/brand}.astro`
- Modify: `src/components/Logo.astro` (inline the real SVG)
- Test: `tests/e2e/pages.spec.ts` (created here, extended in Task 7)

- [ ] **Step 1: Draw the mark** per spec §6: a geometric gable (pitched roof plus walls) whose negative space forms an **H**, with a `baksteen` beacon dot at the apex. Use a 32×32 viewBox, whole-pixel geometry and no text in the mark. The wordmark is "Huurbaken" in Fraunces, with the text **converted to paths** so the SVG has no font dependency. Validate the mark at 16px by rendering the favicon in a browser tab.
- [ ] **Step 2: Rasterize** with `npx @resvg/resvg-js-cli` (or `sharp`) to make the PNG icons, and make the `.ico` with `npx png-to-ico`. Write `site.webmanifest` with `name`, `theme_color #1F3D36`, `background_color #F7F3EC` and the icons.
- [ ] **Step 3: Contrast check.** A Vitest test, `tests/unit/contrast.test.ts`, asserts a WCAG contrast of ≥4.5 for each of these text pairs: `inkt/papier`, `mist/papier`, `papier/polder`, `white/baksteen-600` (CTA text) and `inkt/zand`. Use a ≥3 threshold for `baksteen` on `papier` when it is used for large text or UI. Nudge the tokens in `global.css` until it passes, and use the final values everywhere.
- [ ] **Step 4: Write `BRAND.md`** and the `/nl/merk` and `/en/brand` page with the 9 sections from spec §6, "Brand guidelines deliverable". The page shows logo variants on light and dark with download links, the clear-space diagram, the minimum sizes, swatches (HEX + RGB), the type specimen and scale, the six don'ts as rendered examples, imagery rules and voice.
- [ ] **Step 5: Write the test** in `tests/e2e/pages.spec.ts`: `/en/brand` lists every hex token from `global.css`, and each `public/brand/*.svg` download link returns 200 with `image/svg+xml`. Run it and expect PASS.
- [ ] **Step 6: Commit** with `feat: huurbaken brand identity, assets and guidelines page`.

---

### Task 7: Remaining pages

**Files:**
- Create: `src/components/Timeline.astro`, `src/components/Faq.astro`, `src/i18n/pages/{how,buy,about,faq,contact,privacy}.ts`, the matching `src/pages/{nl,en}/*.astro`, `src/pages/404.astro`
- Test: extend `tests/e2e/pages.spec.ts`

- [ ] **Step 1: Write the failing test.** For every `RouteKey` × locale, the page returns 200 and has exactly one `h1`. Its `<link rel=alternate hreflang>` hrefs equal `alternate(path)`. Clicking the language switch lands on `alternate(path)[other]`. Separately, `/does-not-exist` returns 404 with both NL and EN text.
- [ ] **Step 2: Run** it. Expected: FAIL for the missing pages.
- [ ] **Step 3: Implement the pages** per spec §7.
  - `Timeline`: 5 steps, vertical below `xl` and horizontal from `xl`. An SVG connector line draws with `stroke-dashoffset` as the user scrolls (IntersectionObserver or scroll-driven CSS `animation-timeline: view()` with a static fallback). It shows fully drawn under reduced motion.
  - `Faq`: native `<details>`, about 12 Q&As, plus FAQPage JSON-LD.
  - The Contact page gets Organization JSON-LD and a static map image (no embedded map iframe).
  - Privacy covers exactly the fields collected in Task 2, the retention period, and that no IP is stored.
- [ ] **Step 4: Run** `npx playwright test`. Expected: PASS.
- [ ] **Step 5: Commit** with `feat: how-it-works, what-we-buy, about, faq, contact, privacy, 404`.

---

### Task 8: Responsive, accessibility and performance pass

**Files:**
- Create: `tests/e2e/responsive.spec.ts`, `scripts/screenshots.ts` (or a Playwright test tagged `@shots`)
- Modify: whatever the checks surface

- [ ] **Step 1: Write the test.** For every route × locale at widths 320, 375, 768 and 1440: `document.documentElement.scrollWidth <= window.innerWidth`. Mobile menu at 375: the toggle is reachable by Tab, Enter opens the dialog, focus is inside it, Esc closes it and focus returns to the toggle. All `button, a, input, select` elements in the header and form have a box of at least 44×44 at 375 (allow inline text links in paragraphs).
- [ ] **Step 2: Run** it. Fix any failures until it passes.
- [ ] **Step 3: Screenshots.** Capture every page at 375×812, 768×1024 and 1440×900 in both locales into `screenshots/` (gitignored). Review them by eye for broken layouts, orphaned headings and image crops, and fix what you find.
- [ ] **Step 4: Lighthouse.** Run `npx lighthouse https://huurbaken.pages.dev/nl/ --preset=perf --form-factor=mobile` (or `--only-categories=performance,accessibility,best-practices,seo`) on the home and sell pages in both locales. Every category must reach ≥95. Fix what it finds: image sizes, font preload for the display font only, CLS.
- [ ] **Step 5: Commit** with `fix: responsive, accessibility and performance pass`.

---

### Task 9: Sitemap, robots.txt, llms.txt, OG images, README, go public

**Files:**
- Modify: `astro.config.mjs` (sitemap with i18n)
- Create: `public/robots.txt`, `public/llms.txt`, `public/og/{nl,en}.png`, `README.md`
- Test: extend `tests/e2e/pages.spec.ts`

- [ ] **Step 1: Write the failing test.**
  - `/sitemap-index.xml` returns 200, and its child sitemap contains every route URL with `xhtml:link hreflang` alternates.
  - `/robots.txt` contains `Disallow: /api/` and `Sitemap: https://huurbaken.pages.dev/sitemap-index.xml`.
  - `/llms.txt` starts with `# Huurbaken` and links every NL and EN route.
  - The `og:image` of `/nl/` and `/en/` returns 200 `image/png`.
- [ ] **Step 2: Implement it.**
  - `@astrojs/sitemap` with `i18n: { defaultLocale: 'nl', locales: { nl: 'nl-NL', en: 'en' } }`, filtering out the thank-you pages.
  - `robots.txt`: allow all, `Disallow: /api/`, plus the Sitemap line.
  - `llms.txt` in llmstxt.org format: H1, a blockquote summary (what Huurbaken does, the fictional/test-data notice), then `## Nederlands` and `## English` sections listing the pages with one-line descriptions, and `## Brand` linking `/en/brand`.
  - OG images: 1200×630 PNGs (logo, headline per locale, `polder` background), made from an SVG with resvg. If short on time, use one shared image (spec §11c).
- [ ] **Step 3: Run** `npx playwright test`. Expected: all PASS.
- [ ] **Step 4: Write a professional `README.md`.** This is the last piece of work, done after everything else is final, because reviewers read it first. The look: a header with the logo, a one-line pitch, badges (live site, deploy status, Lighthouse scores) and a hero screenshot; then a table of contents, scannable tables, a small architecture diagram (Mermaid), and phone, tablet and desktop screenshots. Nothing in it is unverified: every number in it was measured. It covers:
  - the live link and repo link
  - **Brand**: links to the logo SVGs and favicon, the colour table with final hex codes, the font names, and a link to `/en/brand`
  - stack and architecture (a small diagram)
  - local dev: `npm i`, `.dev.vars`, `npm run build && npx wrangler pages dev dist`
  - tests
  - the lead API, and how to read leads
  - a responsive/Lighthouse summary
  - AI-tools usage notes
  - image credits with licences
  - the fictional-company notice
- [ ] **Step 5: Push and go public.** Push, confirm the live deploy, then run `gh repo edit intelQong/huurbaken-portfolio --visibility public --accept-visibility-change-consequences` (confirm with the user first). Do a final live smoke test: the form in both locales on a phone, and the language switch.
- [ ] **Step 6: Commit** with `docs: readme, sitemap, robots, llms.txt and og images`.
- [ ] **Step 7: Hand the user the submission email text:** the live link, repo link, logo files, colour codes and font names.
