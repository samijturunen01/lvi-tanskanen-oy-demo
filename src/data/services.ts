/**
 * Services of LVI Tanskanen – only what the company itself lists (Facebook posts 10.5.2025,
 * service graphics 2025–2026, Google Business Profile). Sources: docs/CONTENT_SOURCES.md.
 * Pure data: the route registry imports this file.
 */

export type ServiceId = 'ilp' | 'putki' | 'kylpy' | 'iv' | 'uudis'

/** Image names come from the generated manifest (npm run images), so a typo fails the type check. */
export type ImageName = keyof typeof import('./images.generated.json')

export interface Photo {
  name: ImageName
  alt: string
  caption?: string
}

export interface Faq {
  question: string
  answer: string
}

export interface Service {
  id: ServiceId
  route: string
  path: string
  /** Name in lists, menus and the form. */
  name: string
  /** Short label for the selector. */
  short: string
  /** One-line promise for cards and the selector. */
  summary: string
  /** The form's service value (src/forms.ts). */
  formValue: string
  /** What the customer typically needs – service page "Milloin kannattaa soittaa". */
  needs: string[]
  /** What the work covers (verified). */
  includes: string[]
  cover: Photo
  photos: Photo[]
  faq: Faq[]
}

export const services: Service[] = [
  {
    id: 'ilp',
    route: 'ilmalampopumput',
    path: '/palvelut/ilmalampopumput',
    name: 'Ilmalämpöpumput ja lämmitys',
    short: 'Ilmalämpöpumput',
    summary: 'Ilmalämpöpumpun asennus ja huolto sekä lämmitysjärjestelmien huollot ja vaihdot.',
    formValue: 'ilmalampopumppu',
    needs: [
      'Haluat pienentää lämmityskuluja tai saada viilennystä kesän helteille.',
      'Vanha ilmalämpöpumppu on tullut tiensä päähän ja tarvitset uuden tilalle.',
      'Maalämpö, kattila tai kaukolämpöpaketti kaipaa syyshuoltoa ennen pakkasia.',
      'Vanha lämmityskattila on palvellut vuosikymmeniä ja on vaihdon aika.',
    ],
    includes: [
      'Ilmalämpöpumppujen asennukset uusiin kohteisiin ja vanhan pumpun tilalle',
      'Vanhan pumpun purku ja kierrätys vaihdon yhteydessä',
      'Ilmalämpöpumppujen huollot',
      'Syyshuollot ja toiminnan tarkastukset: maalämpö, vesi-ilmalämpöpumput, keskuslämmityskattilat, kaukolämpöpaketit ja nestekiertoiset lämmitysjärjestelmät',
      'Lämmityskattiloiden vaihdot',
    ],
    cover: { name: 'ilp-ulko-1', alt: 'Asennettu ilmalämpöpumpun ulkoyksikkö maatelineellä punaisen talon kuistin vieressä' },
    photos: [
      { name: 'ilp-ulko-1', alt: 'Ilmalämpöpumpun ulkoyksikkö maatelineellä omakotitalon kuistin vieressä', caption: 'Ulkoyksikkö maatelineellä – soveltuu pieniin kohteisiin.' },
      { name: 'ilp-sisa', alt: 'Seinään asennettu ilmalämpöpumpun sisäyksikkö, näytössä 22 astetta', caption: 'Sisäyksikkö asennettuna.' },
      { name: 'ilp-ulko-2', alt: 'Ilmalämpöpumpun ulkoyksikkö maatelineellä katoksen alla talon seinustalla', caption: 'Ulkoyksikölle tehty suojakatos.' },
      { name: 'kattila-jalkeen', alt: 'Uusi lämmityskattila asennettuna lämmönjakohuoneeseen', caption: 'Vuonna 1980 asennettu kattila vaihdettiin uuteen.' },
    ],
    faq: [
      {
        question: 'Voiko ilmalämpöpumpun asentaa talvella?',
        answer:
          'Voi, ennen kovia pakkasia. Talvella maatelineen pohjan tasoitus vie lumen ja roudan takia enemmän työaikaa, eikä käyttöönottoa voi tehdä yli −10 asteen pakkasella, koska putkiston tyhjiöinti ei silloin onnistu täydellisesti.',
      },
      {
        question: 'Mitä asennukseen yleensä kuuluu?',
        answer:
          'Asennuspakettiin on kuulunut eristetyt kupariputket, kondenssivesiputki, välikaapeli ja asennuskuoret (enintään 5 metriä), maateline betonilaatoilla ja tärinänvaimentimilla, seinäläpiviennit, putkiston tyhjiöinti, toiminnan tarkastus, käytön opastus ja asennuspöytäkirja. Tarkka sisältö sovitaan tarjouksessa kohteen mukaan.',
      },
      {
        question: 'Kuuluuko sähkötyö asennukseen?',
        answer:
          'Sähkön syöttökaapelin tuominen sähkökeskukselta turvakytkimelle ei sisälly asennushintaan. Siitä saat tarjouksen Simon kautta, tai voit käyttää omaa sähkömiestäsi.',
      },
      {
        question: 'Mistä merkeistä voin valita?',
        answer:
          'Varastossa on ollut pumppuja valmiina heti asennettaviksi, ja tilaamalla saat myös muun mieleisesi merkin ja mallin. Kerro toiveesi tarjouspyynnössä.',
      },
    ],
  },
  {
    id: 'putki',
    route: 'putkiremontit',
    path: '/palvelut/putkiremontit',
    name: 'Putki- ja lämpöremontit',
    short: 'Putkiremontit',
    summary: 'Käyttövesi-, lämpöjohto- ja viemärisaneeraukset sekä vuotavien ja vanhojen putkien uusiminen.',
    formValue: 'putkiremontti',
    needs: [
      'Talossa on vielä sinkittyjä rautaputkia tai vanhoja valurautaviemäreitä.',
      'Kupariputkissa on pistesyöpymiä tai vesijohto vuotaa.',
      'Remontti on tulossa ja haluat uusia putket samalla kertaa.',
      'Lämpöjohdot tai lämmönjako kaipaavat uusimista.',
    ],
    includes: [
      'Käyttövesisaneeraukset',
      'Lämpö- ja lämpöjohtosaneeraukset',
      'Viemärien uusiminen, esimerkiksi valurautaviemärit muoviksi',
      'Vanhan sinkityn ja vuotavan nousujohdon vaihto uuteen muoviseen',
      'Putkiston korjaukset ja vuotojen korjaukset',
    ],
    cover: { name: 'viemari-jalkeen', alt: 'Uudet harmaat muoviviemärit kellarin katossa' },
    photos: [
      { name: 'viemari-ennen', alt: 'Vanhat valurautaviemärit kellarin katossa ennen uusimista', caption: 'Ennen: vanhat valurautaviemärit.' },
      { name: 'viemari-jalkeen', alt: 'Uudet harmaat muoviviemärit kellarin katossa uusimisen jälkeen', caption: 'Jälkeen: uudet muoviviemärit. Kohteeseen tehtiin vielä palokatkot.' },
      { name: 'nousujohto-ennen', alt: 'Kaivettu kuoppa, jossa vanha vuotava nousujohto', caption: 'Vanha sinkitty nousujohto vuoti.' },
      { name: 'nousujohto-jalkeen', alt: 'Uusi muovinen nousujohto liitettynä kaivannossa', caption: 'Tilalle uusi muovinen nousujohto.' },
      { name: 'kupari-2', alt: 'Kupariputket ja vesimittari kodinhoitohuoneen nurkassa', caption: 'Kupariputkien ja vesimittarin liitännät.' },
    ],
    faq: [
      {
        question: 'Kannattaako sinkkiputket uusia putkiremontin yhteydessä?',
        answer:
          'Kyllä. Sinkillä galvanoidut rautaputket ruostuvat sisältä päin ja voivat olla jopa paperin ohuita. Putkiremontti rajautuu valitettavan usein vesimittariin, vaikka syytä olisi uusia myös nousujohdon putki ja osat. Galvanoitua putkea käytettiin talousvedessä vielä 1990-luvulla.',
      },
      {
        question: 'Mitä pistesyöpymät ovat?',
        answer:
          'Pistesyöpymät ovat yleinen ongelma kupariputkissa, ja niitä syntyy eniten lämpimän veden kiertoon. Eräässä kohteessa metrin matkalla oli 11 pistesyöpymää, joista kaksi aktiivista – putket olivat vuodelta 1997.',
      },
      {
        question: 'Tehdäänkö viemäriremontissa myös palokatkot?',
        answer: 'Tarvittaessa. Esimerkiksi valurautaviemärien uusimiskohteeseen rakennettiin putkitöiden jälkeen vielä palokatkot. Kerro kohteesta tarjouspyynnössä, niin asia katsotaan katselmuksessa.',
      },
    ],
  },
  {
    id: 'kylpy',
    route: 'kylpyhuoneet',
    path: '/palvelut/kylpyhuoneet-ja-pienasennukset',
    name: 'Kylpyhuoneet ja pienasennukset',
    short: 'Kylpyhuoneet',
    summary: 'Kylpyhuoneiden putkitukset, vesikalusteiden vaihdot, pesukoneet ja mökkien pesutilat.',
    formValue: 'kylpyhuone',
    needs: [
      'Kylpyhuoneremontti on tulossa ja tarvitset putkimiehen.',
      'Hana, suihku tai WC-istuin pitää vaihtaa.',
      'Uusi pesukone tai astianpesukone pitää liittää.',
      'Mökille tai kellariin halutaan pesutilat tai WC.',
    ],
    includes: [
      'Kylpyhuoneiden putkitus ja vesikalustus remonttikohteissa',
      'Vesikalusteiden vaihdot: hanat, suihkut, suihkusekoittajat ja WC-istuimet',
      'Pesukoneiden ja astianpesukoneiden liitännät',
      'Seinä-WC:t ja uppoasennettavat suihkut',
      'Pesutilojen rakentaminen kesämökeille',
    ],
    cover: { name: 'suihku-valmis', alt: 'Valmis kylpyhuoneen suihkuseinä, jossa uppoasennettu suihkusekoittaja' },
    photos: [
      { name: 'suihku-runko', alt: 'Suihkujen vesiputket ja uppoasennusrungot seinärungossa ennen laatoitusta', caption: 'Uppoasennettavien suihkujen putkitus seinärunkoon.' },
      { name: 'suihku-valmis', alt: 'Valmis laatoitettu suihkuseinä, jossa uppoasennettu sekoittaja ja kattosuihku', caption: 'Sama suihkuseinä valmiina.' },
      { name: 'wc-runko', alt: 'Seinä-WC:n asennusteline, vesi- ja viemäriputket ennen seinän rakentamista', caption: 'Seinä-WC:n teline ja putket.' },
      { name: 'wc-valmis', alt: 'Valmis seinä-WC ja huuhtelupainike', caption: 'Valmis seinä-WC.' },
      { name: 'mokki-1', alt: 'Hirsimökin pesuhuone työn aikana, suihkuallas paikallaan', caption: 'Kesämökin pesutila työn aikana.' },
      { name: 'mokki-2', alt: 'Kesämökin valmis pesuhuone, jossa suihkukaappi, lämminvesivaraaja ja WC', caption: 'Valmis pesutila kesämökillä.' },
    ],
    faq: [
      {
        question: 'Teetkö myös pieniä töitä, kuten yhden hanan vaihdon?',
        answer: 'Teen. Kodin isot ja pienet LVI-työt kuuluvat samaan palveluun – vesikalusteen vaihto tai pesukoneen liitäntä on yhtä tervetullut työ kuin koko kylpyhuoneen putkitus.',
      },
      {
        question: 'Hoidatko koko kylpyhuoneremontin?',
        answer: 'Kylpyhuoneremonteissa hoidan kylpyhuoneen putkituksen ja vesikalustuksen. Kerro tarjouspyynnössä remontin laajuus ja aikataulu, niin sovitaan, mitkä LVI-työt tarvitaan.',
      },
      {
        question: 'Voiko kellariin asentaa WC:n, vaikka viemäri on korkeammalla?',
        answer: 'Kellariin on asennettu esimerkiksi silppuava WC-istuin ja pesuallas putkitöineen. Ratkaisu valitaan katselmuksessa kohteen mukaan.',
      },
    ],
  },
  {
    id: 'iv',
    route: 'ilmanvaihto',
    path: '/palvelut/ilmanvaihto',
    name: 'Ilmanvaihdon nuohous ja huolto',
    short: 'Ilmanvaihto',
    summary: 'Ilmanvaihtokanavien nuohous ja säätö, ilmanvaihdon huollot ja saneeraukset.',
    formValue: 'ilmanvaihto',
    needs: [
      'Et muista, milloin ilmanvaihto on viimeksi nuohottu.',
      'Sisäilma tuntuu tunkkaiselta tai venttiilit ovat pölyssä.',
      'Ilmanvaihtokone tai kotilämpö-järjestelmä kaipaa huoltoa.',
      'Ilmanvaihtoa uusitaan remontin yhteydessä.',
    ],
    includes: [
      'Ilmanvaihtokanavien nuohous',
      'Ilmanvaihdon säätö',
      'Ilmanvaihdon huollot, myös kotilämpö',
      'Ilmanvaihtosaneeraukset',
      'Ilmanvaihto- ja lämmitysasennukset myös erikoiskohteisiin, kuten kasvihuoneeseen',
    ],
    cover: { name: 'nuohous-jalkeen', alt: 'Puhdas ilmanvaihtokanava nuohouksen jälkeen' },
    photos: [
      { name: 'nuohous-ennen', alt: 'Pölyinen ilmanvaihtokanava ennen nuohousta', caption: 'Ennen: noin 15 vuoden nuohousväli.' },
      { name: 'nuohous-jalkeen', alt: 'Sama ilmanvaihtokanava puhtaana nuohouksen jälkeen', caption: 'Jälkeen: kanava nuohottuna.' },
      { name: 'kasvihuone', alt: 'Kasvihuoneen ilmanvaihtokanavat ja lämmityslaitteet asennettuina', caption: 'Kasvihuoneen ilmanvaihto ja lämmitys.' },
    ],
    faq: [
      {
        question: 'Kuinka usein ilmanvaihto pitäisi nuohota?',
        answer:
          'Jos et muista, milloin ilmanvaihto on viimeksi nuohottu, on hyvä hetki tarkistaa se. Kuvien kanavassa nuohousväliä oli kertynyt noin 15 vuotta. Katselmuksessa näet kanavien kunnon itse.',
      },
      {
        question: 'Voiko ilmanvaihdon säätää samalla kertaa?',
        answer: 'Voi. Ilmanvaihdon nuohous ja säätö kuuluvat palveluun – mainitse säätö tarjouspyynnössä, niin se huomioidaan samalla käynnillä.',
      },
    ],
  },
  {
    id: 'uudis',
    route: 'uudiskohteet',
    path: '/palvelut/uudiskohteet',
    name: 'Uudiskohteiden LVI-asennukset',
    short: 'Uudiskohteet',
    summary: 'Kattavat LVI- ja talotekniikka-asennukset uudiskohteisiin alusta loppuun.',
    formValue: 'uudiskohde',
    needs: [
      'Rakennat omakotitaloa ja tarvitset LVI-asentajan koko projektiin.',
      'Perustusvaiheen viemärit ja lattialämmitysputket pitää asentaa ajallaan.',
      'Teknisen tilan kytkennät, esimerkiksi maalämpökone, odottavat tekijää.',
      'Rakennuttajana tarvitset joustavan LVI-tekijän, joka sopeutuu aikatauluun.',
    ],
    includes: [
      'Talotekniikan asennukset uudiskohteisiin alusta loppuun',
      'Perustusvaiheen viemärit sekä lattialämmitys- ja vesiputket',
      'Teknisen tilan kytkennät, esimerkiksi maalämpökone',
      'Vesikalustukset, suihkut ja seinä-WC:t',
      'Ilmanvaihtoasennukset',
    ],
    cover: { name: 'uudis-lattia-3', alt: 'Uudiskohteen lattialämmitys- ja vesiputket perustuksessa ennen valua' },
    photos: [
      { name: 'uudis-viemarit', alt: 'Uudiskohteen viemäriputket asennettuina perustuksen sisälle', caption: 'Viemärit perustusvaiheessa.' },
      { name: 'uudis-lattia-1', alt: 'Siniset vesiputket ja viemärien nousut eristelevyjen päällä', caption: 'Vesiputket ja viemärien nousut ennen valua.' },
      { name: 'uudis-lattia-3', alt: 'Lattialämmitys- ja vesiputkien nousut uudiskohteen perustuksessa', caption: 'Putket paikoillaan, kaivinkone taustalla.' },
      { name: 'tekninen-ennen', alt: 'Uudiskohteen keskeneräinen tekninen tila ennen kytkentöjä', caption: 'Tekninen tila ennen maalämpökoneen kytkentöjä…' },
      { name: 'tekninen-jalkeen', alt: 'Uudiskohteen tekninen tila kytkentöjen jälkeen, putket ja jakotukit paikoillaan', caption: '…ja kytkentöjen jälkeen.' },
      { name: 'uudis-asennukset', alt: 'Uudiskohteen avara sisätila, jossa LVI-asennukset käynnissä', caption: 'Asennukset käynnissä uudiskohteessa.' },
    ],
    faq: [
      {
        question: 'Missä vaiheessa LVI-asentaja kannattaa varata?',
        answer:
          'Hyvissä ajoin ennen perustusvaihetta, koska viemärit ja lattiaan tulevat putket asennetaan ennen valua. Kerro aikataulusi tarjouspyynnössä, niin työt sovitaan rakennusvaiheiden mukaan.',
      },
      {
        question: 'Teetkö koko talon LVI-työt vai vain osan?',
        answer: 'Molemmat käyvät: kattavat LVI- ja talotekniikka-asennukset alusta loppuun tai sovittu osa, esimerkiksi teknisen tilan kytkennät.',
      },
    ],
  },
]

export const serviceById = Object.fromEntries(services.map((s) => [s.id, s])) as Record<ServiceId, Service>

/** Questions every customer asks – home, prices and contact page. */
export const generalFaq: Faq[] = [
  {
    question: 'Maksaako katselmus tai tarjous jotain?',
    answer: 'Ei. Katselmus ja tarjouspyyntö ovat veloituksettomia – kysy rohkeasti tarjous.',
  },
  {
    question: 'Teetkö töitä iltaisin ja viikonloppuisin?',
    answer: 'Teen. Töiden sopiminen ja tekeminen onnistuu joustavasti myös iltaisin ja viikonloppuisin, ja kiireellisiin vikoihin saa apua päivystyksestä ympäri vuorokauden.',
  },
  {
    question: 'Millä alueella toimit?',
    answer:
      'Joensuussa ja koko Pohjois-Karjalan alueella. Joensuun keskustan 10 kilometrin säteellä peritään kiinteä kilometrikertakorvaus, sen ylittävältä osalta kilometrikorvaus.',
  },
  {
    question: 'Miten työ tilataan?',
    answer: 'Soita tai laita WhatsApp-viesti numeroon 044 972 2865, lähetä sähköpostia tai täytä tarjouspyyntölomake. Kiireellisissä vioissa soita päivystysnumeroon 040 668 7237.',
  },
]
