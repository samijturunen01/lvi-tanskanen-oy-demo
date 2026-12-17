/**
 * Brand primitives: the authentic logo (traced from the company's own logo file, public/brand),
 * eyebrows and section headings with the brush-stroke mark.
 */
import type { ReactNode } from 'react'
import { asset } from '../core/runtime'

/** The wordmark as an <img> of the SVG file: cached once for every page (speed rule §10). */
export function Logo({ light, className = '' }: { light?: boolean; className?: string }) {
  return (
    <img
      src={asset(light ? 'brand/logo-light.svg' : 'brand/logo.svg')}
      alt="LVI Tanskanen"
      width={1153}
      height={409}
      className={className}
      decoding="async"
    />
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
  className = '',
  dark,
  as: Tag = 'h2',
}: {
  id?: string
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  className?: string
  dark?: boolean
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={className}>
      {eyebrow ? <Eyebrow className={dark ? 'text-yellow' : 'text-orange-deep'}>{eyebrow}</Eyebrow> : null}
      <Tag id={id} className={`display-lg mt-3 ${dark ? 'text-white' : 'text-ink'}`}>
        {title}
      </Tag>
      {children ? <div className={`lead mt-5 max-w-2xl ${dark ? 'text-fog' : 'text-muted'}`}>{children}</div> : null}
    </div>
  )
}
