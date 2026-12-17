/**
 * Päivystys 24/7 – for the visitor in a hurry: the on-call number first (dark crumpled-paper page
 * like the company's own LVI-APU post), the situations it covers, the prices and what to do while
 * waiting. Non-urgent work stays on Simo's own number.
 */
import { Link } from 'react-router'
import { Phone } from 'lucide-react'
import { PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { SectionHeading } from '../components/brand'
import { Breadcrumbs, ClosingCta } from '../components/blocks'
import { emergency, prices } from '../data/company'

export function EmergencyPage() {
  return (
    <>
      <section className="crumple on-dark relative overflow-hidden">
        <div className="wrap grid gap-10 pt-7 pb-14 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:pt-9 lg:pb-20">
          <div>
            <Breadcrumbs items={[{ label: 'Päivystys 24/7' }]} dark />
            <p className="eyebrow mt-8 text-yellow">{emergency.name} · Pohjois-Karjala</p>
            <h1 className="display-xl mt-4 text-white">
              LVI-päivystys <span className="text-yellow">ympäri vuorokauden</span>
            </h1>
            <p className="lead mt-6 max-w-2xl text-fog">
              Putki vuotaa, talo kylmenee, putket ovat jäätyneet tai viemäri on tukossa? Soita päivystykseen – apua saa joka päivä, myös juhannuksena ja muina pyhinä.
            </p>
          </div>
          <div className="bg-yellow p-7 text-ink shadow-[6px_6px_0_var(--color-orange)] sm:p-9">
            <p className="font-display text-xl font-bold">Päivystysnumero</p>
            <PhoneLink phone={emergency.phone} location="emergency_hero" className="mt-1 block font-display text-[clamp(2.4rem,1.8rem+2.6vw,3.6rem)] leading-none font-extrabold italic underline decoration-3 underline-offset-[6px] hover:no-underline">
              <span className="nowrap">{emergency.phone}</span>
            </PhoneLink>
            <PhoneLink phone={emergency.phone} location="emergency_hero_button" className="btn btn-primary mt-6 w-full">
              <Phone aria-hidden="true" className="size-5" /> Soita nyt
            </PhoneLink>
            <p className="mt-4 text-sm">
              Kiireettömät työt: <PhoneLink phone={site.business.phone} location="emergency_hero_normal" className="font-semibold underline nowrap" /> (myös WhatsApp)
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="tilanteet-title" className="py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="tilanteet-title" eyebrow="Milloin soittaa päivystykseen" title="Akuutit vikatilanteet">
            <p>Päivystysnumerosta saa apua esimerkiksi näissä tilanteissa:</p>
          </SectionHeading>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {emergency.situations.map((s, i) => (
              <li key={s.title} className="card p-6">
                <span aria-hidden="true" className="display text-[2.4rem] leading-none text-orange">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-[1.45rem] font-bold">{s.title}</h3>
                <p className="mt-1 text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="kuka-title" className="paper-grain border-y border-line py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading id="kuka-title" eyebrow="Kolme paikallista yrittäjää" title="Kuka tulee apuun?">
            <p>
              Päivystyspalvelun laajentamiseksi LVI Tanskanen perusti yhdessä kahden muun paikallisen LVI-yrittäjän kanssa LVI-APU 24/7 -päivystyksen. Sinua auttavat{' '}
              {emergency.partners.join(', ').replace(/, ([^,]*)$/, ' ja $1')}.
            </p>
          </SectionHeading>
          <div>
            <h3 className="display-sm">Päivystystöiden hinnat</h3>
            <dl className="mt-3 border-t-2 border-ink">
              {prices.emergency.map((p) => (
                <div key={p.label} className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                  <dt>
                    <span className="font-semibold">{p.label}</span>
                    {'note' in p && p.note ? <span className="block text-sm text-muted">{p.note}</span> : null}
                  </dt>
                  <dd className="text-right font-display text-[1.45rem] font-extrabold whitespace-nowrap italic">
                    {p.price} <span className="text-base font-semibold text-muted not-italic">{p.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted">
              LVI Tanskasen hinnasto {prices.published}. {prices.vat}{' '}
              <Link to="/hinnasto" className="link">
                Koko hinnasto
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="odottaessa-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading id="odottaessa-title" eyebrow="Ennen kuin apu saapuu" title="Näin rajoitat vahinkoa" />
          <ol className="grid gap-4">
            {[
              ['Sulje vesi', 'Jos putki vuotaa, sulje veden pääsulkuventtiili, jos tiedät missä se on ja pääset siihen turvallisesti.'],
              ['Pidä sähkö turvassa', 'Älä koske sähkölaitteisiin märin käsin tai seisoessasi vedessä.'],
              ['Ota kuvia', 'Kuvat vuodosta tai vikakoodista auttavat korjaajaa ja tarvittaessa vakuutusyhtiötä.'],
              ['Soita päivystykseen', `Kerro numerossa ${emergency.phone}, mitä on tapahtunut ja missä kohde on.`],
            ].map(([title, text], i) => (
              <li key={title} className="card flex gap-5 p-6">
                <span aria-hidden="true" className="display w-9 flex-none text-[2.2rem] leading-none text-orange">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-display text-[1.35rem] font-bold">{title}</span>
                  <span className="text-muted">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta
        location="emergency_cta"
        title={
          <>
            Ei kiire? <span className="brush-mark">Kysy tarjous</span>
          </>
        }
        text={<p>Suunnitellut työt – ilmalämpöpumput, remontit ja huollot – tilataan Simolta suoraan. Katselmus ja tarjous veloituksetta.</p>}
      />
    </>
  )
}
