/**
 * LVI Tanskanen Oy – customer-specific browser tests: verified contact details and the päivystys
 * number, the first screen (H1, CTA, phone and the hero collage), the hero collage staying inside
 * the hero, the service selector (constant height, keyboard, mouse-only hover preview), the quote
 * form (first on the contact page, preselection, demo delivery), the before/after slider, the work
 * filters and viewer, the review sources, the signature intro and whole words in display text.
 */
import { expect, test, type Page } from '@playwright/test'
import { pages, ready, trackErrors, url } from '../starter/helpers'

const PHONE = 'tel:+358449722865'
const EMERGENCY = 'tel:+358406687237'

/** The hero collage is fully visible in the first screen, above the phone action bar. */
async function heroPhotosInFirstScreen(page: Page) {
  return page.evaluate(() => {
    const bar = [...document.querySelectorAll<HTMLElement>('div.fixed.bottom-0')].find((b) => getComputedStyle(b).display !== 'none')
    const limit = bar ? bar.getBoundingClientRect().top : window.innerHeight
    const el = document.querySelector<HTMLElement>('[data-hero-photos]')
    if (!el) return false
    const r = el.getBoundingClientRect()
    return r.top >= 0 && r.bottom <= limit + 1 && r.height > 100
  })
}

test('home: H1, value proposition, quote CTA and phone are in the first screen', async ({ page }) => {
  await page.goto(url('/'))
  const h1 = page.locator('h1')
  await expect(h1).toContainText('LVI-työt')
  await expect(h1).toContainText('myös iltaisin')
  await expect(h1).toBeInViewport()
  await expect(page.locator('#main').getByRole('link', { name: /Pyydä ilmainen tarjous/ })).toBeInViewport()
  await expect(page.locator(`a[href="${PHONE}"]:visible`).first()).toBeInViewport()
})

test('home: the hero collage is fully visible without scrolling and stays inside the hero', async ({ page, isMobile }) => {
  test.skip(isMobile, 'sets its own viewports')
  for (const [width, height] of [
    [1920, 1080],
    [1536, 864],
    [1366, 768],
    [1280, 720],
    [1024, 768],
    [390, 844],
    [360, 740],
  ] as const) {
    await page.setViewportSize({ width, height })
    await page.goto(url('/'))
    await ready(page)
    expect(await heroPhotosInFirstScreen(page), `hero photos at ${width}×${height}`).toBe(true)
    await expect(page.locator('h1'), `H1 at ${width}×${height}`).toBeInViewport({ ratio: 1 })
    const inside = await page.evaluate(() => {
      const hero = document.querySelector('#main > section')!.getBoundingClientRect()
      return [...document.querySelectorAll('[data-hero-photos] figure')].every((f) => {
        const r = f.getBoundingClientRect()
        return r.left >= hero.left + 12 && r.right <= hero.right - 12 && r.top >= hero.top + 12 && r.bottom <= hero.bottom - 12
      })
    })
    expect(inside, `collage frames inside the hero at ${width}×${height}`).toBe(true)
  }
})

test('verified contact details and the päivystys number on every page', async ({ page }) => {
  for (const route of pages.filter((r) => r.id !== 'privacy')) {
    await page.goto(url(route.path))
    await expect(page.locator(`a[href="${PHONE}"]`).first(), route.path).toBeAttached()
    await expect(page.locator(`footer a[href="${EMERGENCY}"]`), route.path).toBeAttached()
    await expect(page.locator('footer')).toContainText('3618384-9')
    await expect(page.locator('footer')).toContainText('simo.tanskanen@lvi-tanskanen.com')
  }
})

test('no street address is published (the company works at the customer’s site)', async ({ page }) => {
  for (const route of pages) {
    await page.goto(url(route.path))
    await expect(page.locator('body'), route.path).not.toContainText('Tuulikinkatu')
  }
})

test('service selector: constant height, keyboard, and a mouse hover preview that does not select', async ({ page, isMobile }) => {
  await page.goto(url('/'))
  await ready(page)
  const selector = page.locator('[data-service-selector]')
  const tabs = selector.locator('[role="tab"]')
  const count = await tabs.count()
  expect(count).toBe(5)
  const below = page.locator('#prosessi-title')
  await tabs.first().scrollIntoViewIfNeeded()
  const start = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  for (let i = 0; i < count; i++) {
    await tabs.nth(i).click()
    await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
    const now = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
    expect(Math.abs(now - start), `content below moved for option ${i}`).toBeLessThan(1)
  }
  await tabs.first().click()
  await tabs.first().focus()
  await page.keyboard.press('ArrowDown')
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
  await expect(tabs.nth(1)).toBeFocused()
  await page.keyboard.press('End')
  await expect(tabs.nth(count - 1)).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('Home')
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')

  const shownPanel = () => selector.locator('[role="tabpanel"][data-shown]').getAttribute('data-panel')
  if (isMobile) return
  // Mouse hover previews without selecting; leaving the selector returns to the selection.
  await tabs.nth(2).hover()
  await expect.poll(shownPanel).toBe('kylpy')
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await expect(tabs.nth(2)).toHaveAttribute('data-preview', '')
  const now = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  expect(Math.abs(now - start), 'preview moved the page').toBeLessThan(1)
  // Moving into the content keeps the preview.
  await selector.locator('[role="tabpanel"][data-shown] h3').hover()
  await expect.poll(shownPanel).toBe('kylpy')
  await page.mouse.move(5, 5)
  await expect.poll(shownPanel).toBe('ilp')
})

test('contact: the quote form is the first content after the page heading', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  const order = await page.evaluate(() => {
    const sections = [...document.querySelectorAll('#main > section, #main > div, #main > aside')]
    return sections.slice(0, 2).map((s) => (s.querySelector('h1') ? 'heading' : s.querySelector('form[data-form]') ? 'form' : 'other'))
  })
  expect(order).toEqual(['heading', 'form'])
})

test('contact: a service link preselects the form, and the demo sends nothing', async ({ page, baseURL }) => {
  const errors = trackErrors(page)
  const external: string[] = []
  page.on('request', (r) => {
    if (new URL(r.url()).origin !== new URL(baseURL!).origin) external.push(r.url())
  })
  await page.goto(url('/palvelut/ilmanvaihto'))
  await ready(page)
  await page.locator('#main').getByRole('link', { name: 'Pyydä tarjous' }).first().click()
  await expect(page).toHaveURL(/yhteystiedot\?palvelu=ilmanvaihto#lomake/)
  const form = page.locator('form[data-form]')
  await expect(form.locator('select')).toHaveValue('ilmanvaihto')
  await form.getByRole('button', { name: /Lähetä tarjouspyyntö/ }).click()
  await expect(page.locator('[data-error-summary]')).toBeVisible()
  await form.locator('textarea').fill('Rivitaloasunnon ilmanvaihdon nuohous ja säätö.')
  await form.getByLabel('Kohteen paikkakunta').fill('Joensuu')
  await form.getByLabel(/^Nimi/).fill('Testi Henkilö')
  await form.getByLabel(/^Puhelinnumero/).fill('040 123 4567')
  await form.getByRole('button', { name: /Lähetä tarjouspyyntö/ }).click()
  await expect(page.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(external).toEqual([])
  expect(errors).toEqual([])
})

test('before/after slider moves with the keyboard', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const slider = page.locator('[data-before-after] input[type="range"]').first()
  await slider.focus()
  await expect(slider).toHaveValue('50')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await expect(slider).toHaveValue('52')
  await page.keyboard.press('Home')
  await expect(slider).toHaveValue('0')
})

test('work samples: filters narrow the list and photos open in the viewer', async ({ page }) => {
  await page.goto(url('/tyonaytteet'))
  await ready(page)
  const items = page.locator('[data-work]')
  const all = await items.count()
  expect(all).toBeGreaterThan(10)
  await page.getByRole('button', { name: 'Kylpyhuoneet' }).click()
  await expect(page.getByRole('button', { name: 'Kylpyhuoneet' })).toHaveAttribute('aria-pressed', 'true')
  const some = await items.count()
  expect(some).toBeGreaterThan(0)
  expect(some).toBeLessThan(all)
  await page.getByRole('button', { name: /^Avaa kuva/ }).first().click()
  const dialog = page.getByRole('dialog', { name: 'Kuvankatselu' })
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText(`1 / `)
  await dialog.getByRole('button', { name: /Seuraava/ }).click()
  await expect(dialog).toContainText('2 / ')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await page.getByRole('button', { name: 'Kaikki' }).click()
  expect(await items.count()).toBe(all)
})

test('reviews show their sources, the true Google rating and links', async ({ page }) => {
  await page.goto(url('/'))
  const reviews = page.locator('#arviot-title').locator('xpath=ancestor::section')
  await expect(reviews).toContainText('5,0')
  await expect(reviews).toContainText('5 arvostelua')
  await expect(reviews).toContainText('Facebook-suositus')
  await expect(reviews).toContainText('poimittu sellaisinaan')
  await expect(reviews.locator('a[href^="https://search.google.com/local/reviews"]')).toBeAttached()
  await expect(reviews.locator('a[href="https://www.facebook.com/LVI.Tanskanen/reviews"]')).toBeAttached()
})

test('signature intro plays on a fresh home load and ends; internal navigation does not replay it', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop only')
  await page.goto(url('/'))
  expect(await page.evaluate(() => document.documentElement.classList.contains('intro'))).toBe(true)
  await expect(page.getByRole('link', { name: /Pyydä ilmainen tarjous/ })).toBeVisible()
  await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('intro')), { timeout: 4000 }).toBe(false)
  await page.locator('[data-nav="main"]').getByRole('link', { name: 'Hinnasto' }).click()
  await page.locator('[data-nav="main"]').getByRole('link', { name: 'Etusivu' }).click()
  await expect(page.locator('h1')).toContainText('LVI-työt')
  expect(await page.evaluate(() => document.documentElement.classList.contains('intro'))).toBe(false)
})

test('display text never splits a word across lines', async ({ page, isMobile }) => {
  test.skip(isMobile, 'sets its own viewports')
  test.setTimeout(240_000)
  for (const width of [320, 360, 390, 768, 1024, 1366]) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of pages) {
      await page.goto(url(route.path))
      const broken = await page.evaluate(() => {
        const out: string[] = []
        for (const el of document.querySelectorAll<HTMLElement>('h1, h2, h3, .btn, nav a, dd, summary, [role="tab"]')) {
          if (!el.offsetParent) continue
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
          let node: Node | null
          while ((node = walker.nextNode())) {
            const text = node.textContent ?? ''
            const re = /[\p{L}\d]+/gu
            let m: RegExpExecArray | null
            while ((m = re.exec(text))) {
              const range = document.createRange()
              range.setStart(node, m.index)
              range.setEnd(node, m.index + m[0].length)
              const tops = new Set([...range.getClientRects()].map((r) => Math.round(r.top)))
              if (tops.size > 1) out.push(m[0])
            }
          }
        }
        return out
      })
      expect(broken, `${route.path} at ${width}px`).toEqual([])
    }
  }
})
