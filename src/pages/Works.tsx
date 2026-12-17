/**
 * Työnäytteet – the company's own work photos grouped by job, filterable by service; the three
 * same-view before/after pairs as comparison sliders, every photo opens in an accessible
 * full-screen viewer (<dialog>).
 */
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ctaClick } from '../core/media/links'
import { BeforeAfter } from '../components/BeforeAfter'
import { ClosingCta, PageHero } from '../components/blocks'
import { serviceById, services, type Photo, type ServiceId } from '../data/services'
import { works } from '../data/works'

type Filter = ServiceId | 'all'

function Viewer({ photos, index, onClose, onMove }: { photos: Photo[]; index: number | null; onClose: () => void; onMove: (i: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (index !== null && !d.open) d.showModal()
    if (index === null && d.open) d.close()
  }, [index])
  const photo = index !== null ? photos[index] : null
  const move = (step: number) => index !== null && onMove((index + step + photos.length) % photos.length)
  return (
    <dialog
      ref={dialog}
      aria-label="Kuvankatselu"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-night/95 p-0 text-white backdrop:bg-black/60"
    >
      {photo ? (
        <div className="grid h-full grid-rows-[auto_1fr_auto] gap-3 p-3 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-fog">
              {index! + 1} / {photos.length}
            </p>
            <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center gap-2 px-3 font-display text-lg font-bold" autoFocus>
              <X aria-hidden="true" className="size-6" /> Sulje
            </button>
          </div>
          <div className="relative min-h-0">
            <ResponsiveImage name={photo.name} alt={photo.alt} sizes="100vw" className="block h-full" imgClassName="mx-auto h-full w-auto max-w-full object-contain" />
          </div>
          <div className="flex items-center justify-between gap-4">
            <button type="button" onClick={() => move(-1)} className="btn btn-outline-light min-h-11 px-4">
              <ArrowLeft aria-hidden="true" className="size-5" /> Edellinen
            </button>
            <p className="hidden text-center text-sm text-fog sm:block">{photo.alt}</p>
            <button type="button" onClick={() => move(1)} className="btn btn-outline-light min-h-11 px-4">
              Seuraava <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}

export function WorksPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<{ photos: Photo[]; index: number } | null>(null)
  const list = works.filter((w) => filter === 'all' || w.service === filter)
  const used = services.filter((s) => works.some((w) => w.service === s.id))

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Työnäytteet' }]}
        eyebrow="Työnäytteet"
        title={
          <>
            Ennen, jälkeen ja <span className="brush-mark">työn alla</span>
          </>
        }
        lead={<p>Kuvia LVI Tanskasen omista kohteista Joensuun seudulta: putki- ja viemäriremontteja, lämmitystä, ilmanvaihtoa, kylpyhuoneita ja uudiskohteita.</p>}
      />

      <section aria-label="Työnäytteet" className="py-12 lg:py-16">
        <div className="wrap">
          <div role="group" aria-label="Suodata palvelun mukaan" className="flex flex-wrap gap-2">
            {[{ id: 'all' as Filter, label: 'Kaikki' }, ...used.map((s) => ({ id: s.id as Filter, label: s.short }))].map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 border-2 px-4 font-display text-[1.1rem] font-bold transition-colors ${filter === f.id ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted" aria-live="polite">
            {list.length} {list.length === 1 ? 'kohde' : 'kohdetta'}
          </p>

          <ul className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {list.map((w) => (
              <li key={w.id} data-work={w.id}>
                <article aria-labelledby={`work-${w.id}`}>
                  {w.beforeAfter ? (
                    <BeforeAfter before={w.beforeAfter.before} after={w.beforeAfter.after} aspect="aspect-[4/5] sm:aspect-[5/5]" sizes="(min-width: 768px) 44vw, calc(100vw - 2.5rem)" />
                  ) : (
                    <div className={`grid gap-2 ${w.photos.length > 1 ? 'grid-cols-2' : ''}`}>
                      {w.photos.slice(0, 4).map((p, i) => (
                        <button
                          key={p.name}
                          type="button"
                          onClick={() => setOpen({ photos: w.photos, index: i })}
                          className={`group relative overflow-hidden bg-sand ${w.photos.length === 1 ? 'aspect-[4/3]' : w.photos.length === 3 && i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/5]'}`}
                          aria-label={`Avaa kuva: ${p.alt}`}
                        >
                          <ResponsiveImage name={p.name} alt="" sizes="(min-width: 768px) 22vw, 46vw" fill imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                          <span aria-hidden="true" className="absolute right-2 bottom-2 grid size-9 place-items-center bg-ink/80 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                            <Maximize2 className="size-4" />
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                  <p className="mt-4 font-display text-sm font-bold tracking-wider text-orange-deep uppercase">{serviceById[w.service].short}</p>
                  <h2 id={`work-${w.id}`} className="display-sm mt-1">
                    {w.title}
                  </h2>
                  <p className="mt-2 text-muted">{w.text}</p>
                  <Link to={serviceById[w.service].path} className="link mt-3 inline-block text-[0.95rem]" onClick={ctaClick('works', w.id)}>
                    {serviceById[w.service].name}
                  </Link>
                </article>
              </li>
            ))}
          </ul>
          <p className="mt-14 text-sm text-muted">Kaikki kuvat ovat LVI Tanskasen omia, ja ne on julkaistu yrityksen Facebook-sivulla. Lisää kuvia ja videoita löydät Facebookista.</p>
        </div>
      </section>

      <Viewer photos={open?.photos ?? []} index={open ? open.index : null} onClose={() => setOpen(null)} onMove={(i) => setOpen((o) => (o ? { ...o, index: i } : o))} />

      <ClosingCta location="works_cta" />
    </>
  )
}
