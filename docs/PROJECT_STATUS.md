# PROJECT STATUS – LVI Tanskanen Oy

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | LVI Tanskanen Oy (Y-tunnus 3618384-9), Joensuu – owner Simo Tanskanen |
| Original website | None (Facebook https://www.facebook.com/LVI.Tanskanen, Google Business Profile "LVI Tanskanen") |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/lvi-tanskanen-oy-demo |
| Live demo | https://samijturunen01.github.io/lvi-tanskanen-oy-demo/ |
| Starter | Hades Design Technical Starter v2.5.0, initialised 2026-12-17 |

## Project-specific requirements and user instructions

- "Read Prompt.md and follow all its instructions. Target company: LVI Tanskanen Oy, Tuulikinkatu 6 A,
  80260 Joensuu. Existing website: none, but they have Facebook. Build the Apollo package."
- No website → the customer report uses the "no website" column names (Prompt §3).
- The registered street address is not published (probable home; see docs/CONTENT_SOURCES.md).

## Conversion strategy

Primary goal: quote request / free inspection by phone 044 972 2865, WhatsApp or the form. Separate
urgent track: LVI-APU 24/7 040 668 7237. Segments: homeowners with planned work, urgent faults,
self-builders, cottage owners. Details: docs/CONVERSION_STRATEGY.md.

## Brand kit

- **Logo colours** (measured with `npm run brand:colors` from `source-assets/original/google/logo-google-business-profile.png`, the business's own Google upload, 1920 × 1080): orange **#F45A21** ("LVI"), black **#000000** ("Tanskanen" and the phone number). Designed for a light background → light site base.
- **Colour tokens** (`src/styles/index.css`):
  - `orange` #F45A21 – logo; primary buttons (black text, 5.9:1), brush motif, accents
  - `orange-deep` #B83D0E – derived from the logo orange for text/links on light (5.2:1)
  - `orange-soft` #FDE6DC – derived tint (hover preview, demo message)
  - `ink` #0E0B0A – logo black, tinted warm
  - `night` #141110 / `night-2` #201C1A – brand in the wild: the dark crumpled-paper posts (#080606–#1F1D1C measured in fb-023)
  - `yellow` #F7DD6A – brand in the wild: headings of the dark posts (measured) – päivystys, dark sections
  - `paper` #F7F4F1, `sand` #EFE9E4, `line` #E2D9D3, `muted` #5F5650, `fog` #C9BFB8 – neutrals tinted toward the logo orange
- **Fonts:** Barlow Condensed ExtraBold *Italic* for display – echoes the heavy, condensed, forward-leaning brush wordmark; Montserrat (variable) for body – the font of the company's own Facebook graphics.
- **Motif:** the dry brush stroke from the foot of the "L" in the logo (`public/brand/brush.svg`, traced) – headline underlines (`.brush-mark`), eyebrow marks, nav underline, rules, the signature moment. The wordmark's forward lean → skewed button plates and leaning photo frames (`.lean-frame`).
- **Brand in the wild:** white van with the full logo and number; older silver van lettered "LVI TANSKANEN · PUTKIMIES MYÖS ILTAISIN · 044 97 22 865 / SIMO"; Facebook graphics on light crumpled paper (logo colours) and dark crumpled paper with yellow headings and Montserrat text; Simo in black workwear.
- **Voice:** casual, first person singular ("Lasken mielelläni tarjouksen työllesi", "Palveluitani ovat"), greetings "Moro!", "Moikka!", "Kuulemiin!", addresses the customer with *sinä*. Slogans kept: "Katselmus ja tarjous veloituksetta. Kysy rohkeasti tarjous!", "Kaikki kodin isot ja pienet LVI-työt", "Putkimies myös iltaisin", "Monipuoliset LVI-työt Pohjois-Karjalan alueella".

## Creative direction

Concept **"Siveltimenveto"** (brush stroke): the logo's orange dry-brush stroke and forward lean on a
warm light base, with the company's own dark crumpled-paper post style for päivystys and the footer.

- Hero composition:
  - Material inventory: ~25 usable own photos, phone quality; raw photos 720–2048 px, many work photos only as ~500 px crops from collage posts; one good portrait of Simo (1921 × 2048); new van photo only 640 × 480. Proof = variety of jobs + the person.
  - Material in the hero: yes, in medium-size frames (not full-bleed).
  - Strongest material: variety of work and the owner himself.
  - Candidates: (A) text beside a collage – Simo + a finished shower + a heat pump outdoor unit; (B) full-bleed portrait of Simo with text over it; (C) typography-led hero with the phone number, photos in the next section.
  - Chosen: **A**. B lost: a single photo shows no variety of work, the portrait has no calm area for text and is 1921 px wide (would need enlargement; not done since A won on the strongest material, not on resolution). C lost: the material is good enough for the first screen and the person builds trust.
- Signature hero moment: the orange brush stroke paints itself under "myös iltaisin" (clip-path, 0.75 s), an orange leaning band sweeps once across the collage and the orange frame edge grows (CSS, `html.intro`, ends ≤ 1.5 s, `endIntro()`); reduced motion shows the final state. Sweep is `visibility:hidden` outside the animation.

## Current phase

Phase 14 – handover (deployed).

## Completed

- Research: PRH, Google Business Profile (extracted via the pb data request), Facebook (all posts, 36 photos, 2 recommendations).
- Brand kit, traced logo SVGs, brush motif, favicon, OG image, theme colour.
- Pages: Etusivu, Palvelut + 5 service pages, Päivystys 24/7, Hinnasto, Työnäytteet (filters, viewer, before/after sliders), Yritys, Yhteystiedot (form first, service-area map click-to-load), Tietosuojaseloste, 404.
- Service selector with mouse-only hover preview; before/after slider; quote form (demo transport); phone action bar.
- Docs: CONTENT_SOURCES, ASSET_PROVENANCE, IMAGE_REPLACEMENT_LIST, CONVERSION_STRATEGY, CONVERSION_MEASUREMENT, REDESIGN_IMPROVEMENTS (.md + .pdf, visually inspected).

## Remaining

- Customer confirmations (docs/CONTENT_SOURCES.md → "Details requiring customer confirmation").
- Production: domain, Apps Script, Turnstile (invisible), privacy retention, analytics decision.

## Design decisions

- No street address anywhere (probable home address; company hides it on Google). Map shows the service area.
- No live open status: the company has no fixed opening hours (Google: 24 h = on-call).
- No brand names / brand logos (Midea, Mitsubishi …) – avoids a logo row; can be added later.
- Expired autumn offer and the 2025 VAT-0 on-call prices not shown.
- Google reviews have no text → rating + count + date + link only; the two Facebook recommendations are quoted.

## Known issues

- Service-page and work-sample photos are crops from social media graphics (about 500 px wide) – fine in their small frames.

## Asset permissions

All images are the company's own (Facebook page and Google Business Profile upload), covered by the
user's authorisation in Prompt §8. One licence plate blurred (uudis-lattia-2). See docs/ASSET_PROVENANCE.md.

## Testing status

`npm run validate` (17.12.2026): lint ✓, typecheck ✓, unit 157/157 ✓, build ✓ (13 routes + 404),
check-dist 0 errors / 0 warnings ✓, check-secrets ✓, Playwright 148 passed, 8 skipped (device-specific
tests) ✓. Review shots inspected (desktop 1440 and phone 390, brand check, intro frames).

## Deployment status

Deployed 17.12.2026 by GitHub Actions (CI ✓, Deploy to GitHub Pages ✓). Pages source: GitHub Actions; `DEPLOY_ENABLED=true` set only on this repository. Live check: every route returns 200, robots `noindex, nofollow`; `LIVE_URL=https://samijturunen01.github.io npx playwright test --project=desktop --project=mobile` → 144 passed, 8 skipped.

## Next recommended action

Present the demo and the PDF report to the customer; collect the confirmations; then the production steps.
