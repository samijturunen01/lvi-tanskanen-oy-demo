/**
 * Verified company facts beyond site.business (sources: docs/CONTENT_SOURCES.md).
 * Pure data – also imported by the route registry, so no build constants here.
 */

/** LVI-APU 24/7: the shared on-call number of LVI Tanskanen, LVI Kuivalainen and Lvi-Palvelu Hartwik (Facebook 12.9.2026). */
export const emergency = {
  phone: '040 668 7237',
  name: 'LVI-APU 24/7',
  partners: ['LVI Tanskanen', 'LVI Kuivalainen', 'Lvi-Palvelu Hartwik'],
  /** Situations the company itself lists on its LVI-APU 24/7 post. */
  situations: [
    { title: 'Talo kylmenee', text: 'Lämmityslaite on häiriötilassa tai lämmitys ei toimi.' },
    { title: 'Putki vuotaa', text: 'Putki vuotaa tai huomaat vesivahingon alun.' },
    { title: 'Putket jäätyneet', text: 'Vesi ei tule, koska putket ovat päässeet jäätymään.' },
    { title: 'Viemäri tukossa', text: 'Viemäri ei vedä tai se on kokonaan tukossa.' },
  ],
} as const

export const owner = {
  name: 'Simo Tanskanen',
  /** "Minulla on yli 10 vuoden kokemus LVI-alan suuremmista ja pienemmistä töistä." (Facebook 10.5.2025) */
  experience: 'yli 10 vuoden kokemus',
} as const

export const links = {
  facebook: 'https://www.facebook.com/LVI.Tanskanen',
  facebookReviews: 'https://www.facebook.com/LVI.Tanskanen/reviews',
  whatsapp: 'https://wa.me/358449722865',
  googleListing: 'https://www.google.com/maps/place/?q=place_id:ChIJWc3G_DVMoA4RpzR0KbExMKI',
  googleReviews: 'https://search.google.com/local/reviews?placeid=ChIJWc3G_DVMoA4RpzR0KbExMKI',
  /** Service-area map (no street address: the company works at the customer's site). */
  areaMapEmbed: 'https://maps.google.com/maps?q=Joensuu%2C%20Pohjois-Karjala&z=8&output=embed',
} as const

/** Google Business Profile, checked 17.12.2026. The reviews carry stars only, no text. */
export const googleRating = { rating: '5,0', count: 5, checked: '17.12.2026' } as const

/** Facebook recommendations, quoted word for word (checked 17.12.2026). */
export const recommendations = [
  {
    name: 'Taina H.',
    date: '11.6.2025',
    text: 'Ilmanvaihdon nuohous ja huolto nopealla aikataululla. Sovitut asiat hoitu sovitusti. Hyvä palvelu ja nopea vastaus viesteihin. Suosittelen',
  },
  {
    name: 'Markus K.',
    date: '18.11.2025',
    text: 'Silppuavan wc-istuimen ja pesualtaan asennus putkitöineen kellariin. Nopealla aikataululla hyvää jälkeä, suosittelen.',
  },
] as const

/** Price list published on Facebook 7.5.2026. Prices include VAT 25.5 %. */
export const prices = {
  published: '7.5.2026',
  vat: 'Hinnat sisältävät arvonlisäveron 25,5 %.',
  work: [
    { label: 'Tuntiveloitus', price: '59,61 €', unit: '/ h' },
    { label: 'Kilometrikertakorvaus', note: '10 km säteellä Joensuun keskustasta', price: '18,83 €', unit: '/ käynti' },
    { label: 'Kilometrikorvaus', note: '10 km ylittävältä osalta', price: '0,94 €', unit: '/ km' },
  ],
  emergency: [
    { label: 'Päivystyslähtö ja ensimmäinen tunti', price: '197,66 €', unit: '/ käynti' },
    { label: 'Päivystystyö', note: 'ensimmäisen tunnin jälkeen', price: '97,26 €', unit: '/ h' },
  ],
} as const
