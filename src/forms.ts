/**
 * PROJECT FORM REGISTRY – one form: the quote request (tarjouspyyntö) on the contact page.
 * Customers are mostly homeowners and cottage owners, so the form stays short: what, where, who.
 * The phone is required because the company books its free inspections by phone (also WhatsApp);
 * e-mail is optional. apps-script/Site.js mirrors it.
 */
import type { FormSpec } from './core/forms/types'

export const serviceOptions = [
  { value: 'ilmalampopumppu', label: 'Ilmalämpöpumppu tai lämmitys' },
  { value: 'putkiremontti', label: 'Putki- tai lämpöremontti' },
  { value: 'kylpyhuone', label: 'Kylpyhuone tai vesikalusteet' },
  { value: 'ilmanvaihto', label: 'Ilmanvaihdon nuohous tai huolto' },
  { value: 'uudiskohde', label: 'Uudiskohde' },
  { value: 'muu', label: 'Muu LVI-työ tai en ole varma' },
] as const

export const contactOptions = [
  { value: 'puhelin', label: 'Soitto' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'sahkoposti', label: 'Sähköposti' },
] as const

export const quoteForm: FormSpec = {
  id: 'contact',
  fields: [
    { name: 'service', label: 'Mitä työ koskee?', type: 'select', required: true, options: serviceOptions },
    { name: 'message', label: 'Kerro työstä', type: 'textarea', required: true, minLength: 10, maxLength: 3000 },
    { name: 'location', label: 'Kohteen paikkakunta', type: 'text', required: true, maxLength: 120, autoComplete: 'address-level2' },
    { name: 'schedule', label: 'Toivottu ajankohta', type: 'text', maxLength: 120 },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
    { name: 'contactBy', label: 'Miten otetaan yhteyttä?', type: 'radio', options: contactOptions },
  ],
}

export const forms: Record<string, FormSpec> = {
  contact: quoteForm,
}

/** Plain names of the collected data for the privacy notice (the labels are questions). */
export const privacyFieldNames = [
  'työn aihe',
  'kuvaus työstä',
  'kohteen paikkakunta',
  'toivottu ajankohta',
  'nimi',
  'puhelinnumero',
  'sähköposti',
  'toivottu yhteydenottotapa',
]
