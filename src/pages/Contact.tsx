/**
 * Yhteystiedot – the quote form is the first content after the page heading (Prompt §7); then the
 * contact channels, the päivystys number, the service-area map (click-to-load; the company works at
 * the customer's site and publishes no street address), company details and FAQ.
 * Preselection from links: ?palvelu=<service>.
 */
import { useMemo } from 'react'
import { useLocation } from 'react-router'
import { ArrowDown, Mail, MapPin, MessageCircle, Phone, Siren } from 'lucide-react'
import type { FormValues } from '../core/forms/types'
import { useIsClient } from '../core/hooks/useIsClient'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { SectionLink } from '../core/routing/links'
import { site } from '../core/runtime'
import { SectionHeading } from '../components/brand'
import { FaqSection, PageHero } from '../components/blocks'
import { QuoteForm } from '../components/QuoteForm'
import { emergency, links } from '../data/company'
import { generalFaq } from '../data/services'
import { serviceOptions } from '../forms'

/** Reads the preselection from the URL once hydrated (the prerendered HTML has none). */
function usePreset(): Partial<FormValues> | undefined {
  const isClient = useIsClient()
  const { search } = useLocation()
  return useMemo(() => {
    if (!isClient) return undefined
    const service = new URLSearchParams(search).get('palvelu') ?? ''
    return serviceOptions.some((o) => o.value === service) ? { service } : undefined
  }, [isClient, search])
}

const card = 'group flex h-full flex-col gap-2 bg-white p-6 shadow-[0_0_0_1px_var(--color-line)] transition-shadow hover:shadow-[0_0_0_2px_var(--color-ink)]'

export function ContactPage() {
  const preset = usePreset()
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Yhteystiedot' }]}
        eyebrow="Yhteystiedot"
        title={
          <>
            Kysy <span className="brush-mark">rohkeasti</span> tarjous
          </>
        }
        lead={
          <p>
            Katselmus ja tarjous veloituksetta. Soita tai laita WhatsAppia <PhoneLink phone={site.business.phone} location="contact_lead" className="link nowrap" />, lähetä sähköpostia tai täytä alla oleva lomake.
          </p>
        }
      >
        <SectionLink to="/yhteystiedot#lomake" className="btn btn-primary" onClick={ctaClick('contact_hero', 'lomake')}>
          Täytä tarjouspyyntö <ArrowDown aria-hidden="true" className="size-5" />
        </SectionLink>
        <p className="flex items-center gap-2 text-[0.95rem]">
          <Siren aria-hidden="true" className="size-4 text-orange-deep" />
          <span>
            Kiireellinen vika? <PhoneLink phone={emergency.phone} location="contact_hero_emergency" className="link nowrap" />
          </span>
        </p>
      </PageHero>

      <section id="lomake" aria-labelledby="form-title" tabIndex={-1} className="py-14 focus:outline-none lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <SectionHeading id="form-title" eyebrow="Tarjouspyyntö" title="Kerro, mitä pitää tehdä">
            <p>Lyhytkin kuvaus riittää. Simo ottaa yhteyttä ja sopii kanssasi katselmuksen.</p>
            <p className="mt-4">Kuvat kohteesta voit lähettää WhatsAppissa tai sähköpostilla – ne auttavat arvioimaan työn.</p>
          </SectionHeading>
          <div className="bg-white p-6 shadow-[0_0_0_1px_var(--color-line)] sm:p-10">
            <QuoteForm key={preset ? JSON.stringify(preset) : 'empty'} initialValues={preset} />
          </div>
        </div>
      </section>

      <section aria-label="Yhteydenottotavat" className="pb-16">
        <ul className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li>
            <PhoneLink phone={site.business.phone} location="contact_card" className={card}>
              <Phone aria-hidden="true" className="size-6 text-orange-deep" />
              <span className="font-display text-lg font-bold text-muted">Puhelin</span>
              <span className="display text-[1.6rem] group-hover:underline">
                <span className="nowrap">{site.business.phone}</span>
              </span>
              <span className="text-sm text-muted">Simo Tanskanen</span>
            </PhoneLink>
          </li>
          <li>
            <ExternalLink href={links.whatsapp} className={card} onClick={ctaClick('contact_card', 'whatsapp')}>
              <MessageCircle aria-hidden="true" className="size-6 text-orange-deep" />
              <span className="font-display text-lg font-bold text-muted">WhatsApp</span>
              <span className="display text-[1.6rem] group-hover:underline">Lähetä viesti</span>
              <span className="text-sm text-muted">Samassa numerossa, myös kuvat</span>
            </ExternalLink>
          </li>
          <li>
            <EmailLink email={site.business.email} location="contact_card" className={card}>
              <Mail aria-hidden="true" className="size-6 text-orange-deep" />
              <span className="font-display text-lg font-bold text-muted">Sähköposti</span>
              <span className="font-semibold break-all group-hover:underline">{site.business.email}</span>
            </EmailLink>
          </li>
          <li>
            <PhoneLink phone={emergency.phone} location="contact_card_emergency" className={`${card} bg-yellow!`}>
              <Siren aria-hidden="true" className="size-6" />
              <span className="font-display text-lg font-bold">Päivystys 24/7</span>
              <span className="display text-[1.6rem] group-hover:underline">
                <span className="nowrap">{emergency.phone}</span>
              </span>
              <span className="text-sm">{emergency.name}, myös pyhinä</span>
            </PhoneLink>
          </li>
        </ul>
      </section>

      <section aria-labelledby="alue-title" className="paper-grain border-y border-line py-16 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading id="alue-title" eyebrow="Toiminta-alue" title="Joensuu ja koko Pohjois-Karjala">
              <p>LVI Tanskanen tulee kohteeseen – sinun ei tarvitse tulla minnekään. Joensuun keskustan 10 km säteellä peritään kiinteä kilometrikertakorvaus, sen ulkopuolella kilometrikorvaus.</p>
            </SectionHeading>
            <ExternalLink href={links.googleListing} className="btn btn-ghost mt-8" onClick={ctaClick('contact_map', 'google_maps', 'directions_click')}>
              <MapPin aria-hidden="true" className="size-5" /> Avaa Google Mapsissa
            </ExternalLink>
          </div>
          <ClickToLoadEmbed
            title="Kartta: LVI Tanskasen toiminta-alue Joensuu ja Pohjois-Karjala"
            src={links.areaMapEmbed}
            buttonLabel="Näytä kartta"
            className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-night text-center text-white sm:aspect-[16/10]"
            frameClassName="absolute inset-0 h-full w-full border-0"
            buttonClassName="btn btn-primary mt-5"
          >
            <span className="grid place-items-center px-6">
              <MapPin aria-hidden="true" className="size-10 text-orange" />
              <span className="mt-3 block font-display text-2xl font-bold">Toiminta-alue kartalla</span>
              <span className="mt-2 block max-w-sm text-sm text-fog">Kartta ladataan Google Mapsista vasta, kun avaat sen. Silloin Google voi käsitellä tietojasi.</span>
            </span>
          </ClickToLoadEmbed>
        </div>
      </section>

      <section aria-labelledby="yritystiedot-title" className="py-14">
        <div className="wrap">
          <h2 id="yritystiedot-title" className="display-sm">
            Yritys- ja laskutustiedot
          </h2>
          <dl className="mt-5 grid gap-x-10 gap-y-4 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-sm text-muted">Yritys</dt>
              <dd className="font-semibold">{site.business.legalName}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Y-tunnus</dt>
              <dd className="font-semibold">{site.business.businessId}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Kotipaikka</dt>
              <dd className="font-semibold">
                {site.business.address.postalCode} {site.business.address.city}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Facebook</dt>
              <dd>
                <ExternalLink href={links.facebook} className="link">
                  LVI Tanskanen Oy
                </ExternalLink>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <FaqSection items={generalFaq} className="paper-grain border-t border-line" />
    </>
  )
}
