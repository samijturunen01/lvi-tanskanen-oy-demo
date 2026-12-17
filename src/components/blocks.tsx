/**
 * Reusable page blocks for LVI Tanskanen: page heading, breadcrumbs, FAQ, closing CTA, the
 * päivystys strip, reviews, the price table and the work process.
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ChevronRight, MessageCircle, Phone, Siren, Star } from 'lucide-react'
import { ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { site } from '../core/runtime'
import { emergency, googleRating, links, prices, recommendations } from '../data/company'
import type { Faq } from '../data/services'
import { Eyebrow, SectionHeading } from './brand'

export function Breadcrumbs({ items, dark }: { items: Array<{ label: string; to?: string }>; dark?: boolean }) {
  return (
    <nav aria-label="Murupolku" className={`text-sm ${dark ? 'text-fog' : 'text-muted'}`}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <li>
          <Link to="/" className="underline-offset-4 hover:underline">
            Etusivu
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />
            {item.to ? (
              <Link to={item.to} className="underline-offset-4 hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? 'text-white' : 'text-ink'}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Heading section of every subpage: light paper with the brush rule. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
  aside,
  dark,
}: {
  crumbs: Array<{ label: string; to?: string }>
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
  aside?: ReactNode
  dark?: boolean
}) {
  return (
    <section className={`relative overflow-hidden ${dark ? 'crumple on-dark' : 'paper-grain border-b border-line'}`}>
      <div className={`wrap grid gap-10 pt-7 pb-12 lg:pt-9 lg:pb-16 ${aside ? 'lg:grid-cols-[1.35fr_1fr] lg:items-end' : ''}`}>
        <div>
          <Breadcrumbs items={crumbs} dark={dark} />
          <Eyebrow className={`mt-8 ${dark ? 'text-yellow' : 'text-orange-deep'}`}>{eyebrow}</Eyebrow>
          <h1 className={`display-xl mt-4 max-w-4xl ${dark ? 'text-white' : ''}`}>{title}</h1>
          {lead ? <div className={`lead mt-6 max-w-2xl ${dark ? 'text-fog' : 'text-muted'}`}>{lead}</div> : null}
          {children ? <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div> : null}
        </div>
        {aside}
      </div>
    </section>
  )
}

export function FaqSection({ items, title = 'Usein kysyttyä', id = 'ukk', className = '' }: { items: Faq[]; title?: string; id?: string; className?: string }) {
  return (
    <section aria-labelledby={`${id}-title`} className={`py-16 lg:py-24 ${className}`}>
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <SectionHeading id={`${id}-title`} eyebrow="Kysymyksiä" title={title}>
          <p>
            Etkö löytänyt vastausta? Soita <PhoneLink phone={site.business.phone} location="faq" className="link nowrap" /> tai kysy WhatsAppissa.
          </p>
        </SectionHeading>
        <div className="border-t-2 border-ink">
          {items.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-left font-display text-[1.3rem] leading-tight font-bold [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden="true" className="relative size-5 flex-none">
                  <span className="absolute top-1/2 left-0 h-[3px] w-5 -translate-y-1/2 bg-orange" />
                  <span className="absolute top-0 left-1/2 h-5 w-[3px] -translate-x-1/2 bg-orange transition-transform group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Closing CTA of every page: the company's own slogan "Kysy rohkeasti tarjous!". */
export function ClosingCta({ title, text, service, location }: { title?: ReactNode; text?: ReactNode; service?: string; location: string }) {
  const to = service ? `/yhteystiedot?palvelu=${service}#lomake` : '/yhteystiedot#lomake'
  return (
    <section className="crumple on-dark relative overflow-hidden" aria-labelledby={`cta-${location}`}>
      <div className="wrap grid gap-10 py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:py-24">
        <div>
          <Eyebrow className="text-yellow">Katselmus ja tarjous veloituksetta</Eyebrow>
          <h2 id={`cta-${location}`} className="display-xl mt-4 text-white">
            {title ?? (
              <>
                Kysy <span className="brush-mark">rohkeasti</span> tarjous!
              </>
            )}
          </h2>
          <div className="lead mt-6 max-w-xl text-fog">
            {text ?? <p>Kerro, mitä pitää tehdä – Simo tulee katsomaan kohteen ja laskee tarjouksen. Töitä tehdään myös iltaisin ja viikonloppuisin.</p>}
          </div>
        </div>
        <div className="grid gap-4 sm:max-w-md lg:justify-self-end">
          <Link to={to} className="btn btn-primary w-full" onClick={ctaClick(location, 'pyyda_tarjous')}>
            Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
          <PhoneLink phone={site.business.phone} location={location} className="btn btn-outline-light w-full">
            <Phone aria-hidden="true" className="size-5" />
            <span>
              Soita <span className="nowrap">{site.business.phone}</span>
            </span>
          </PhoneLink>
          <ExternalLink href={links.whatsapp} className="btn btn-outline-light w-full" onClick={ctaClick(location, 'whatsapp')}>
            <MessageCircle aria-hidden="true" className="size-5" /> Viesti WhatsAppissa
          </ExternalLink>
        </div>
      </div>
    </section>
  )
}

/** Compact päivystys notice for pages where an urgent visitor might land. */
export function EmergencyStrip({ location }: { location: string }) {
  return (
    <aside aria-label="Päivystys" className="border-y-2 border-ink bg-yellow">
      <div className="wrap flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-3 font-semibold">
          <Siren aria-hidden="true" className="size-6 flex-none" />
          <span>
            Vesivuoto, jäätyneet putket tai talo kylmenee? <strong>{emergency.name}</strong> päivystää joka päivä.
          </span>
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <PhoneLink phone={emergency.phone} location={location} className="inline-flex min-h-11 items-center gap-2 font-display text-[1.45rem] font-extrabold italic underline decoration-2 underline-offset-4">
            <Phone aria-hidden="true" className="size-5" />
            <span className="nowrap">{emergency.phone}</span>
          </PhoneLink>
          <Link to="/paivystys" className="font-semibold underline underline-offset-4 hover:no-underline">
            Lue päivystyksestä
          </Link>
        </div>
      </div>
    </aside>
  )
}

export function Stars({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className="size-4 fill-current" strokeWidth={0} />
      ))}
    </span>
  )
}

/** Google rating (stars only on Google) + Facebook recommendations quoted word for word. */
export function Reviews({ dark }: { dark?: boolean }) {
  const muted = dark ? 'text-fog' : 'text-muted'
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1fr_1fr]">
      <div className={`flex flex-col justify-between gap-6 p-7 ${dark ? 'bg-white/5 ring-1 ring-white/15' : 'card'}`}>
        <div>
          <p className={`font-display text-lg font-bold ${muted}`}>Google-arviot</p>
          <p className="mt-2 flex items-end gap-3">
            <span className={`display font-display text-[4.2rem] leading-none ${dark ? 'text-white' : 'text-ink'}`}>{googleRating.rating}</span>
            <span className="pb-2">
              <Stars className="text-orange" />
              <span className={`mt-1 block text-sm ${muted}`}>{googleRating.count} arvostelua</span>
            </span>
          </p>
          <p className={`mt-4 text-sm ${muted}`}>
            Kaikki {googleRating.count} Google-arvostelua ovat viiden tähden arvioita (tarkistettu {googleRating.checked}).
          </p>
        </div>
        <ExternalLink href={links.googleReviews} className={dark ? 'link-light' : 'link'} onClick={ctaClick('reviews', 'google_reviews')}>
          Katso arviot Googlessa
        </ExternalLink>
      </div>
      {recommendations.map((r) => (
        <figure key={r.name} className={`relative flex flex-col justify-between gap-6 p-7 ${dark ? 'bg-white/5 ring-1 ring-white/15' : 'card'}`}>
          <span aria-hidden="true" className="absolute top-0 left-7 h-1.5 w-16 bg-orange" />
          <blockquote className={`text-[1.06rem] leading-relaxed ${dark ? 'text-white' : 'text-ink'}`}>
            <p>”{r.text}”</p>
          </blockquote>
          <figcaption className={`text-sm ${muted}`}>
            <span className={`font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{r.name}</span> · Facebook-suositus {r.date}
          </figcaption>
        </figure>
      ))}
      <p className={`text-sm lg:col-span-3 ${muted}`}>
        Suositukset on poimittu sellaisinaan yrityksen Facebook-sivulta ja arvosana yrityksen Google-profiilista.{' '}
        <ExternalLink href={links.facebookReviews} className={dark ? 'link-light' : 'link'}>
          Kaikki Facebook-suositukset
        </ExternalLink>
      </p>
    </div>
  )
}

export function PriceTable({ compact }: { compact?: boolean }) {
  const row = 'flex items-baseline justify-between gap-4 border-b border-line py-3.5'
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <h3 className="display-sm">Työ ja matkat</h3>
        <dl className="mt-3 border-t-2 border-ink">
          {prices.work.map((p) => (
            <div key={p.label} className={row}>
              <dt>
                <span className="font-semibold">{p.label}</span>
                {'note' in p && p.note ? <span className="block text-sm text-muted">{p.note}</span> : null}
              </dt>
              <dd className="text-right font-display text-[1.45rem] font-extrabold italic whitespace-nowrap">
                {p.price} <span className="text-base font-semibold text-muted not-italic">{p.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h3 className="display-sm">Päivystystyöt 24/7</h3>
        <dl className="mt-3 border-t-2 border-ink">
          {prices.emergency.map((p) => (
            <div key={p.label} className={row}>
              <dt>
                <span className="font-semibold">{p.label}</span>
                {'note' in p && p.note ? <span className="block text-sm text-muted">{p.note}</span> : null}
              </dt>
              <dd className="text-right font-display text-[1.45rem] font-extrabold italic whitespace-nowrap">
                {p.price} <span className="text-base font-semibold text-muted not-italic">{p.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {compact ? null : (
        <p className="text-sm text-muted md:col-span-2">
          {prices.vat} Hinnasto julkaistu {prices.published}. Katselmus ja tarjous ovat veloituksettomia, joten työn hinnan näet tarjouksesta etukäteen.
        </p>
      )}
    </div>
  )
}

export const processSteps = [
  { title: 'Ota yhteyttä', text: 'Soita, laita WhatsApp-viesti tai sähköpostia, tai täytä tarjouspyyntö. Kerro lyhyesti, mitä pitää tehdä.' },
  { title: 'Katselmus', text: 'Simo tulee katsomaan kohteen. Katselmus on veloitukseton, ja samalla käydään läpi toiveesi.' },
  { title: 'Tarjous', text: 'Saat tarjouksen työstä. Pienissä töissä voidaan sopia myös tuntiveloituksesta hinnaston mukaan.' },
  { title: 'Työ sovittuna aikana', text: 'Työt sovitaan joustavasti – tarvittaessa myös iltaisin ja viikonloppuisin.' },
] as const

export function ProcessSteps({ dark }: { dark?: boolean }) {
  return (
    <ol className="grid gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((s, i) => (
        <li key={s.title} className={`relative p-7 ${dark ? 'bg-white/5' : 'bg-white shadow-[0_0_0_1px_var(--color-line)]'}`}>
          <span aria-hidden="true" className="display block text-[3.4rem] leading-none text-orange">
            {i + 1}
          </span>
          <h3 className={`mt-4 font-display text-[1.45rem] leading-tight font-bold ${dark ? 'text-white' : ''}`}>{s.title}</h3>
          <p className={`mt-2 ${dark ? 'text-fog' : 'text-muted'}`}>{s.text}</p>
        </li>
      ))}
    </ol>
  )
}
