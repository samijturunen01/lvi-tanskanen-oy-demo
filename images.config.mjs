/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 * Every photo is the company's own (Facebook page LVI Tanskanen Oy, docs/ASSET_PROVENANCE.md).
 * "kooste-…" sources are the company's collage posts; crop = [left, top, width, height] of one
 * photo inside the collage. Phone photos: quality 84 keeps the detail.
 */
const fb = (f) => `source-assets/original/facebook/${f}.jpg`
const small = [360, 520]
const half = [360, 496]

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  quality: 84,
  images: {
    simo: { file: fb('simo-tanskanen-pakettiauto'), widths: [400, 600, 800, 1100, 1500] },
    'pakettiauto-uusi': { file: fb('uusi-pakettiauto-rannalla'), widths: [480, 640] },
    'pakettiauto-vanha': { file: fb('vanha-pakettiauto-putkimies-myos-iltaisin'), widths: [640, 960, 1400] },
    'ilp-pakettiauto': { file: fb('ilmalampopumput-pakettiautossa'), widths: [400, 640, 1000], crop: [0, 180, 1080, 1300] },
    'uudis-lattia-1': { file: fb('uudiskohde-lattiaputket-1'), widths: [400, 720, 1080] },
    'uudis-viemarit': { file: fb('uudiskohde-viemarit-perustus'), widths: [400, 720, 1080] },
    'uudis-lattia-2': { file: fb('uudiskohde-lattiaputket-2'), widths: [400, 720] },
    'uudis-lattia-3': { file: fb('uudiskohde-lattiaputket-3'), widths: [480, 720, 1080] },
    'kupari-1': { file: fb('kupariputket-vesimittari-1'), widths: [480, 900, 1400] },
    'kupari-2': { file: fb('kupariputket-vesimittari-2'), widths: [400, 720, 1100] },
    kasvihuone: { file: fb('kooste-kasvihuone-ilmanvaihto-lammitys'), widths: [480, 720, 988], crop: [46, 94, 988, 892] },
    sailio: { file: fb('kooste-sailion-huolto'), widths: [480, 720, 964], crop: [58, 138, 964, 852] },
    'tekninen-ennen': { file: fb('kooste-tekninen-tila-maalampo'), widths: small, crop: [86, 146, 436, 860] },
    'tekninen-jalkeen': { file: fb('kooste-tekninen-tila-maalampo'), widths: small, crop: [550, 142, 444, 864] },
    'viemari-ennen': { file: fb('kooste-valurautaviemarit-muoviksi'), widths: half, crop: [42, 42, 488, 708] },
    'viemari-jalkeen': { file: fb('kooste-valurautaviemarit-muoviksi'), widths: half, crop: [550, 42, 492, 708] },
    'nousujohto-ennen': { file: fb('kooste-nousujohdon-vaihto'), widths: half, crop: [34, 130, 496, 896] },
    'nousujohto-jalkeen': { file: fb('kooste-nousujohdon-vaihto'), widths: half, crop: [550, 130, 496, 896] },
    'mokki-1': { file: fb('kooste-mokin-pesutilat'), widths: half, crop: [34, 126, 496, 896] },
    'mokki-2': { file: fb('kooste-mokin-pesutilat'), widths: half, crop: [550, 126, 496, 896] },
    'suihku-runko': { file: fb('kooste-uudiskohteen-suihkutilat'), widths: half, crop: [34, 130, 496, 896] },
    'suihku-valmis': { file: fb('kooste-uudiskohteen-suihkutilat'), widths: half, crop: [550, 134, 496, 892] },
    'wc-runko': { file: fb('kooste-uudiskohteen-seina-wc'), widths: half, crop: [34, 126, 496, 896] },
    'wc-valmis': { file: fb('kooste-uudiskohteen-seina-wc'), widths: half, crop: [550, 126, 496, 896] },
    'uudis-asennukset': { file: fb('kooste-uudiskohteen-asennuksia'), widths: [480, 720, 988], crop: [46, 98, 988, 612] },
    'ilp-ulko-1': { file: fb('kooste-ilmalampopumppu-ulkoyksikko'), widths: [400, 708], crop: [186, 42, 708, 648] },
    'ilp-sisa': { file: fb('kooste-ilmalampopumppu-sisa-ja-ulkoyksikko'), widths: [400, 600], crop: [30, 274, 600, 360] },
    'ilp-ulko-2': { file: fb('kooste-ilmalampopumppu-sisa-ja-ulkoyksikko'), widths: [384], crop: [654, 274, 384, 360] },
    'kattila-ennen': { file: fb('kooste-lammityskattilan-vaihto'), widths: half, crop: [30, 218, 500, 816] },
    'kattila-jalkeen': { file: fb('kooste-lammityskattilan-vaihto'), widths: half, crop: [550, 218, 500, 816] },
    'nuohous-ennen': { file: fb('kooste-ilmanvaihdon-nuohous'), widths: [408], crop: [114, 114, 408, 408] },
    'nuohous-jalkeen': { file: fb('kooste-ilmanvaihdon-nuohous'), widths: [408], crop: [558, 114, 408, 408] },
  },
}
