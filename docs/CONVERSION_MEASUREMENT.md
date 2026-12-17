# Conversion measurement – LVI Tanskanen Oy

No analytics, pixels or cookies are active in the demo. The starter's `track()` calls are in place
and do nothing until production analytics is selected, configured and consented to.

## Primary conversion metric

Qualified contacts for planned work: `phone_click` (044 972 2865), WhatsApp clicks
(`cta_click` label `whatsapp`) and `form_submit_success` of the quote form – counted together, then
confirmed against the owner's own record of real quote requests and jobs.

## Secondary metrics

| Event | Where | Meaning |
|---|---|---|
| `phone_click` with location `*_emergency` / `emergency_*` | On-call number links | Urgent calls (micro-conversion; the call itself goes to LVI-APU 24/7) |
| `cta_click` `pyyda_tarjous` | Hero, header, service pages, closing CTA | Interest in a quote |
| `service_interest` | Service selector on the home page | Which service is explored |
| `form_start`, `form_validation_error` | Quote form | Form friction |
| `email_click` | E-mail links | Contact by e-mail |
| `directions_click` | "Avaa Google Mapsissa" | Interest in location / reviews |
| `map_load` | Click-to-load service-area map | |

No personal data is sent with any event (the starter's sanitiser removes it). Clicks and form starts
are micro-conversions, not sales; real jobs and revenue are measured only from the owner's records.

## Baseline

No website exists, so there is no traffic baseline. No lab speed baseline was measured for the demo
(speed is covered by the starter's rules and `npm run check`). Useful baselines after launch: the
number of quote requests per month by channel (phone, WhatsApp, e-mail, form) for the first three
months, and Google Search Console impressions for service queries.

## Implementation requirements (production)

1. Customer decision on analytics (GA4 or a privacy-friendly alternative) and a consent banner.
2. `integrations.analytics.selected` + `ANALYTICS_ID`; consent UI designed in the site's style.
3. Google Search Console for the production domain; sitemap is generated automatically.
4. Update the Google Business Profile (business ID, website link).

## Future optimisation ideas

- Hero headline variants ("myös iltaisin" vs. "katselmus veloituksetta" first).
- Order of the CTAs on phones (call vs. WhatsApp vs. form).
- Whether the price teaser on the home page increases or decreases form starts.
- Which service pages produce requests, to decide which deserve more photos and FAQ.
