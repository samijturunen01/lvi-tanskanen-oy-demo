/**
 * Ennen / jälkeen -vertailu of the company's own before-and-after photos (same view, same job).
 * A native range input drives the divider, so mouse, touch and keyboard all work and screen
 * readers announce the position. Without JavaScript both photos are shown side by side.
 */
import { useId, useState } from 'react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { useIsClient } from '../core/hooks/useIsClient'
import type { Photo } from '../data/services'

export function BeforeAfter({ before, after, aspect = 'aspect-[4/5]', sizes, className = '' }: { before: Photo; after: Photo; aspect?: string; sizes: string; className?: string }) {
  const id = useId()
  const isClient = useIsClient()
  const [pos, setPos] = useState(50)

  if (!isClient) {
    return (
      <div className={`grid grid-cols-2 gap-2 ${className}`}>
        {[before, after].map((p, i) => (
          <figure key={p.name} className={`relative overflow-hidden bg-sand ${aspect}`}>
            <ResponsiveImage name={p.name} alt={p.alt} sizes={sizes} fill imgClassName="h-full w-full object-cover" />
            <figcaption className="absolute top-3 left-3 bg-ink px-2.5 py-1 font-display text-sm font-bold tracking-wider text-white uppercase">{i === 0 ? 'Ennen' : 'Jälkeen'}</figcaption>
          </figure>
        ))}
      </div>
    )
  }

  return (
    <div className={`relative select-none ${className}`} data-before-after>
      <div className={`relative overflow-hidden bg-sand outline-offset-4 has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-orange-deep ${aspect}`}>
        <ResponsiveImage name={after.name} alt={after.alt} sizes={sizes} fill imgClassName="h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <ResponsiveImage name={before.name} alt={before.alt} sizes={sizes} fill imgClassName="h-full w-full object-cover" />
        </div>
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-orange shadow-[0_0_0_1px_rgb(0_0_0/0.25)]" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 -skew-x-10 place-items-center bg-orange font-display text-lg font-extrabold text-ink shadow-[3px_3px_0_var(--color-ink)]">
            ⇆
          </span>
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 bg-ink px-2.5 py-1 font-display text-sm font-bold tracking-wider text-white uppercase">
          Ennen
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 bg-orange px-2.5 py-1 font-display text-sm font-bold tracking-wider text-ink uppercase">
          Jälkeen
        </span>
        <label htmlFor={id} className="sr-only">
          Vertaa ennen ja jälkeen -kuvia: siirrä jakajaa
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-valuetext={`Ennen-kuvaa näkyy ${pos} prosenttia`}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
    </div>
  )
}
