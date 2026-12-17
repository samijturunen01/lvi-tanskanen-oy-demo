/**
 * Palveluvalitsin – tab-style service list (Prompt §9):
 *  - every panel sits in one grid cell, so the area keeps the height of the tallest panel and
 *    selecting a service never moves the page below it;
 *  - a mouse hover previews a service after a short intent delay without selecting it; the preview
 *    stays while the pointer moves into the content and returns to the selection when the pointer
 *    leaves the whole selector; touch, pen and keyboard keep the normal tab behaviour.
 */
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Check } from 'lucide-react'
import { track } from '../core/analytics'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ctaClick } from '../core/media/links'
import { services, type ServiceId } from '../data/services'

const HOVER_DELAY = 100

export function ServiceSelector() {
  const base = useId()
  const [selected, setSelected] = useState<ServiceId>(services[0].id)
  const [preview, setPreview] = useState<ServiceId | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const shown = preview ?? selected

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const select = (id: ServiceId) => {
    window.clearTimeout(timer.current)
    setPreview(null)
    if (id !== selected) track('service_interest', { service: id, location: 'home_selector' })
    setSelected(id)
  }

  const onTabPointerEnter = (id: ServiceId) => (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPreview(id === selected ? null : id), HOVER_DELAY)
  }
  const onTabPointerLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
  }
  const onSelectorLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    setPreview(null)
  }

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const last = services.length - 1
    const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (index === last ? 0 : index + 1) : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (index === 0 ? last : index - 1) : e.key === 'Home' ? 0 : e.key === 'End' ? last : -1
    if (next < 0) return
    e.preventDefault()
    select(services[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-10" onPointerLeave={onSelectorLeave} data-service-selector>
      <div role="tablist" aria-label="Palvelut" aria-orientation="vertical" className="grid content-start gap-1.5">
        {services.map((s, i) => {
          const isSelected = s.id === selected
          const isPreview = preview === s.id
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${s.id}`}
              aria-selected={isSelected}
              aria-controls={`${base}-panel-${s.id}`}
              tabIndex={isSelected ? 0 : -1}
              data-preview={isPreview ? '' : undefined}
              onClick={() => select(s.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              onPointerEnter={onTabPointerEnter(s.id)}
              onPointerLeave={onTabPointerLeave}
              className={`group relative flex min-h-16 items-center gap-4 px-5 py-3 text-left transition-colors ${
                isSelected ? 'bg-ink text-white' : isPreview ? 'bg-orange-soft text-ink' : 'bg-white text-ink shadow-[0_0_0_1px_var(--color-line)] hover:bg-sand'
              }`}
            >
              <span aria-hidden="true" className={`display w-8 flex-none text-[1.6rem] leading-none ${isSelected ? 'text-orange' : 'text-orange-deep'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-display text-[1.35rem] leading-tight font-bold">{s.name}</span>
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 right-0 w-1.5 origin-top bg-orange transition-transform ${isSelected ? 'scale-y-100' : isPreview ? 'scale-y-50' : 'scale-y-0'}`}
              />
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)]">
        {services.map((s) => {
          const visible = s.id === shown
          return (
            <div
              key={s.id}
              role="tabpanel"
              id={`${base}-panel-${s.id}`}
              aria-labelledby={`${base}-tab-${s.id}`}
              data-panel={s.id}
              data-shown={visible ? '' : undefined}
              inert={!visible}
              className={`[grid-area:1/1] grid gap-6 bg-white p-5 shadow-[0_0_0_1px_var(--color-line)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] sm:p-7 ${visible ? 'visible' : 'invisible'}`}
            >
              <div className="lean-frame-soft relative aspect-[4/5] overflow-hidden bg-sand sm:aspect-auto sm:min-h-full">
                <ResponsiveImage name={s.cover.name} alt={s.cover.alt} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 4.5rem)" fill imgClassName="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col">
                <h3 className="display-md">{s.name}</h3>
                <p className="mt-3 text-muted">{s.summary}</p>
                <ul className="mt-5 grid gap-2.5">
                  {s.includes.slice(0, 4).map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 size-4 flex-none text-orange-deep" strokeWidth={3} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
                  <Link to={s.path} className="btn btn-primary" onClick={ctaClick('home_selector', s.id)}>
                    Lue lisää <ArrowRight aria-hidden="true" className="size-5" />
                  </Link>
                  <Link to={`/yhteystiedot?palvelu=${s.formValue}#lomake`} className="link" onClick={ctaClick('home_selector_quote', s.id)}>
                    Pyydä tarjous
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
