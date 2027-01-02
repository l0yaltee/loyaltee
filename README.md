# loyaltee

Websites for **Loyaltee** (the company) and **ilvolAI** (its first product), built with [Astro](https://astro.build) as a fully static site.

| Route    | Page                                   |
| -------- | -------------------------------------- |
| `/`      | Loyaltee company home                  |
| `/ilvol` | ilvolAI product page (download, plans) |
| `/ilvol/guides` | How-to guides index |
| `/ilvol/guides/<slug>` | One guide (e.g. `ringcentral`) |
| `/ilvol/privacy`, `/ilvol/terms` | Legal texts |

Every page also exists in Uzbek and Russian under `/uz/...` and `/ru/...` (see [Languages](#languages)).

## Develop

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # type-checks, then writes static files to dist/
pnpm preview    # serves dist/
```

Node 22+ and pnpm 11.

## Where things live

- `src/config.ts` — links and contact details shared by both pages: installer download URL, Microsoft Store URL, privacy/terms, email, Telegram, phone. **Edit these first.**
- `src/i18n/` — every word on both sites, one file per language (`en.ts`, `uz.ts`, `ru.ts`). See [Languages](#languages).
- `src/data/` — the numbers and visuals behind the pages (plan prices and minutes, field list, colours…), shared by every language.
- `src/pages/` — one file per page. Interactive bits (plan tabs, flow stops) are small inline scripts; there's no client framework.
- The download buttons look up the newest published release (`releaseManifest` in `src/config.ts`) in the browser and take the version label and installer link from it, so a release needs no change here.
- `src/content/legal/` — the Privacy Policy and Terms of Service, rendered at `/ilvol/privacy` and `/ilvol/terms`. The text is the published wording; change it only on purpose.
- `src/styles/` — one stylesheet per site. The two sites deliberately look different: Loyaltee is the pixel/hard-edge violet world, ilvolAI uses the app's glass design system.
- `src/layouts/Base.astro` — `<head>`, mobile menu, intro replay. Each site's intro animation plays once per browser session.

## Languages

English, Uzbek (Latin) and Russian. English keeps the unprefixed URLs; the others live under `/uz/` and `/ru/`. Pages are in `src/pages/[...locale]/`, generated once per language.

- **Text:** `src/i18n/en.ts` defines every string and its shape (`Dict`); `uz.ts` and `ru.ts` must match it, so a missing translation fails `pnpm build` instead of showing a blank. Change the wording in all three files together. Plan prices, minutes and the field count come from `src/data/ilvol.ts` and are passed into the sentences, so they cannot disagree between languages.
- **Switcher:** EN / UZ / RU in the header (in the menu on mobile). The pick is saved in `localStorage` (`site-lang`). An English page sends a visitor who picked Uzbek or Russian, or whose browser asks for one of them on a first visit, to the same page in that language. Links inside a language stay in it.
- **Guides:** a translation is `src/content/guides/<lang>/<slug>.md` with image paths one level up (`../assets/<slug>/...`). The IlvolAI app and RingCentral are in English, so button and menu names stay in English, in bold.
- **Legal texts:** English only for now. `/uz/ilvol/privacy` and friends show the English text under a note saying so. Add a reviewed translation as `src/content/legal/<lang>/<doc>.md` and it replaces the note.
- **Missing translation:** a guide or legal text without a translation falls back to English with a note; everything else is required by the type check.

## Adding a guide

A guide is one Markdown file; the index, the page, the table of contents and the nav links pick it up on their own.

1. Create `src/content/guides/<slug>.md`. The file name is the URL (`/ilvol/guides/<slug>`).
2. Frontmatter (see `src/content.config.ts`):
   ```yaml
   ---
   title: Connect RingCentral to IlvolAI
   description: One or two sentences, shown on the card and in search results.
   order: 1                 # lower comes first on the index
   updated: 2026-11-05      # shown as "Last updated"
   for: Dispatchers         # optional audience
   hero: ./assets/<slug>/hero.png
   heroAlt: Short description of the hero image
   ---
   ```
3. Put images in `src/content/guides/assets/<slug>/` and reference them with relative paths: `![alt](./assets/<slug>/01-step.png)`. They are optimised by `astro:assets` at build time. Use `##` headings for sections (they make the table of contents) and an ordered list for steps, with the screenshot indented under its step.
4. Callouts are blockquotes that start with a marker: `> [!WARNING] Optional title`, then the text on the next lines. Kinds: `NOTE`, `TIP`, `WARNING`. (Plugin: `src/plugins/callouts.mjs`.)

The "Still stuck?" footer uses `contact.telegram` from `src/config.ts`.

### Replacing the placeholder screenshots (RON-58)

The images in `src/content/guides/assets/ringcentral/` (`01-register-app` ... `06-ilvolai-connected`, plus `hero`) are placeholders. Save the real screenshot under the **same file name** (PNG, about 1280px wide, 16:9 looks best) and nothing else needs to change. **Blur the Client ID, Client Secret and JWT first** (and phone numbers); never commit a screenshot that shows them.

## Testimonials and social proof (RON-105)

The ilvolAI page has a testimonial section (`src/components/Testimonials.astro`) that renders nothing until `src/data/socialProof.ts` has entries, so there is never an empty heading or a placeholder quote.

- Quotes come only from the desktop app: a dispatcher ticks the separate "You may quote me" box when sending feedback, and staff approve it in Staff panel -> Feedback. "Copy for website" there copies the entry for `testimonials`, with the credit the author chose and the `consentId` it rests on. Paste it as is; never edit the words.
- A quote is shown untranslated on the English, Uzbek and Russian pages; only the section heading around it is translated (`ilvol.proof` in `src/i18n/`). Set `lang` on the entry (`'uz'`, `'ru'`, `'en'`) to the language the quote is written in, so it is marked up correctly.
- A logo goes in `customerLogos` (file in `public/customers/`) only when that consent also has "You may also show our company logo" ticked.
- If someone withdraws, mark it withdrawn in the Staff panel and delete their entry here in the same day.
- No loads-captured counter or customer count until there is a production aggregate that leaves out staff, test and demo accounts and has a written definition.
- Plans carry no "Most popular" badge. `featured` only draws a plan a little stronger.

## Plans and prices

Plan prices, minutes, the Team seat minimum and which plans include RingCentral are not typed into this repo by hand. `src/data/plans.ts` reads them at build time from the app's public catalogue, `https://api.loyaltee.uz/functions/v1/plans` (served from `plan_limits` in l0yaltee/ilvol), so after a price change in the app, rebuild the site. The words on each plan card and in the Team section are in `src/i18n/` (`ilvol.plans`, `ilvol.team`), with the numbers passed in.

- **If the catalogue cannot be used** (no answer within 10 seconds, an error status such as today's 401, a row with a missing or wrong field, or a plan the page shows is missing), the build prints a `[plans]` warning and uses `src/data/plans.snapshot.json`, a copy of the catalogue kept in the repo. So a build never fails because the API is down, but it can show old prices; watch for the warning.
- **`PLANS_STRICT=1`** turns that warning into a build error, for a deploy that must not publish prices it could not confirm: `PLANS_STRICT=1 pnpm build`, or set it in the host's environment variables.
- **Refreshing the snapshot:** it has the same shape as the endpoint's answer, so `curl -s https://api.loyaltee.uz/functions/v1/plans > src/data/plans.snapshot.json` (once the endpoint is public) and commit it. A broken snapshot fails the build.
- **A new plan in the app** that the site has no words for is left off the page with a warning. To show it, add its id to `usedPlans` in `src/data/plans.ts`, its card in `src/data/ilvol.ts`, and its name in all three dictionaries.
- The plan list in the RingCentral guide (`src/content/guides/ringcentral.md` and its `uz/` and `ru/` copies) names Pro, Max and Team by hand; keep it in step with the catalogue.

## Mobile

The original designs were desktop canvases. On top of them:

- a hamburger menu under 1220px on both sites (the Russian and Uzbek nav and the language switcher need the width), with the language switcher inside it,
- the Loyaltee "flow" stops become a swipeable road, plans on ilvolAI become a swipeable row,
- the ilvolAI "message for driver" card sits under the app mock instead of hanging off the edge,
- hero type, spacing and button widths scale down to 320px with no horizontal scroll.

## Deploy

`dist/` is plain static files, so any static host works:

- **Vercel / Netlify / Cloudflare Pages:** build command `pnpm build`, output directory `dist`.
- Update `site` in `astro.config.mjs` to the production domain so canonical and OG URLs are correct.

## Still to fill in

- `contact.phone` — hidden until set.

## OpenAI product feed (ilvolAI)

The Stable Agentic Commerce product feed is generated as a gzip-compressed JSONL file at `/openai-products.jsonl.gz` when configured. If market/currency configuration is absent, the static build does not publish the feed route at all. It is generated from the same live plan catalogue as the pricing page, so monthly subscription prices and the Team Pro minimum-seat total stay aligned. Free and pay-as-you-go plans are intentionally excluded: the discovery feed requires a positive item price, and the current PAYG catalogue is a per-minute rate rather than a fixed purchasable item.

Before enabling the feed, confirm with OpenAI that the integration accepts the seller's country and UZS currency. The current shared upload documentation describes US-standard uploads and says additional markets require confirmation; do not assume Uzbekistan is enabled. Configure the deployment environment only after that confirmation:

- `OPENAI_COMMERCE_TARGET_COUNTRIES` — comma-separated, OpenAI-approved ISO country codes.
- `OPENAI_COMMERCE_STORE_COUNTRY` — the seller's store country, included in the target list.
- `OPENAI_COMMERCE_CURRENCY=UZS` — the feed currently uses the app's actual UZS catalogue prices; it will not relabel or silently convert them.
- `OPENAI_COMMERCE_DIGITAL_ENABLED=true` — set only after OpenAI confirms `is_digital` is enabled for this integration.

Until the required market and currency variables are configured, the build omits the feed file instead of publishing an incomplete or misleading feed. Checkout eligibility is not enabled by this feed; OpenAI requires a separate checkout integration.
