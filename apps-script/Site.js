/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * LVI Tanskanen Oy: mirrors the quote request (src/forms.ts → quoteForm). The unit test
 * apps-script/site-sync.test.ts fails if these fields drift from the frontend form.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'contact',
  name: 'LVI Tanskanen Oy',
  senderName: 'LVI Tanskanen – tarjouspyyntölomake',
  subjectPrefix: 'Uusi tarjouspyyntö verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#F45A21',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    {
      key: 'service',
      label: 'Mitä työ koskee?',
      required: true,
      max: 200,
      options: {
        ilmalampopumppu: 'Ilmalämpöpumppu tai lämmitys',
        putkiremontti: 'Putki- tai lämpöremontti',
        kylpyhuone: 'Kylpyhuone tai vesikalusteet',
        ilmanvaihto: 'Ilmanvaihdon nuohous tai huolto',
        uudiskohde: 'Uudiskohde',
        muu: 'Muu LVI-työ tai en ole varma',
      },
    },
    { key: 'message', label: 'Kerro työstä', required: true, min: 10, max: 3000, type: 'long' },
    { key: 'location', label: 'Kohteen paikkakunta', required: true, max: 120 },
    { key: 'schedule', label: 'Toivottu ajankohta', max: 120 },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'phone', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
    { key: 'contactBy', label: 'Miten otetaan yhteyttä?', max: 200, options: { puhelin: 'Soitto', whatsapp: 'WhatsApp', sahkoposti: 'Sähköposti' } },
  ],
}
