# Huurbaken: website

Bilingual (Dutch / English) marketing site for **Huurbaken**, a fictional German company (Huurbaken GmbH, Düsseldorf) that buys rented homes and buildings directly from their owners in the Netherlands and Germany.

**Primary goal:** property owners leave their details so Huurbaken can contact them. Every page leads to a lead form.

- **Live site:** _add the Netlify URL here after deploying_
- **Stack:** [Astro 7](https://astro.build) (static output), vanilla TypeScript, plain CSS. No UI framework, about 6 KB of JS per page.
- **Hosting:** Netlify (HTTPS, and Netlify Forms to collect the leads)

> Demo project: all company details, people, figures, addresses and reviews are test data, and the site says so in its footer.

---

## The brief

> Build the complete website for Huurbaken, a fictional German company that buys rented homes and buildings directly from their owners.
> **Primary website goal:** property owners leave their details so Huurbaken can contact them.

## Requirements checklist

| # | Requirement | Status | How it is met |
| --- | --- | --- | --- |
| 1 | Complete website for Huurbaken | ✅ | 9 pages per language plus a bilingual 404 (see [Pages](#pages-all-in-nl-and-en-with-translated-slugs)) |
| 2 | **Primary goal:** owners leave their details | ✅ | Quick lead form in the home hero, a 3-step form on the sell page, a CTA on every page, a sticky mobile CTA bar and a thank-you page. Leads are collected by Netlify Forms (see [Lead capture](#lead-capture)). |
| 3 | Time limit: 24 hours | ✅ | Built within the window |
| 4 | Work alone (AI tools allowed) | ✅ | Built solo, with AI assistance (Claude Code) |
| 5 | Open-source libraries / free stock photos only | ✅ | Astro (MIT), Fontsource fonts (SIL OFL). No stock photos: all illustrations are original SVGs made for this project. |
| 6 | Don't copy an existing website, name, logo or copy | ✅ | Original design, logo, illustrations and copy |
| 7 | Bilingual: Dutch **and** English | ✅ | Every page in NL and EN, with translated slugs (`/hoe-het-werkt/` ↔ `/en/how-it-works/`) |
| 8 | Working language switch | ✅ | NL/EN toggle in the header goes to the same page in the other language and remembers the choice. `hreflang` alternates and a bilingual sitemap are included. |
| 9 | Test data only | ✅ | Fictional company, people, figures, addresses (`Musterstraße`), phone number and `.example` email. A demo notice appears in the footer and on the thank-you page. |
| 10 | Choose pages, content, tech stack and hosting | ✅ | Astro static site on Netlify, with content written for property owners |
| 11 | Fully responsive (phone, tablet, desktop) | ✅ | Tested at 320, 390, 768, 1024 and 1440 px with no horizontal overflow, plus a mobile menu and mobile CTA bar |
| 12 | Live **HTTPS** link | ⏳ | Deploy to Netlify (HTTPS is automatic). See [Deploying](#deploying-netlify). **Live URL:** _to be added_ |
| 13 | **Git repository** | ⏳ | Local git repo on `main`. **Repository URL:** _to be added after pushing to GitHub_ |
| 14 | Design the Huurbaken logo (**SVG + favicon**) | ✅ | [`brand/`](brand/): horizontal, white, stacked and mark-only SVGs, plus `favicon.svg`, `favicon.ico` and touch icons |
| 15 | Colours that fit a company buying rented property | ✅ | Harbour Navy `#0E2B3A`, Beacon Amber `#F0A23B`, Quay Teal `#2E6E68`, Sandstone `#F5EFE4`, Brick `#B5553C`, Ink `#14212B` (see [Colours](#colours)) |
| 16 | Fonts that fit the brand | ✅ | **Fraunces** (headings), **Inter** (body), self-hosted (see [Typography](#typography)) |
| 17 | Provide logo files, colour codes and font names | ✅ | This README and the [`brand/`](brand/) folder |

### Submission summary

- **Live HTTPS link:** _to be added_
- **Git repository:** _to be added_
- **Logo files:** [`brand/huurbaken-logo.svg`](brand/huurbaken-logo.svg), [`brand/favicon.svg`](brand/favicon.svg), [`brand/favicon.ico`](brand/favicon.ico) (more variants in [`brand/`](brand/))
- **Colours:** `#0E2B3A` · `#F0A23B` · `#2E6E68` · `#F5EFE4` · `#B5553C` · `#14212B`
- **Fonts:** Fraunces (headings) and Inter (body text)

---

## Brand identity

### Logo

The name combines *huur* (rent) and *baken* (beacon). The mark is a house whose roof sends out beacon light, with a lit amber doorway: a fixed, trustworthy point for owners, and a home that stays lived in.

| File | Use |
| --- | --- |
| [`brand/huurbaken-logo.svg`](brand/huurbaken-logo.svg) | Primary horizontal logo (navy and amber, for light backgrounds) |
| [`brand/huurbaken-logo-white.svg`](brand/huurbaken-logo-white.svg) | Horizontal logo for dark backgrounds |
| [`brand/huurbaken-logo-stacked.svg`](brand/huurbaken-logo-stacked.svg) | Stacked version |
| [`brand/huurbaken-mark.svg`](brand/huurbaken-mark.svg) | Mark only |
| [`brand/favicon.svg`](brand/favicon.svg) | Favicon (SVG) |
| [`brand/favicon.ico`](brand/favicon.ico) | Favicon (ICO: 16, 32 and 48 px) |
| [`brand/apple-touch-icon.png`](brand/apple-touch-icon.png), [`icon-192.png`](brand/icon-192.png), [`icon-512.png`](brand/icon-512.png) | App and touch icons |

The wordmark is converted to outlined paths, so the SVGs render the same everywhere without the font installed. All assets, including the social share images `public/og-nl.png` and `public/og-en.png`, are generated by [`scripts/build-brand.mjs`](scripts/build-brand.mjs) (`npm run brand`).

### Colours

| Name | Hex | Role |
| --- | --- | --- |
| **Harbour Navy** (Diepzee) | `#0E2B3A` | Primary: logo, headings, dark sections. Reads as trust and stability. |
| **Beacon Amber** (Baken) | `#F0A23B` | Accent: calls to action, the beacon light, lit windows. Warm and optimistic. |
| **Quay Teal** (Kade) | `#2E6E68` | Secondary: links, checkmarks, focus and success states |
| **Sandstone** (Zandsteen) | `#F5EFE4` | Page background. Warmer and more "home" than pure white. |
| **Brick** (Baksteen) | `#B5553C` | Illustration accent (roofs, awnings) |
| **Ink** | `#14212B` | Body text |

Supporting tints: Amber Soft `#FBE6C4`, Quay Soft `#DCEBE8`, Sand Deep `#EBE2D2`, Muted text `#55636D`.

Contrast: amber CTAs carry navy text (about 7:1), and body text on sandstone is above 14:1.

### Typography

- **Fraunces** (headings): a variable serif with an optical-size axis. It is solid and established, but warmer than a bank serif. That suits a buyer of homes.
- **Inter** (body and UI): a highly legible sans for forms and long text.

Both are open source (SIL OFL) and **self-hosted** via Fontsource. The site makes no calls to Google Fonts, which matters for GDPR compliance in Germany.

---

## Pages (all in NL and EN, with translated slugs)

| Page | NL | EN |
| --- | --- | --- |
| Home (hero lead form, benefits, process, what we buy, rent-multiple estimator, reviews, FAQ) | `/` | `/en/` |
| How it works (timeline, documents checklist, comparison with an estate agent) | `/hoe-het-werkt/` | `/en/how-it-works/` |
| What we buy (property types, acquisition criteria) | `/wat-wij-kopen/` | `/en/what-we-buy/` |
| About us | `/over-ons/` | `/en/about-us/` |
| FAQ (with FAQPage structured data) | `/veelgestelde-vragen/` | `/en/faq/` |
| **Sell your property** (3-step lead form) | `/woning-aanbieden/` | `/en/sell-your-property/` |
| Thank you | `/bedankt/` | `/en/thank-you/` |
| Privacy policy | `/privacy/` | `/en/privacy/` |
| Legal notice (Impressum, required in Germany) | `/colofon/` | `/en/legal-notice/` |
| 404 (bilingual) | | |

### Language switch

- The NL/EN toggle in the header goes to the **same page** in the other language (`/hoe-het-werkt/` ↔ `/en/how-it-works/`).
- An explicit choice is saved, so a returning visitor who picked English is sent from `/` to `/en/`.
- Every page carries `hreflang` alternates and a canonical URL, and `sitemap.xml` lists both languages.
- All copy lives in [`src/i18n/nl.ts`](src/i18n/nl.ts) and [`src/i18n/en.ts`](src/i18n/en.ts). The English dictionary is typed against the Dutch one, so a missing translation fails the type check (`npm run check`).

## Lead capture

- **Quick form** in the home hero: property type, postcode, city, name, phone or email, and consent. At least one of phone or email is required.
- **Three-step form** on the sell page: property, situation, contact, with a progress bar and validation per step.
- The estimator and the "what we buy" cards prefill the form (`?type=house&rent=1800`).
- Leads are stored in **Netlify Forms**, with a honeypot field for spam. Set the environment variable `PUBLIC_FORM_ENDPOINT` to post to another backend instead (for example Formspree).
- **Progressive enhancement:** without JavaScript the forms still post natively and land on the thank-you page.
- On `localhost`, submissions are logged to the browser console instead of being sent.
- On phones, a sticky "Get a free offer / call" bar appears, and hides while a form is on screen.

## Quality

- Responsive from 320 px phones to wide desktop, tested at 320, 390, 768, 1024 and 1440 px with no horizontal overflow.
- Lighthouse on the production build (home, mobile): Performance 100, Accessibility 100, Best Practices 100, SEO 100.
- Accessibility: semantic landmarks, a skip link, labelled fields with live error messages, focus styles and `prefers-reduced-motion` support.
- No tracking cookies. Security headers are set in `netlify.toml`.
- `npm run check` (astro check) reports 0 errors.

---

## Development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the build
npm run check      # type check (also catches missing translations)
npm run brand      # regenerate logo, favicons and OG images
```

### Project structure

```
brand/              logo + favicon deliverables
public/             favicons, OG images, manifest
scripts/            brand asset generator
src/i18n/           routes + NL/EN dictionaries
src/components/     Header, Footer, LeadForm, Estimator, Skyline, PropertyArt…
src/views/          one view per page, rendered for each language
src/pages/          thin route files (translated slugs) + sitemap/robots
src/styles/         design tokens + global styles
```

## Deploying (Netlify)

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and pick the repo. The build settings come from `netlify.toml` (`npm run build`, publish `dist`).
3. Under **Site configuration → Forms**, enable **form detection**, then redeploy once. The forms `lead-quick` and `lead-full` then appear under **Forms**. Add an email notification there to receive leads.
4. Netlify supplies `URL` at build time, which Astro uses for canonical URLs, hreflang tags and the sitemap.

## Credits

Logo, illustrations and copy were made for this project. The illustrations are original inline SVG: no stock images, so there are no licensing concerns. Fonts: Fraunces and Inter (SIL Open Font License).
