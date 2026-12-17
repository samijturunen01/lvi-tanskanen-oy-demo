/**
 * Work samples: the company's own photos and captions from its Facebook page (2025–2026).
 * Descriptions repeat only what the company wrote; no invented customers or outcomes.
 */
import type { Photo, ServiceId } from './services'

export interface Work {
  id: string
  title: string
  service: ServiceId
  text: string
  photos: Photo[]
  /** Same view before and after: shown with the comparison slider. */
  beforeAfter?: { before: Photo; after: Photo }
}

export const works: Work[] = [
  {
    id: 'valurautaviemarit',
    title: 'Valurautaviemärit uusittiin muoviksi',
    service: 'putki',
    text: 'Vanhat valurautaviemärit uusittiin muovisiksi. Vanhaan viemäriin oli kertynyt tavaraa. Kohteeseen rakennettiin putkitöiden jälkeen vielä palokatkot.',
    photos: [],
    beforeAfter: {
      before: { name: 'viemari-ennen', alt: 'Vanhat valurautaviemärit kellarin katossa ennen uusimista' },
      after: { name: 'viemari-jalkeen', alt: 'Uudet muoviviemärit samassa kohdassa uusimisen jälkeen' },
    },
  },
  {
    id: 'lammityskattila',
    title: 'Vuoden 1980 lämmityskattila vaihtoon',
    service: 'ilp',
    text: 'Kesä on parasta aikaa lämmitysjärjestelmien huolloille ja vaihdoille. Tässä kohteessa vuonna 1980 asennettu lämmityskattila päivitettiin uuteen.',
    photos: [],
    beforeAfter: {
      before: { name: 'kattila-ennen', alt: 'Vanha oranssi lämmityskattila lämmönjakohuoneessa' },
      after: { name: 'kattila-jalkeen', alt: 'Uusi harmaa lämmityskattila samassa lämmönjakohuoneessa' },
    },
  },
  {
    id: 'nuohous',
    title: 'Ilmanvaihdon nuohous noin 15 vuoden tauon jälkeen',
    service: 'iv',
    text: 'Milloin asuntosi ilmanvaihto on viimeksi nuohottu? Tässä kanavassa nuohousväliä oli kertynyt noin 15 vuotta.',
    photos: [],
    beforeAfter: {
      before: { name: 'nuohous-ennen', alt: 'Pölyinen ilmanvaihtokanava ennen nuohousta' },
      after: { name: 'nuohous-jalkeen', alt: 'Sama ilmanvaihtokanava puhtaana nuohouksen jälkeen' },
    },
  },
  {
    id: 'tekninen-tila',
    title: 'Uudiskohteen tekninen tila ja maalämpökoneen kytkennät',
    service: 'uudis',
    text: 'Uudiskohteen tekninen tila ennen maalämpökoneen kytkentöjä ja kytkentöjen jälkeen.',
    photos: [
      { name: 'tekninen-ennen', alt: 'Keskeneräinen tekninen tila ennen kytkentöjä' },
      { name: 'tekninen-jalkeen', alt: 'Tekninen tila kytkentöjen jälkeen, putket ja jakotukit paikoillaan' },
    ],
  },
  {
    id: 'nousujohto',
    title: 'Vuotava sinkitty nousujohto vaihdettiin',
    service: 'putki',
    text: 'Vanha sinkitty ja vuotava nousujohto vaihdettiin uuteen muoviseen.',
    photos: [
      { name: 'nousujohto-ennen', alt: 'Kaivanto, jossa vanha vuotava nousujohto ja vettä' },
      { name: 'nousujohto-jalkeen', alt: 'Uusi muovinen nousujohto liitettynä kaivannossa' },
    ],
  },
  {
    id: 'suihkutilat',
    title: 'Uudiskohteen suihkutilat',
    service: 'kylpy',
    text: 'Uudiskohteen suihkutilat, suihkut sisäänrakennettuina: putkitus seinärunkoon ja valmis suihkuseinä.',
    photos: [
      { name: 'suihku-runko', alt: 'Suihkujen putket ja uppoasennusrungot seinärungossa' },
      { name: 'suihku-valmis', alt: 'Valmis laatoitettu suihkuseinä uppoasennetulla sekoittajalla' },
    ],
  },
  {
    id: 'seina-wc',
    title: 'Uudiskohteen seinä-WC',
    service: 'kylpy',
    text: 'Seinä-WC:n asennusteline ja putket – ja sama WC valmiina.',
    photos: [
      { name: 'wc-runko', alt: 'Seinä-WC:n asennusteline sekä vesi- ja viemäriputket' },
      { name: 'wc-valmis', alt: 'Valmis seinä-WC ja huuhtelupainike' },
    ],
  },
  {
    id: 'mokin-pesutilat',
    title: 'Pesutilat kesämökille',
    service: 'kylpy',
    text: 'Kesämökille rakennettiin pesutilat: suihku, lämminvesivaraaja ja WC.',
    photos: [
      { name: 'mokki-1', alt: 'Hirsimökin pesuhuone työn aikana' },
      { name: 'mokki-2', alt: 'Valmis mökin pesuhuone suihkukaapilla ja WC:llä' },
    ],
  },
  {
    id: 'ilmalampopumput',
    title: 'Ilmalämpöpumppujen asennuksia',
    service: 'ilp',
    text: 'Ulkoyksiköt maatelineille ja sisäyksiköt seinälle – uuteen kohteeseen tai vanhan pumpun tilalle.',
    photos: [
      { name: 'ilp-ulko-1', alt: 'Ilmalämpöpumpun ulkoyksikkö maatelineellä kuistin vieressä' },
      { name: 'ilp-sisa', alt: 'Seinään asennettu ilmalämpöpumpun sisäyksikkö' },
      { name: 'ilp-ulko-2', alt: 'Ulkoyksikkö katoksen alla talon seinustalla' },
      { name: 'ilp-pakettiauto', alt: 'Ilmalämpöpumppujen pakkauksia pakettiauton tavaratilassa' },
    ],
  },
  {
    id: 'kasvihuone',
    title: 'Kasvihuoneen ilmanvaihto ja lämmitys',
    service: 'iv',
    text: 'Ilmanvaihto ja lämmitys asennettiin kasvihuoneeseen.',
    photos: [{ name: 'kasvihuone', alt: 'Kasvihuoneen ilmanvaihtokanavat ja lämmityslaitteet' }],
  },
  {
    id: 'uudis-perustus',
    title: 'Uudiskohteen putket perustusvaiheessa',
    service: 'uudis',
    text: 'Viemärit sekä lattialämmitys- ja vesiputket asennetaan ennen valua.',
    photos: [
      { name: 'uudis-viemarit', alt: 'Viemäriputket perustuksen sisällä' },
      { name: 'uudis-lattia-1', alt: 'Vesiputket ja viemärien nousut eristelevyjen päällä' },
      { name: 'uudis-lattia-2', alt: 'Putkien ja kaapelien nousut uudiskohteen perustuksessa' },
      { name: 'uudis-lattia-3', alt: 'Lattialämmitys- ja vesiputkien nousut, kaivinkone taustalla' },
    ],
  },
  {
    id: 'uudis-asennukset',
    title: 'Uudiskohteen asennuksia',
    service: 'uudis',
    text: 'LVI-asennukset käynnissä avarassa uudiskohteessa.',
    photos: [{ name: 'uudis-asennukset', alt: 'Uudiskohteen sisätila, LVI-asennukset käynnissä' }],
  },
  {
    id: 'vesimittari',
    title: 'Vesijohdot ja vesimittari',
    service: 'putki',
    text: 'Kupariset vesijohdot ja vesimittarin liitännät.',
    photos: [
      { name: 'kupari-1', alt: 'Kupariset vesijohdot ja vesimittari katonrajassa' },
      { name: 'kupari-2', alt: 'Kupariputket ja vesimittari kodinhoitohuoneen nurkassa' },
    ],
  },
]
