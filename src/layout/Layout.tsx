/**
 * LVI Tanskanen layout: light header with the authentic brush wordmark, the phone number and the
 * quote CTA; dark crumpled-paper footer (the company's own post style) with the päivystys number
 * and the "Konseptidemo" notice; a phone-width action bar (call, WhatsApp, quote).
 */
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { ArrowRight, FileText, Menu, MessageCircle, Phone, Siren, X } from 'lucide-react'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { site } from '../core/runtime'
import { Logo } from '../components/brand'
import { emergency, links } from '../data/company'
import { services } from '../data/services'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block px-2 py-2 font-display text-[1.12rem] font-bold transition-colors 2xl:px-3 after:absolute after:inset-x-2 2xl:after:inset-x-3 after:-bottom-0.5 after:h-[5px] after:origin-left after:bg-[url('/brand/brush.svg')] after:bg-[length:100%_100%] after:transition-transform ${
    isActive ? 'text-ink after:scale-x-100' : 'text-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center justify-between border-b border-line py-3 font-display text-[1.7rem] font-extrabold italic ${isActive ? 'text-orange-deep' : 'text-ink'}`

/** Marks [data-reveal] elements once they scroll into view (IntersectionObserver only). */
function useReveals() {
  const { pathname } = useLocation()
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])')]
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.setAttribute('data-shown', ''))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-shown', '')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  useReveals()

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SkipLink>Siirry sisältöön</SkipLink>
      <header ref={header} className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="wrap flex h-16 items-center justify-between gap-4 xl:h-[5rem]">
          <HomeLink className="-ml-1 flex-none p-1">
            <Logo className="h-9 w-auto xl:h-11" />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden xl:block">
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <PhoneLink
              phone={site.business.phone}
              location="header"
              className="hidden min-h-11 items-center gap-2 px-2 font-display text-[1.2rem] font-extrabold italic text-ink hover:text-orange-deep 2xl:inline-flex"
            >
              <Phone aria-hidden="true" className="size-4" strokeWidth={2.5} />
              <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
            <Link to="/yhteystiedot#lomake" className="btn btn-primary hidden min-h-11 px-5 py-2 text-[1.08rem] sm:inline-flex" onClick={ctaClick('header', 'pyyda_tarjous')}>
              Pyydä tarjous
            </Link>
            <button {...menu.buttonProps} className="inline-flex min-h-11 items-center gap-2 px-2 font-display text-[1.15rem] font-bold text-ink xl:hidden">
              {menu.open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
              <span className="max-[379px]:sr-only">{menu.open ? 'Sulje' : 'Valikko'}</span>
            </button>
          </div>
        </div>
        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white xl:hidden"
        >
          <div className="wrap pt-2 pb-10">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileLink} />
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-4 sm:max-w-md">
              <Link to="/yhteystiedot#lomake" className="btn btn-primary w-full" onClick={ctaClick('mobile_menu', 'pyyda_tarjous')}>
                Pyydä tarjous <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
              <PhoneLink phone={site.business.phone} location="mobile_menu" className="btn btn-ghost w-full">
                <Phone aria-hidden="true" className="size-5" />
                <span>
                  Soita <span className="nowrap">{site.business.phone}</span>
                </span>
              </PhoneLink>
              <p className="flex items-start gap-2 text-sm text-muted">
                <Siren aria-hidden="true" className="mt-0.5 size-4 flex-none text-orange-deep" />
                <span>
                  Kiireellinen vika? Päivystys 24/7:{' '}
                  <PhoneLink phone={emergency.phone} location="mobile_menu_emergency" className="link nowrap" />
                </span>
              </p>
            </div>
          </div>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <footer className="crumple on-dark relative overflow-hidden pb-24 text-fog md:pb-0">
        <div className="wrap grid gap-12 pt-16 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light className="h-14 w-auto" />
            <p className="mt-6 max-w-xs">Kodin isot ja pienet LVI-työt Joensuussa ja koko Pohjois-Karjalassa – putkimies myös iltaisin.</p>
            <p className="mt-6 text-sm">
              Katselmus ja tarjous veloituksetta.
              <br />
              <span className="text-white">Kysy rohkeasti tarjous!</span>
            </p>
          </div>
          <div>
            <h2 className="eyebrow text-yellow">Yhteystiedot</h2>
            <ul className="mt-4 grid gap-2">
              <li>
                <PhoneLink phone={site.business.phone} location="footer" className="nowrap font-semibold text-white hover:underline" /> <span className="text-sm">(myös WhatsApp)</span>
              </li>
              <li>
                <EmailLink email={site.business.email} location="footer" className="text-[0.88rem] break-all text-white hover:underline" />
              </li>
              <li className="pt-2 text-sm">Toiminta-alue: Joensuu ja Pohjois-Karjala</li>
            </ul>
            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="font-display text-lg font-bold text-yellow">{emergency.name}</p>
              <PhoneLink phone={emergency.phone} location="footer_emergency" className="font-display text-[1.6rem] font-extrabold italic text-white hover:underline">
                <span className="nowrap">{emergency.phone}</span>
              </PhoneLink>
            </div>
          </div>
          <div>
            <h2 className="eyebrow text-yellow">Palvelut</h2>
            <ul className="mt-4 grid gap-2">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="hover:text-white hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/paivystys" className="hover:text-white hover:underline">
                  Päivystys 24/7
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-yellow">Sivut</h2>
            <ul className="mt-4 grid gap-2">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <ExternalLink href={links.facebook} className="link-light">
                  Facebook
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="wrap flex flex-col gap-3 border-t border-white/15 pt-6 pb-10 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {site.business.legalName} · Y-tunnus {site.business.businessId}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <PrivacyLink className="text-white underline underline-offset-4" />
            <DemoNotice className="text-fog">– Hades Designin ehdotus uudeksi verkkosivustoksi, ei yrityksen virallinen sivusto.</DemoNotice>
          </p>
        </div>
      </footer>

      {/* Phone-width action bar: call, WhatsApp and the quote request within one thumb's reach. */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_auto_auto] gap-3 border-t border-line bg-white/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <PhoneLink phone={site.business.phone} location="mobile_bar" className="btn btn-primary min-h-12 w-full px-3 text-[1.1rem]">
          <Phone aria-hidden="true" className="size-5" />
          <span>
            Soita <span className="nowrap">{site.business.phone}</span>
          </span>
        </PhoneLink>
        <ExternalLink href={links.whatsapp} className="btn btn-ghost min-h-12 px-3" onClick={ctaClick('mobile_bar', 'whatsapp')} aria-label="WhatsApp-viesti">
          <MessageCircle aria-hidden="true" className="size-5" />
        </ExternalLink>
        <Link to="/yhteystiedot#lomake" className="btn btn-ghost min-h-12 px-3" onClick={ctaClick('mobile_bar', 'pyyda_tarjous')}>
          <FileText aria-hidden="true" className="size-5" />
          <span className="max-[379px]:sr-only">Tarjous</span>
        </Link>
      </div>
    </div>
  )
}
