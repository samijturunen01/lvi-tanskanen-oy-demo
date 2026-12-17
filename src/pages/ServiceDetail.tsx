/**
 * One page per service: needs → what is included → the company's own photos of this kind of work
 * → price principle → FAQ → quote CTA with the service preselected.
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check, Phone } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { PhoneLink, ctaClick } from '../core/media/links'
import { site } from '../core/runtime'
import { SectionHeading } from '../components/brand'
import { BeforeAfter } from '../components/BeforeAfter'
import { ClosingCta, EmergencyStrip, FaqSection, PageHero } from '../components/blocks'
import { prices } from '../data/company'
import { serviceById, services, type ServiceId } from '../data/services'
import { works } from '../data/works'

const heroTitles: Record<ServiceId, ReactNode> = {
  ilp: (
    <>
      Ilmalämpöpumppu <span className="brush-mark">asennettuna</span> – ja lämmitys kuntoon
    </>
  ),
  putki: (
    <>
      Putket ja viemärit <span className="brush-mark">kerralla</span> kuntoon
    </>
  ),
  kylpy: (
    <>
      Kylpyhuoneet ja kodin <span className="brush-mark">pienasennukset</span>
    </>
  ),
  iv: (
    <>
      Ilmanvaihdon nuohous <span className="brush-mark">ja huolto</span>
    </>
  ),
  uudis: (
    <>
      Uuden talon LVI-työt <span className="brush-mark">alusta loppuun</span>
    </>
  ),
}

function ServiceDetail({ id }: { id: ServiceId }) {
  const s = serviceById[id]
  const pairWork = works.find((w) => w.service === id && w.beforeAfter)
  const pair = pairWork?.beforeAfter
  const gallery = s.photos.filter((p) => p.name !== pair?.before.name && p.name !== pair?.after.name)
  const others = services.filter((o) => o.id !== id)
  const quote = `/yhteystiedot?palvelu=${s.formValue}#lomake`

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Palvelut', to: '/palvelut' }, { label: s.name }]}
        eyebrow={s.short}
        title={heroTitles[id]}
        lead={<p>{s.summary} Joensuussa ja koko Pohjois-Karjalassa – katselmus ja tarjous veloituksetta.</p>}
        aside={
          <figure className="lean-frame-soft relative aspect-[16/10] overflow-hidden bg-sand lg:aspect-[4/3]">
            <ResponsiveImage name={s.cover.name} alt={s.cover.alt} sizes="(min-width: 1024px) 38vw, calc(100vw - 2.5rem)" priority fill imgClassName="h-full w-full object-cover" />
          </figure>
        }
      >
        <Link to={quote} className="btn btn-primary" onClick={ctaClick(`service_${id}_hero`, 'pyyda_tarjous')}>
          Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
        </Link>
        <PhoneLink phone={site.business.phone} location={`service_${id}_hero`} className="inline-flex min-h-11 items-center gap-2 font-display text-[1.35rem] font-extrabold italic hover:text-orange-deep">
          <Phone aria-hidden="true" className="size-5 text-orange-deep" />
          <span className="nowrap">{site.business.phone}</span>
        </PhoneLink>
      </PageHero>

      <section aria-labelledby="tarve-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="tarve-title" eyebrow="Milloin kannattaa soittaa" title="Tuttu tilanne?" />
            <ul className="mt-8 grid gap-3">
              {s.needs.map((n) => (
                <li key={n} className="card flex gap-4 p-5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-6 flex-none bg-orange" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Mitä työhön kuuluu" title="Näitä teen" />
            <ul className="mt-8 grid gap-3 border-t-2 border-ink pt-6">
              {s.includes.map((n) => (
                <li key={n} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-5 flex-none text-orange-deep" strokeWidth={3} />
                  <span className="font-medium">{n}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 bg-ink p-6 text-white">
              <p className="font-display text-xl font-bold">Hinta</p>
              <p className="mt-2 text-fog">
                Katselmus ja tarjous ovat veloituksettomia. Tuntiveloitus {prices.work[0].price}/h ja kilometrikorvaukset{' '}
                <Link to="/hinnasto" className="link-light">
                  hinnaston
                </Link>{' '}
                mukaan, hinnat sis. ALV.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="kuvat-title" className="paper-grain border-y border-line py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="kuvat-title" eyebrow="Työnäytteitä" title="Kuvia omista kohteista">
            <p>Kaikki kuvat ovat LVI Tanskasen omista töistä.</p>
          </SectionHeading>
          {pair && pairWork ? (
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
              <BeforeAfter before={pair.before} after={pair.after} aspect="aspect-[4/5] sm:aspect-square" sizes="(min-width: 1024px) 44vw, calc(100vw - 2.5rem)" />
              <div>
                <p className="eyebrow text-orange-deep">Ennen ja jälkeen</p>
                <h3 className="display-md mt-3">{pairWork.title}</h3>
                <p className="mt-4 text-muted">{pairWork.text}</p>
                <p className="mt-4 text-sm text-muted">Siirrä jakajaa ja vertaa ennen- ja jälkeen-kuvaa samasta kohteesta.</p>
              </div>
            </div>
          ) : null}
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
            {gallery.map((p) => (
              <li key={p.name}>
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                    <ResponsiveImage name={p.name} alt={p.alt} sizes="(min-width: 768px) 30vw, 46vw" fill imgClassName="h-full w-full object-cover" />
                  </div>
                  {p.caption ? <figcaption className="mt-2 text-sm text-muted">{p.caption}</figcaption> : null}
                </figure>
              </li>
            ))}
          </ul>
          <Link to="/tyonaytteet" className="link mt-8 inline-block">
            Kaikki työnäytteet
          </Link>
        </div>
      </section>

      <FaqSection items={s.faq} title={`Kysyttyä: ${s.short.toLowerCase()}`} />

      <EmergencyStrip location={`service_${id}_strip`} />

      <section aria-labelledby="muut-title" className="py-14">
        <div className="wrap">
          <h2 id="muut-title" className="display-sm">
            Muut palvelut
          </h2>
          <ul className="mt-5 grid gap-px border-y border-line sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.id}>
                <Link to={o.path} className="flex min-h-16 items-center justify-between gap-3 py-3 font-display text-[1.25rem] font-bold hover:text-orange-deep sm:pr-6">
                  {o.name} <ArrowRight aria-hidden="true" className="size-5 flex-none" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta location={`service_${id}_cta`} service={s.formValue} />
    </>
  )
}

export const IlpPage = () => <ServiceDetail id="ilp" />
export const PutkiPage = () => <ServiceDetail id="putki" />
export const KylpyPage = () => <ServiceDetail id="kylpy" />
export const IvPage = () => <ServiceDetail id="iv" />
export const UudisPage = () => <ServiceDetail id="uudis" />
