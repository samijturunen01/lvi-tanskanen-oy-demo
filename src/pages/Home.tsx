/**
 * Etusivu – customer journey (docs/CONVERSION_STRATEGY.md): what Simo does → how it goes and what
 * it costs → proof (before/after, reviews, the person) → the 24/7 track for urgent faults →
 * "Kysy rohkeasti tarjous!".
 */
import { Link } from 'react-router'
import { ArrowRight, Phone } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { PhoneLink, ctaClick } from '../core/media/links'
import { Eyebrow, SectionHeading } from '../components/brand'
import { BeforeAfter } from '../components/BeforeAfter'
import { ClosingCta, FaqSection, PriceTable, ProcessSteps, Reviews } from '../components/blocks'
import { Hero } from '../components/Hero'
import { ServiceSelector } from '../components/ServiceSelector'
import { emergency, owner, prices } from '../data/company'
import { generalFaq } from '../data/services'
import { works } from '../data/works'

const kattila = works.find((w) => w.id === 'lammityskattila')!

export function HomePage() {
  return (
    <>
      <Hero />

      <section aria-labelledby="palvelut-title" className="py-16 lg:py-24">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <SectionHeading id="palvelut-title" eyebrow="Palvelut" title="Mitä teen">
              <p>Kaikki kodin isot ja pienet LVI-työt – omakotitaloihin, mökeille, remontteihin ja uudiskohteisiin.</p>
            </SectionHeading>
            <p className="text-muted lg:justify-self-end lg:text-right">
              <Link to="/palvelut" className="link">
                Kaikki palvelut yhdellä sivulla
              </Link>
            </p>
          </div>
          <div className="mt-10" data-reveal>
            <ServiceSelector />
          </div>
        </div>
      </section>

      <section aria-labelledby="prosessi-title" className="paper-grain border-y border-line py-16 lg:py-24">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <SectionHeading id="prosessi-title" eyebrow="Näin työ etenee" title="Katselmus ja tarjous veloituksetta">
              <p>Et maksa siitä, että selvität hinnan. Simo tulee katsomaan kohteen ja laskee tarjouksen – töitä tehdään joustavasti myös iltaisin ja viikonloppuisin.</p>
            </SectionHeading>
            <div className="card p-6 sm:p-8">
              <p className="font-display text-lg font-bold text-muted">Hinnasto {prices.published}</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
                <span className="display text-[3rem] leading-none">{prices.work[0].price}</span>
                <span className="font-semibold text-muted">/ tunti, sis. ALV</span>
              </p>
              <p className="mt-3 text-muted">Kilometrikertakorvaus {prices.work[1].price} Joensuun keskustan 10 km säteellä.</p>
              <Link to="/hinnasto" className="link mt-4 inline-block">
                Koko hinnasto
              </Link>
            </div>
          </div>
          <div className="mt-12" data-reveal>
            <ProcessSteps />
          </div>
        </div>
      </section>

      <section aria-labelledby="ennen-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading id="ennen-title" eyebrow="Ennen ja jälkeen" title={kattila.title}>
              <p>{kattila.text}</p>
            </SectionHeading>
            <p className="mt-4 text-sm text-muted">Siirrä jakajaa ja vertaa. Kuvat ovat LVI Tanskasen omasta kohteesta.</p>
            <Link to="/tyonaytteet" className="btn btn-ghost mt-8" onClick={ctaClick('home_before_after', 'tyonaytteet')}>
              Katso lisää työnäytteitä <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
          <BeforeAfter before={kattila.beforeAfter!.before} after={kattila.beforeAfter!.after} aspect="aspect-[5/6] sm:aspect-[4/4]" sizes="(min-width: 1024px) 44vw, calc(100vw - 2.5rem)" />
        </div>
      </section>

      <section aria-labelledby="paivystys-title" className="crumple on-dark relative overflow-hidden py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Eyebrow className="text-yellow">{emergency.name}</Eyebrow>
            <h2 id="paivystys-title" className="display-xl mt-4 text-white">
              Kun vesi valuu tai talo <span className="text-yellow">kylmenee</span>
            </h2>
            <p className="lead mt-6 max-w-xl text-fog">
              Päivystys palvelee ympäri vuorokauden, myös juhannuksena ja muina pyhinä. LVI-APU 24/7:ssä sinua auttavat kolme paikallista yrittäjää: {emergency.partners.join(', ').replace(/, ([^,]*)$/, ' ja $1')}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PhoneLink phone={emergency.phone} location="home_emergency" className="btn btn-yellow">
                <Phone aria-hidden="true" className="size-5" /> Soita päivystykseen <span className="nowrap">{emergency.phone}</span>
              </PhoneLink>
              <Link to="/paivystys" className="link-light">
                Päivystyksen hinnat ja ohjeet
              </Link>
            </div>
            <p className="mt-6 max-w-xl text-sm text-fog">Kiireettömät työtilaukset entiseen tapaan Simolle: 044 972 2865 (myös WhatsApp).</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {emergency.situations.map((s, i) => (
              <li key={s.title} className="bg-white/[0.06] p-6 ring-1 ring-white/15" data-reveal>
                <span aria-hidden="true" className="display text-[2.2rem] leading-none text-orange">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-[1.45rem] font-bold text-white">{s.title}</h3>
                <p className="mt-1 text-fog">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="simo-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <figure className="lean-frame-soft relative aspect-[4/5] max-w-md overflow-hidden bg-sand lg:max-w-none" data-reveal>
            <ResponsiveImage name="pakettiauto-vanha" alt="LVI Tanskasen pakettiauto, kyljessä teksti Putkimies myös iltaisin" sizes="(min-width: 1024px) 34vw, (min-width: 640px) 28rem, calc(100vw - 2.5rem)" fill imgClassName="h-full w-full object-cover object-[8%_50%]" />
          </figure>
          <div>
            <SectionHeading id="simo-title" eyebrow="Kuka tekee" title={<>Moro! Olen Simo Tanskanen.</>}>
              <p>
                LVI Tanskanen on minun yritykseni. Minulla on {owner.experience} LVI-alan suuremmista ja pienemmistä töistä, ja teen töitä täysipäiväisesti yrittäjänä. Kun soitat, puhut sen kanssa, joka myös tulee tekemään työn.
              </p>
            </SectionHeading>
            <p className="mt-5 max-w-2xl text-muted">
              Työmäärien kasvaessa toiminta jatkuu keväästä 2026 alkaen toiminimen sijaan LVI Tanskanen Oy:nä – ja kalusto päivitettiin samalla isompaan, niin mahtuu rompetta paremmin kyytiin.
            </p>
            <Link to="/yritys" className="btn btn-ghost mt-8">
              Lue lisää Simosta <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="arviot-title" className="paper-grain border-y border-line py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="arviot-title" eyebrow="Asiakkailta" title="Sovitut asiat hoituu sovitusti" />
          <div className="mt-10" data-reveal>
            <Reviews />
          </div>
        </div>
      </section>

      <section aria-labelledby="hinnasto-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <SectionHeading id="hinnasto-title" eyebrow="Hinnasto" title="Selkeät hinnat">
            <p>Hinnat sisältävät arvonlisäveron. Isommista töistä lasken mielelläni tarjouksen – se on veloitukseton.</p>
            <Link to="/hinnasto" className="link mt-4 inline-block">
              Hinnasto ja hinnoitteluperiaatteet
            </Link>
          </SectionHeading>
          <PriceTable compact />
        </div>
      </section>

      <FaqSection items={generalFaq} className="paper-grain border-t border-line" />

      <ClosingCta location="home_cta" />
    </>
  )
}
