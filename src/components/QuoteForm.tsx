/**
 * Tarjouspyyntö (src/forms.ts → quoteForm). Delivery comes from the build's transport: the demo
 * sends nothing ("Demoversio – viestiä ei lähetetty."), production posts to Apps Script with
 * invisible Turnstile. Phone, WhatsApp and e-mail are always offered as the alternative.
 */
import type { FormValues } from '../core/forms/types'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import { useForm, type FormController } from '../core/forms/useForm'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { links } from '../data/company'
import { contactOptions, quoteForm, serviceOptions } from '../forms'

const inputClass =
  'mt-2 block min-h-12 w-full border-2 border-line bg-white px-4 py-3 text-ink placeholder:text-muted/80 hover:border-muted/50 focus:border-ink focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-orange-deep aria-[invalid=true]:border-error'
const errorClass = 'mt-2 text-sm font-semibold text-error'

function Label({ form, name, children, optional }: { form: FormController; name: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={form.ids[name]} className="font-semibold text-ink">
      {children}
      {optional ? <span className="font-normal text-muted"> (vapaaehtoinen)</span> : <span aria-hidden="true" className="text-error"> *</span>}
    </label>
  )
}

export function QuoteForm({ initialValues }: { initialValues?: Partial<FormValues> }) {
  const form = useForm(quoteForm, { initialValues })

  return (
    <form {...form.formProps} className="grid gap-7">
      <ErrorSummary
        form={form}
        className="border-l-4 border-error bg-[#fbecea] p-5 text-[#7a1712] focus:outline-none [&_a]:underline [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&>p]:font-semibold"
      />
      <p className="text-sm text-muted">Tähdellä (*) merkityt kentät ovat pakollisia.</p>

      <div>
        <Label form={form} name="service">
          Mitä työ koskee?
        </Label>
        <select {...form.input('service')} className={`${inputClass} cursor-pointer`}>
          <option value="">Valitse työ</option>
          {serviceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <FieldError form={form} name="service" className={errorClass} />
      </div>

      <div>
        <Label form={form} name="message">
          Kerro työstä
        </Label>
        <textarea
          {...form.input('message')}
          rows={5}
          className={inputClass}
          placeholder="Esim. ilmalämpöpumppu omakotitaloon vanhan tilalle, tai keittiön hanan vaihto."
        />
        <FieldError form={form} name="message" className={errorClass} />
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <Label form={form} name="location">
            Kohteen paikkakunta
          </Label>
          <input {...form.input('location')} className={inputClass} placeholder="Esim. Joensuu, Reijola" />
          <FieldError form={form} name="location" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="schedule" optional>
            Toivottu ajankohta
          </Label>
          <input {...form.input('schedule')} className={inputClass} placeholder="Esim. tammikuu tai arki-illat" />
          <FieldError form={form} name="schedule" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="name">
            Nimi
          </Label>
          <input {...form.input('name')} className={inputClass} />
          <FieldError form={form} name="name" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="phone">
            Puhelinnumero
          </Label>
          <input {...form.input('phone')} inputMode="tel" className={inputClass} />
          <FieldError form={form} name="phone" className={errorClass} />
        </div>
        <div className="sm:col-span-2">
          <Label form={form} name="email" optional>
            Sähköposti
          </Label>
          <input {...form.input('email')} inputMode="email" className={inputClass} />
          <FieldError form={form} name="email" className={errorClass} />
        </div>
      </div>

      <fieldset>
        <legend className="font-semibold text-ink">
          Miten otetaan yhteyttä? <span className="font-normal text-muted">(vapaaehtoinen)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {contactOptions.map((o) => {
            const props = form.option('contactBy', o.value)
            return (
              <label
                key={o.value}
                className={`flex min-h-12 items-center gap-3 border-2 px-4 py-2.5 font-semibold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange-deep ${
                  props.checked ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-muted/50'
                }`}
              >
                <input {...props} className="size-4 flex-none accent-orange" />
                {o.label}
              </label>
            )
          })}
        </div>
        <FieldError form={form} name="contactBy" className={errorClass} />
      </fieldset>

      <Honeypot form={form} />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button {...form.submitProps} className="btn btn-primary disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä tarjouspyyntö'}
        </button>
        <p className="text-sm text-muted">
          Tai soita: <PhoneLink phone={site.business.phone} location="form" className="link nowrap" />
        </p>
      </div>
      <FormStatusMessage
        form={form}
        className="font-semibold text-ink focus:outline-none data-[form-status=demo]:border-l-4 data-[form-status=demo]:border-orange data-[form-status=demo]:bg-orange-soft data-[form-status=demo]:p-4 data-[form-status=error]:border-l-4 data-[form-status=error]:border-error data-[form-status=error]:bg-[#fbecea] data-[form-status=error]:p-4 data-[form-status=error]:text-[#7a1712]"
      />
      <p className="border-t border-line pt-5 text-sm text-muted">
        Kuvia kohteesta voit lähettää WhatsAppissa (
        <ExternalLink href={links.whatsapp} className="link">
          044 972 2865
        </ExternalLink>
        ) tai sähköpostilla: <EmailLink email={site.business.email} location="form_attachments" className="link break-words" />. Jos lomakkeen lähetys ei onnistu, soita{' '}
        <PhoneLink phone={site.business.phone} location="form_error_hint" className="link nowrap" />.
      </p>
    </form>
  )
}
