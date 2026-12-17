/**
 * Palvelut – overview of the five services as an editorial list (photo, summary, what is
 * included), each leading to its own page and to the quote form with the service preselected.
 */
import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ctaClick } from '../core/media/links'
import { ClosingCta, EmergencyStrip, PageHero } from '../components/blocks'
import { services } from '../data/services'

export function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Palvelut' }]}
        eyebrow="Palvelut"
        title={
          <>
            Kaikki kodin <span className="brush-mark">isot ja pienet</span> LVI-työt
          </>
        }
        lead={<p>Monipuoliset LVI-työt Joensuussa ja koko Pohjois-Karjalassa – yhden hanan vaihdosta uuden talon talotekniikkaan. Katselmus ja tarjous veloituksetta.</p>}
      >
        <Link to="/yhteystiedot#lomake" className="btn btn-primary" onClick={ctaClick('services_hero', 'pyyda_tarjous')}>
          Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
        </Link>
      </PageHero>

      <EmergencyStrip location="services_strip" />

      <div className="py-10 lg:py-16">
        {services.map((s, i) => (
          <section key={s.id} aria-labelledby={`palvelu-${s.id}`} className="py-10 lg:py-14">
            <div className={`wrap grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16 ${i % 2 ? 'lg:[&>figure]:order-2' : ''}`}>
              <figure className="lean-frame-soft relative aspect-[4/3] overflow-hidden bg-sand" data-reveal>
                <ResponsiveImage name={s.cover.name} alt={s.cover.alt} sizes="(min-width: 1024px) 44vw, calc(100vw - 2.5rem)" fill imgClassName="h-full w-full object-cover" />
              </figure>
              <div>
                <p aria-hidden="true" className="display text-[3rem] leading-none text-orange">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h2 id={`palvelu-${s.id}`} className="display-lg mt-2">
                  {s.name}
                </h2>
                <p className="lead mt-4 text-muted">{s.summary}</p>
                <ul className="mt-6 grid gap-2.5">
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 size-4 flex-none text-orange-deep" strokeWidth={3} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link to={s.path} className="btn btn-primary">
                    {s.short}: lue lisää <ArrowRight aria-hidden="true" className="size-5" />
                  </Link>
                  <Link to={`/yhteystiedot?palvelu=${s.formValue}#lomake`} className="link" onClick={ctaClick('services_list', s.id)}>
                    Pyydä tarjous
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <ClosingCta location="services_cta" />
    </>
  )
}
