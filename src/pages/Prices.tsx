/**
 * Hinnasto – the company's price list of 7.5.2026 (VAT included), what is free and how a price is
 * built. Older 2025 prices (VAT 0 %) are superseded and not shown (docs/CONTENT_SOURCES.md).
 */
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ctaClick } from '../core/media/links'
import { SectionHeading } from '../components/brand'
import { ClosingCta, FaqSection, PageHero, PriceTable } from '../components/blocks'
import { prices } from '../data/company'
import { generalFaq } from '../data/services'

export function PricesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Hinnasto' }]}
        eyebrow={`Hinnasto ${prices.published}`}
        title={
          <>
            Selkeät hinnat, <span className="brush-mark">tarjous ilmaiseksi</span>
          </>
        }
        lead={<p>Tuntiveloitus, kilometrikorvaukset ja päivystystyöt. Kaikki hinnat sisältävät arvonlisäveron 25,5 %. Isommista töistä lasken mielelläni tarjouksen.</p>}
      >
        <Link to="/yhteystiedot#lomake" className="btn btn-primary" onClick={ctaClick('prices_hero', 'pyyda_tarjous')}>
          Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
        </Link>
      </PageHero>

      <section aria-labelledby="hinnat-title" className="py-16 lg:py-24">
        <div className="wrap">
          <h2 id="hinnat-title" className="sr-only">
            Hinnat
          </h2>
          <PriceTable />
        </div>
      </section>

      <section aria-labelledby="ilmaiseksi-title" className="paper-grain border-y border-line py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-3">
          <SectionHeading id="ilmaiseksi-title" eyebrow="Mikä on ilmaista" title="Katselmus ja tarjous veloituksetta" className="lg:col-span-1" />
          <div className="card p-7">
            <h3 className="font-display text-[1.45rem] font-bold">Katselmus</h3>
            <p className="mt-2 text-muted">Simo käy katsomassa kohteen ja kuulee toiveesi. Katselmuksesta ei veloiteta.</p>
          </div>
          <div className="card p-7">
            <h3 className="font-display text-[1.45rem] font-bold">Tarjous</h3>
            <p className="mt-2 text-muted">Saat tarjouksen työstä ennen kuin mitään tilataan – kysy rohkeasti tarjous.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="muodostuu-title" className="py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading id="muodostuu-title" eyebrow="Hinnoitteluperiaate" title="Näin hinta muodostuu" />
          <ul className="grid gap-4">
            <li className="card p-6">
              <p className="font-display text-[1.35rem] font-bold">Työ</p>
              <p className="mt-1 text-muted">Tuntiveloitus {prices.work[0].price}/h, tai tarjouksen mukainen hinta.</p>
            </li>
            <li className="card p-6">
              <p className="font-display text-[1.35rem] font-bold">Matka</p>
              <p className="mt-1 text-muted">
                Joensuun keskustan 10 km säteellä kiinteä kilometrikertakorvaus {prices.work[1].price} käynniltä. Sen ylittävältä osalta {prices.work[2].price}/km.
              </p>
            </li>
            <li className="card p-6">
              <p className="font-display text-[1.35rem] font-bold">Tarvikkeet</p>
              <p className="mt-1 text-muted">Laitteiden ja tarvikkeiden hinnat, kuten ilmalämpöpumppu tai vesikaluste, käydään läpi tarjouksessa.</p>
            </li>
          </ul>
        </div>
      </section>

      <FaqSection items={generalFaq} className="paper-grain border-t border-line" />

      <ClosingCta location="prices_cta" />
    </>
  )
}
