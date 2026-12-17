/**
 * PROJECT ROUTE REGISTRY – LVI Tanskanen Oy (Apollo). Pure data: Playwright and Node load it too.
 * Information architecture and customer journeys: docs/CONVERSION_STRATEGY.md.
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { generalFaq, services, type ServiceId } from './data/services'

const area = site.business.areaServed

const meta: Record<ServiceId, { title: string; description: string }> = {
  ilp: {
    title: 'Ilmalämpöpumpun asennus ja huolto Joensuussa',
    description:
      'Ilmalämpöpumpun asennus uuteen kohteeseen tai vanhan tilalle, huollot sekä lämmitysjärjestelmien syyshuollot ja kattilanvaihdot. Katselmus ja tarjous veloituksetta.',
  },
  putki: {
    title: 'Putkiremontit ja viemärisaneeraukset Joensuussa',
    description:
      'Käyttövesi-, lämpöjohto- ja viemärisaneeraukset, valurautaviemärit muoviksi ja vuotavien nousujohtojen vaihdot Pohjois-Karjalassa. LVI Tanskanen – kysy tarjous.',
  },
  kylpy: {
    title: 'Kylpyhuoneen putkityöt ja vesikalusteiden vaihdot',
    description:
      'Kylpyhuoneiden putkitus ja vesikalustus, hanojen, suihkujen ja WC-istuinten vaihdot, pesukoneiden liitännät ja mökkien pesutilat. Myös iltaisin ja viikonloppuisin.',
  },
  iv: {
    title: 'Ilmanvaihdon nuohous, säätö ja huolto',
    description:
      'Ilmanvaihtokanavien nuohous ja säätö, ilmanvaihdon ja kotilämmön huollot sekä ilmanvaihtosaneeraukset Joensuussa ja Pohjois-Karjalassa. Kysy tarjous.',
  },
  uudis: {
    title: 'Uudiskohteen LVI-asennukset alusta loppuun',
    description:
      'LVI- ja talotekniikka-asennukset omakotitaloihin ja uudiskohteisiin: perustusvaiheen viemärit, lattialämmitys, tekninen tila ja vesikalustus. LVI Tanskanen, Joensuu.',
  },
}

const serviceRoutes: RouteDef[] = services.map((s) => ({
  id: s.route,
  path: s.path,
  title: meta[s.id].title,
  breadcrumbLabel: s.name,
  description: meta[s.id].description,
  jsonLd: ({ url, siteUrl }) => [
    serviceJsonLd({ name: s.name, description: meta[s.id].description, url, siteUrl, areaServed: area }),
    faqJsonLd(s.faq),
  ],
}))

const routeList: RouteDef[] = [
  {
    id: 'home',
    path: '/',
    title: 'LVI-työt Joensuussa – myös iltaisin ja viikonloppuisin',
    description:
      'Kodin isot ja pienet LVI-työt Joensuussa ja Pohjois-Karjalassa: ilmalämpöpumput, putkiremontit, vesikalusteet ja ilmanvaihto. Katselmus ja tarjous veloituksetta.',
    nav: { label: 'Etusivu', order: 0 },
    jsonLd: () => [faqJsonLd(generalFaq)],
  },
  {
    id: 'services',
    path: '/palvelut',
    title: 'Palvelut – kodin isot ja pienet LVI-työt',
    breadcrumbLabel: 'Palvelut',
    description:
      'Ilmalämpöpumput ja lämmitys, putki- ja lämpöremontit, kylpyhuoneet ja pienasennukset, ilmanvaihdon nuohous sekä uudiskohteiden LVI-asennukset Pohjois-Karjalassa.',
    nav: { label: 'Palvelut', order: 10 },
  },
  ...serviceRoutes,
  {
    id: 'emergency',
    path: '/paivystys',
    title: 'LVI-päivystys 24/7 – putkivuodot ja lämmitysviat',
    breadcrumbLabel: 'Päivystys 24/7',
    description:
      'Putki vuotaa, talo kylmenee tai viemäri on tukossa? LVI-APU 24/7 päivystää Pohjois-Karjalassa joka päivä, myös pyhinä. Soita 040 668 7237.',
    nav: { label: 'Päivystys 24/7', order: 20 },
  },
  {
    id: 'prices',
    path: '/hinnasto',
    title: 'Hinnasto – tuntiveloitus, kilometrit ja päivystys',
    breadcrumbLabel: 'Hinnasto',
    description:
      'LVI Tanskasen hinnasto: tuntiveloitus 59,61 €/h, kilometrikorvaukset ja päivystystyöt. Hinnat sisältävät ALV:n. Katselmus ja tarjous veloituksetta.',
    nav: { label: 'Hinnasto', order: 30 },
    jsonLd: () => [faqJsonLd(generalFaq)],
  },
  {
    id: 'works',
    path: '/tyonaytteet',
    title: 'Työnäytteet – ennen ja jälkeen',
    breadcrumbLabel: 'Työnäytteet',
    description:
      'Katso LVI Tanskasen töitä: viemäriremontit, kattilanvaihto, ilmanvaihdon nuohous, kylpyhuoneet, ilmalämpöpumput ja uudiskohteiden asennukset.',
    nav: { label: 'Työnäytteet', order: 40 },
  },
  {
    id: 'company',
    path: '/yritys',
    title: 'Simo Tanskanen – LVI-asentaja Joensuusta',
    breadcrumbLabel: 'Yritys',
    description:
      'LVI Tanskanen Oy on Simo Tanskasen yritys. Yli 10 vuoden kokemus LVI-alan isommista ja pienemmistä töistä, joustavasti myös iltaisin ja viikonloppuisin.',
    nav: { label: 'Yritys', order: 50 },
  },
  {
    id: 'contact',
    path: '/yhteystiedot',
    title: 'Yhteystiedot ja tarjouspyyntö',
    breadcrumbLabel: 'Yhteystiedot',
    description:
      'Pyydä tarjous LVI Tanskaselta: puhelin ja WhatsApp 044 972 2865, simo.tanskanen@lvi-tanskanen.com. Päivystys 24/7: 040 668 7237. Toiminta-alue Pohjois-Karjala.',
    nav: { label: 'Yhteystiedot', order: 60 },
    jsonLd: () => [faqJsonLd(generalFaq)],
  },
  {
    id: 'privacy',
    path: '/tietosuojaseloste',
    title: 'Tietosuojaseloste',
    description: 'LVI Tanskanen Oy:n verkkosivuston tietosuojaseloste: mitä tietoja tarjouspyyntölomake käsittelee ja miten.',
  },
  {
    id: 'notFound',
    path: '/404',
    kind: 'notFound',
    title: 'Sivua ei löytynyt',
    description: 'Hakemaasi sivua ei löytynyt. Siirry etusivulle, palveluihin tai ota yhteyttä LVI Tanskaseen.',
  },
]

export const routes = defineRoutes(routeList, site)
