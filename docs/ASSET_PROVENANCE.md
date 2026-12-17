# Asset provenance – LVI Tanskanen Oy

All photographs are the company's own, posted by **LVI Tanskanen Oy on its own Facebook page**
(https://www.facebook.com/LVI.Tanskanen), collected 17.12.2026 with the starter's photo collector.
Authorised for the demo by the owner of Hades Design (Prompt §8 "Image and logo usage
authorization"). No stock photos, no AI-generated or AI-enlarged images. Raw downloads stay in the
git-ignored `source-assets/facebook-raw/` and `source-assets/google-raw/`.

Facebook photo URLs below are `https://www.facebook.com/photo/?fbid=<id>`.

## Logo and brand assets

| Local file | Source | Notes |
|---|---|---|
| `source-assets/original/google/logo-google-business-profile.png` | Google Business Profile photo uploaded by the business (`bizbuilder:gmb_onboarding_web`, 16.6.2026), downloaded at full size (1920 × 1080) | Authentic logo; same artwork as the Facebook cover image |
| `public/brand/logo.svg`, `logo-light.svg`, `logo-full.svg`, `lvi-mark.svg` | Traced from the file above with `npm run brand:trace` (potrace), three colour/part traces combined, optimised with svgo (precision 1) | Shapes untouched; "light" = wordmark in white for dark backgrounds; `logo-full` includes the brush-lettered phone number |
| `public/brand/brush.svg` | Traced from the foot of the "L" in the logo (region 688,392,145,58) | The recurring brush-stroke motif |
| `public/favicon.svg` | `npm run brand:assets` – the orange "LVI" on the dark post colour | |
| `public/og.jpg` | `npm run brand:assets` – light logo on #141110 + photo `simo` | Share image |

## Photographs

| Image name (`images.config.mjs`) | Local original | Facebook fbid | Description | Edits |
|---|---|---|---|---|
| simo | `facebook/simo-tanskanen-pakettiauto.jpg` | 122100484892865872 | Simo Tanskanen next to the old van | none |
| pakettiauto-vanha | `facebook/vanha-pakettiauto-putkimies-myos-iltaisin.jpg` | 122100484868865872 | Old van, lettering "Putkimies myös iltaisin"; no plate visible | none |
| pakettiauto-uusi | `facebook/uusi-pakettiauto-rannalla.jpg` | 122176790096865872 | New van with logo, Simo (640 × 480 only) | none; no plate visible |
| ilp-pakettiauto | `facebook/ilmalampopumput-pakettiautossa.jpg` | 122154133184865872 | Heat pump boxes in the van | crop (no plate in frame) |
| uudis-lattia-1 | `facebook/uudiskohde-lattiaputket-1.jpg` | 122137386086865872 | New build, pipes before casting | none |
| uudis-viemarit | `facebook/uudiskohde-viemarit-perustus.jpg` | 122137386032865872 | Drains in the foundation | none |
| uudis-lattia-2 | `facebook/uudiskohde-lattiaputket-2.jpg` | 122137385984865872 | New build, pipes; a car in the background | **licence plate blurred** (region 636,478–708,516) |
| uudis-lattia-3 | `facebook/uudiskohde-lattiaputket-3.jpg` | 122137385930865872 | New build, pipes, excavator | none |
| kupari-1, kupari-2 | `facebook/kupariputket-vesimittari-1/2.jpg` | 122122716296865872, 122122716212865872 | Copper pipes and water meter | none |
| kasvihuone | `facebook/kooste-kasvihuone-ilmanvaihto-lammitys.jpg` | 122174389028865872 | Greenhouse ventilation and heating (collage post) | cropped out of the collage |
| sailio | `facebook/kooste-sailion-huolto.jpg` | 122174389022865872 | Simo working inside a tank ("Kiitoksia hyvin alkaneesta vuodesta 2026!") | cropped |
| tekninen-ennen/-jalkeen | `facebook/kooste-tekninen-tila-maalampo.jpg` | 122174388980865872 | Technical room before/after ground-source heat pump connections | cropped (2 photos) |
| viemari-ennen/-jalkeen | `facebook/kooste-valurautaviemarit-muoviksi.jpg` | 122174388866865872 | Cast-iron drains → plastic | cropped (2 photos) |
| nousujohto-ennen/-jalkeen | `facebook/kooste-nousujohdon-vaihto.jpg` | 122174388848865872 | Leaking galvanised riser replaced | cropped |
| mokki-1/-2 | `facebook/kooste-mokin-pesutilat.jpg` | 122174388812865872 | Cottage washroom | cropped |
| suihku-runko/-valmis | `facebook/kooste-uudiskohteen-suihkutilat.jpg` | 122174388716865872 | New-build showers, built-in | cropped |
| wc-runko/-valmis | `facebook/kooste-uudiskohteen-seina-wc.jpg` | 122174388704865872 | Wall-hung WC | cropped |
| uudis-asennukset | `facebook/kooste-uudiskohteen-asennuksia.jpg` | 122174388692865872 | New-build installations | cropped |
| ilp-ulko-1 | `facebook/kooste-ilmalampopumppu-ulkoyksikko.jpg` | 122132992310865872 | Outdoor unit | cropped |
| ilp-sisa, ilp-ulko-2 | `facebook/kooste-ilmalampopumppu-sisa-ja-ulkoyksikko.jpg` | 122126222138865872 | Indoor and outdoor unit | cropped |
| kattila-ennen/-jalkeen | `facebook/kooste-lammityskattilan-vaihto.jpg` | 122124120728865872 | 1980 boiler replaced | cropped |
| nuohous-ennen/-jalkeen | `facebook/kooste-ilmanvaihdon-nuohous.jpg` | 122120821880865872 | Ventilation duct before/after cleaning | cropped |

Photos with people: only Simo Tanskanen himself (the owner). No customers, faces of third parties or
readable personal data in the published images (checked at 100 %).

## Not used

- Photos attached to Google reviews: none exist.
- Facebook graphics with prices of the expired autumn 2026 offer.
- Shared posts by other pages (Lykynlampi) – not the company's own.
- Third-party brand logos: none used (no brands named on the site).
