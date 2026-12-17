/**
 * Photos to prepare (npm run photos:prepare): copies the chosen raw photos from the git-ignored
 * source-assets/facebook-raw/ to source-assets/original/facebook/ with descriptive names, blurring
 * licence plates first (Prompt.md §2 and §8). Sources: docs/ASSET_PROVENANCE.md.
 * The collage graphics (two photos side by side on the company's dark post background) are copied
 * whole; images.config.mjs crops the individual photos out of them.
 */
export default {
  from: 'source-assets/facebook-raw',
  to: 'source-assets/original',
  photos: [
    { from: 'tanskanen-fb-032.jpg', to: 'facebook/simo-tanskanen-pakettiauto.jpg' },
    { from: 'tanskanen-fb-007.jpg', to: 'facebook/uusi-pakettiauto-rannalla.jpg' },
    { from: 'tanskanen-fb-033.jpg', to: 'facebook/vanha-pakettiauto-putkimies-myos-iltaisin.jpg' },
    { from: 'tanskanen-fb-018.jpg', to: 'facebook/ilmalampopumput-pakettiautossa.jpg' },
    { from: 'tanskanen-fb-019.jpg', to: 'facebook/uudiskohde-lattiaputket-1.jpg' },
    { from: 'tanskanen-fb-020.jpg', to: 'facebook/uudiskohde-viemarit-perustus.jpg' },
    { from: 'tanskanen-fb-021.jpg', to: 'facebook/uudiskohde-lattiaputket-2.jpg', blur: [[636, 478, 708, 516]] },
    { from: 'tanskanen-fb-022.jpg', to: 'facebook/uudiskohde-lattiaputket-3.jpg' },
    { from: 'tanskanen-fb-028.jpg', to: 'facebook/kupariputket-vesimittari-1.jpg' },
    { from: 'tanskanen-fb-029.jpg', to: 'facebook/kupariputket-vesimittari-2.jpg' },
    { from: 'tanskanen-fb-009.jpg', to: 'facebook/kooste-kasvihuone-ilmanvaihto-lammitys.jpg' },
    { from: 'tanskanen-fb-010.jpg', to: 'facebook/kooste-sailion-huolto.jpg' },
    { from: 'tanskanen-fb-011.jpg', to: 'facebook/kooste-tekninen-tila-maalampo.jpg' },
    { from: 'tanskanen-fb-012.jpg', to: 'facebook/kooste-valurautaviemarit-muoviksi.jpg' },
    { from: 'tanskanen-fb-013.jpg', to: 'facebook/kooste-nousujohdon-vaihto.jpg' },
    { from: 'tanskanen-fb-014.jpg', to: 'facebook/kooste-mokin-pesutilat.jpg' },
    { from: 'tanskanen-fb-015.jpg', to: 'facebook/kooste-uudiskohteen-suihkutilat.jpg' },
    { from: 'tanskanen-fb-016.jpg', to: 'facebook/kooste-uudiskohteen-seina-wc.jpg' },
    { from: 'tanskanen-fb-017.jpg', to: 'facebook/kooste-uudiskohteen-asennuksia.jpg' },
    { from: 'tanskanen-fb-024.jpg', to: 'facebook/kooste-ilmalampopumppu-ulkoyksikko.jpg' },
    { from: 'tanskanen-fb-025.jpg', to: 'facebook/kooste-ilmalampopumppu-sisa-ja-ulkoyksikko.jpg' },
    { from: 'tanskanen-fb-026.jpg', to: 'facebook/kooste-lammityskattilan-vaihto.jpg' },
    { from: 'tanskanen-fb-030.jpg', to: 'facebook/kooste-ilmanvaihdon-nuohous.jpg' },
  ],
}
