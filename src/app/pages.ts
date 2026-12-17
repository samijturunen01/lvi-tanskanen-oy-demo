/**
 * PROJECT WIRING: layout, 404 page and route id → page component (src/routes.ts).
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { CompanyPage } from '../pages/Company'
import { ContactPage } from '../pages/Contact'
import { EmergencyPage } from '../pages/Emergency'
import { HomePage } from '../pages/Home'
import { NotFoundPage as NotFound, PrivacyPage } from '../pages/Misc'
import { PricesPage } from '../pages/Prices'
import { IlpPage, IvPage, KylpyPage, PutkiPage, UudisPage } from '../pages/ServiceDetail'
import { ServicesPage } from '../pages/Services'
import { WorksPage } from '../pages/Works'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
/** Route id → page component (every page route needs one). */
export const pages: Record<string, ComponentType> = {
  home: HomePage,
  services: ServicesPage,
  ilmalampopumput: IlpPage,
  putkiremontit: PutkiPage,
  kylpyhuoneet: KylpyPage,
  ilmanvaihto: IvPage,
  uudiskohteet: UudisPage,
  emergency: EmergencyPage,
  prices: PricesPage,
  works: WorksPage,
  company: CompanyPage,
  contact: ContactPage,
  privacy: PrivacyPage,
}
