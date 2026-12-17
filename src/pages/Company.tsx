/**
 * Yritys – the person behind the company (sole entrepreneur), its short history from the
 * company's own posts, the way of working, reviews and LVI-APU 24/7.
 */
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ExternalLink } from '../core/media/links'
import { site } from '../core/runtime'
import { SectionHeading } from '../components/brand'
import { ClosingCta, PageHero, Reviews } from '../components/blocks'
import { emergency, links, owner } from '../data/company'

const timeline = [
  { when: 'Toukokuu 2025', text: 'Simo Tanskanen ryhtyy täysipäiväiseksi LVI-yrittäjäksi toiminimellä LVI Tanskanen.' },
  { when: 'Syksy 2025', text: 'Töitä tehdään iltaisin, viikonloppuisin ja tarvittaessa päivystysluontoisesti – vikapäivystys normaalisti 24/7.' },
  { when: 'Huhtikuu 2026', text: 'Työmäärien kasvaessa toiminta jatkuu LVI Tanskanen Oy:nä. Kalusto päivitetään isompaan.' },
  { when: 'Kesäkuu 2026', text: 'Päivystykselle oma numero. Päivystys palvelee myös juhannuksena ja muina pyhinä.' },
  { when: 'Syyskuu 2026', text: 'LVI-APU 24/7: kolmen paikallisen LVI-yrittäjän yhteinen päivystys aloittaa.' },
]

export function CompanyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Yritys' }]}
        eyebrow="LVI Tanskanen Oy"
        title={
          <>
            Putkimies <span className="brush-mark">myös iltaisin</span>
          </>
        }
        lead={
          <p>
            LVI Tanskanen on Simo Tanskasen yritys Joensuusta. Simolla on {owner.experience} LVI-alan suuremmista ja pienemmistä töistä – ja töiden sopiminen ja tekeminen onnistuu joustavasti myös iltaisin ja viikonloppuisin.
          </p>
        }
        aside={
          <figure className="lean-frame-soft relative aspect-[4/5] w-full max-w-sm overflow-hidden bg-sand lg:max-w-none">
            <ResponsiveImage name="simo" alt="Simo Tanskanen LVI Tanskasen pakettiauton vieressä" sizes="(min-width: 1024px) 34vw, (min-width: 640px) 24rem, calc(100vw - 2.5rem)" priority fill imgClassName="h-full w-full object-cover object-[50%_20%]" />
          </figure>
        }
      />

      <section aria-labelledby="tapa-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHeading id="tapa-title" eyebrow="Näin teen töitä" title="Sama mies puhelimessa ja työmaalla">
            <p>Pienessä yrityksessä et ole jonossa numerolla. Soitat tai laitat WhatsAppia Simolle, hän tulee katsomaan kohteen ja tekee työn.</p>
          </SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              ['Isot ja pienet työt', 'Hanan vaihdosta kylpyhuoneen putkitukseen ja uuden talon talotekniikkaan.'],
              ['Joustavat ajat', 'Töitä tehdään myös iltaisin ja viikonloppuisin – asiakkaan aikataulun mukaan.'],
              ['Veloitukseton katselmus', 'Katselmus ja tarjous eivät maksa mitään. Kysy rohkeasti tarjous.'],
              ['Koko Pohjois-Karjala', 'Joensuun lisäksi koko maakunnan alueella, kilometrikorvaukset hinnaston mukaan.'],
            ].map(([t, d]) => (
              <li key={t} className="card p-6">
                <span aria-hidden="true" className="brush-rule w-12" />
                <h3 className="mt-4 font-display text-[1.4rem] font-bold">{t}</h3>
                <p className="mt-1 text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="historia-title" className="crumple on-dark py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-20">
          <div>
            <SectionHeading id="historia-title" eyebrow="Tähän asti" title="Toiminimestä osakeyhtiöksi" dark>
              <p>Työmäärien kasvaessa oli aika päivittää yritysmuotoa – ja samalla kalustoa pykälää järeämpään.</p>
            </SectionHeading>
            <ol className="mt-10 border-l-2 border-orange">
              {timeline.map((t) => (
                <li key={t.when} className="relative pb-7 pl-7 last:pb-0">
                  <span aria-hidden="true" className="absolute top-2 -left-[7px] size-3 -skew-x-12 bg-yellow" />
                  <p className="font-display text-lg font-bold text-yellow">{t.when}</p>
                  <p className="mt-1 text-fog">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <figure className="lean-frame-soft relative col-span-2 aspect-[16/9] overflow-hidden bg-night-2">
              <ResponsiveImage name="pakettiauto-uusi" alt="Simo Tanskanen uuden valkoisen pakettiauton vieressä, kyljessä LVI Tanskanen -logo" sizes="(min-width: 1024px) 46vw, calc(100vw - 2.5rem)" fill imgClassName="h-full w-full object-cover" />
            </figure>
            <figure className="relative aspect-square overflow-hidden bg-night-2">
              <ResponsiveImage name="sailio" alt="Simo Tanskanen suojapuvussa töissä säiliön sisällä, peukku pystyssä" sizes="(min-width: 1024px) 23vw, 46vw" fill imgClassName="h-full w-full object-cover" />
            </figure>
            <figure className="relative aspect-square overflow-hidden bg-night-2">
              <ResponsiveImage name="ilp-pakettiauto" alt="Ilmalämpöpumppujen pakkauksia ja työkaluja pakettiauton tavaratilassa" sizes="(min-width: 1024px) 23vw, 46vw" fill imgClassName="h-full w-full object-cover object-[50%_60%]" />
            </figure>
          </div>
        </div>
      </section>

      <section aria-labelledby="arviot-title" className="py-16 lg:py-24">
        <div className="wrap">
          <SectionHeading id="arviot-title" eyebrow="Asiakkailta" title="Mitä asiakkaat sanovat" />
          <div className="mt-10">
            <Reviews />
          </div>
        </div>
      </section>

      <section aria-labelledby="apu-title" className="paper-grain border-y border-line py-16 lg:py-20">
        <div className="wrap grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <SectionHeading id="apu-title" eyebrow={emergency.name} title="Päivystys yhdessä paikallisten yrittäjien kanssa">
            <p>
              {emergency.partners.join(', ').replace(/, ([^,]*)$/, ' ja $1')} päivystävät yhteisessä numerossa {emergency.phone} – myös pyhinä.
            </p>
          </SectionHeading>
          <div className="flex flex-wrap gap-4 lg:justify-end">
            <Link to="/paivystys" className="btn btn-ghost">
              Päivystys 24/7 <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="tiedot-title" className="py-14">
        <div className="wrap">
          <h2 id="tiedot-title" className="display-sm">
            Yritystiedot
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
              <dd className="font-semibold">{site.business.address.city}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Somessa</dt>
              <dd>
                <ExternalLink href={links.facebook} className="link">
                  Facebook: LVI Tanskanen Oy
                </ExternalLink>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <ClosingCta location="company_cta" />
    </>
  )
}
