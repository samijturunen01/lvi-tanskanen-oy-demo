/**
 * Etusivun hero – "text beside a collage of the work" (docs/PROJECT_STATUS.md → Creative direction):
 * the owner himself and two finished jobs in frames that lean like the brush wordmark. Signature
 * moment "Siveltimenveto": the logo's orange brush stroke paints itself under "myös iltaisin" and
 * one orange stroke sweeps across the collage (CSS, html.intro). Everything is readable and usable
 * from the first paint; endIntro() clears the class when the moment is over.
 */
import { useEffect } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Phone, Siren } from 'lucide-react'
import { endIntro, hasIntro } from '../core/intro'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { PhoneLink, ctaClick } from '../core/media/links'
import { site } from '../core/runtime'
import { emergency, googleRating, owner } from '../data/company'
import { Stars } from './blocks'

export function Hero() {
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1500)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section className="paper-grain relative overflow-hidden border-b border-line" aria-labelledby="hero-title">
      <div className="wrap grid gap-4 pt-4 pb-8 sm:gap-6 sm:pt-10 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:py-10 xl:gap-16">
        <div className="relative z-10">
          <p className="eyebrow text-orange-deep">Joensuu ja Pohjois-Karjala</p>
          <h1 id="hero-title" className="display-xl mt-3 sm:mt-4">
            Kodin isot ja pienet LVI-työt – <span className="hero-brush brush-mark">myös iltaisin</span>
          </h1>
          <p className="lead mt-4 max-w-xl text-muted sm:mt-6">
            Ilmalämpöpumput, putki- ja lämpöremontit, vesikalusteet, ilmanvaihdon nuohous ja uudiskohteet.{' '}
            <span className="max-sm:hidden">Katselmus ja tarjous veloituksetta – kysy rohkeasti!</span>
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
            <Link to="/yhteystiedot#lomake" className="btn btn-primary" onClick={ctaClick('hero', 'pyyda_tarjous')}>
              Pyydä ilmainen tarjous <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
            <PhoneLink phone={site.business.phone} location="hero" className="inline-flex min-h-11 items-center gap-2 font-display text-[1.4rem] font-extrabold italic hover:text-orange-deep">
              <Phone aria-hidden="true" className="size-5 text-orange-deep" />
              <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
          </div>
          <ul className="mt-6 hidden flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-muted sm:flex lg:mt-9">
            <li className="flex items-center gap-2">
              <Stars className="text-orange" />
              <span>
                <strong className="text-ink">{googleRating.rating}</strong> Googlessa ({googleRating.count} arvostelua)
              </span>
            </li>
            <li>
              <strong className="text-ink">{owner.experience}</strong> LVI-töistä
            </li>
            <li>Myös WhatsApp</li>
          </ul>
          <p className="mt-5 hidden items-center gap-2 text-[0.95rem] sm:flex">
            <Siren aria-hidden="true" className="size-4 text-orange-deep" />
            <span>
              Akuutti vika? Päivystys 24/7:{' '}
              <PhoneLink phone={emergency.phone} location="hero_emergency" className="link nowrap">
                {emergency.phone}
              </PhoneLink>
            </span>
          </p>
        </div>

        {/* The collage: owner + two finished jobs. Fixed heights by viewport keep it in the first screen. */}
        <div className="relative" aria-label="Kuvia LVI Tanskasen töistä" role="group">
          <div data-hero-photos className="grid h-[clamp(9.5rem,26svh,17rem)] grid-cols-[1.05fr_1fr_1fr] gap-2 sm:h-[clamp(15rem,40svh,24rem)] lg:h-[min(36rem,calc(100svh-12rem))] lg:grid-cols-[1.15fr_1fr] lg:grid-rows-2 lg:gap-3">
            <figure className="lean-frame relative overflow-hidden bg-sand lg:row-span-2">
              <ResponsiveImage
                name="simo"
                alt="Simo Tanskanen hymyilee LVI Tanskasen pakettiauton vieressä"
                sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 24vw, 34vw"
                priority
                fill
                imgClassName="h-full w-full object-cover object-[50%_20%]"
              />
            </figure>
            <figure className="lean-frame relative overflow-hidden bg-sand">
              <ResponsiveImage name="suihku-valmis" alt="Valmis suihkuseinä, jossa uppoasennettu suihkusekoittaja" sizes="(min-width: 1024px) 20vw, 32vw" fill imgClassName="h-full w-full object-cover object-[50%_30%]" />
            </figure>
            <figure className="lean-frame relative overflow-hidden bg-sand">
              <ResponsiveImage name="ilp-ulko-1" alt="Asennettu ilmalämpöpumpun ulkoyksikkö kuistin vieressä" sizes="(min-width: 1024px) 20vw, 32vw" fill imgClassName="h-full w-full object-cover" />
            </figure>
          </div>
          {/* Decorative: the orange edge and the one-time brush sweep. */}
          <span aria-hidden="true" className="hero-edge pointer-events-none absolute -bottom-2 left-[-0.6rem] h-2/3 w-2.5 origin-bottom bg-orange [transform:skewX(-7deg)] max-lg:hidden" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <span className="hero-sweep invisible absolute inset-y-[-10%] left-0 w-[30%] bg-orange [transform:translateX(-115%)_skewX(-12deg)]" />
          </span>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted sm:hidden">
            <Stars className="text-orange" /> {googleRating.rating} Googlessa · {owner.experience}
          </p>
        </div>
      </div>
    </section>
  )
}
