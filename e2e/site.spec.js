import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import seo from '../src/data/seo.json' with { type: 'json' }

for (const route of ['/', '/portfolio', '/reserver', '/contact', '/mentions-legales', '/cgv']) {
  test(`page ${route} : titre, aucune erreur, accessibilité`, async ({ page }) => {
    const errors = []
    page.on('console', m => m.type() === 'error' && errors.push(m.text()))
    page.on('pageerror', e => errors.push(e.message))

    const res = await page.goto(route)
    expect(res.status()).toBe(200)
    await expect(page.locator('h1')).toBeVisible()
    expect(new URL(page.url()).pathname).toBe(route)

    const { violations } = await new AxeBuilder({ page }).analyze()
    expect(violations.filter(v => ['serious', 'critical'].includes(v.impact))).toEqual([])
    expect(errors).toEqual([])
  })
}

test('menu : ordinateur et téléphone', async ({ page }) => {
  await page.goto('/')
  const nav = page.getByRole('navigation', { name: 'Navigation principale' })
  for (const [label, path] of [['Portfolio', '/portfolio'], ['Contact', '/contact'], ['Réserver', '/reserver']]) {
    await nav.getByRole('link', { name: label }).click()
    await expect(page).toHaveURL(path)
  }

  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
  await page.locator('#menu-mobile').getByRole('link', { name: 'Portfolio' }).click()
  await expect(page).toHaveURL('/portfolio')
})

test('réservation : aucun appel à Cal.com avant le clic', async ({ page }) => {
  const calls = []
  // Cal.com est coupé : le test vérifie que le site le demande, sans dépendre de leur serveur
  await page.route(/cal\.com/, route => {
    calls.push(route.request().url())
    return route.abort()
  })
  await page.goto('/reserver', { waitUntil: 'networkidle' })
  expect(calls).toEqual([])
  await expect(page.locator('script[src*="cal.com"], iframe[src*="cal.com"]')).toHaveCount(0)

  await page.getByRole('button', { name: 'Choisir un créneau' }).first().click()
  await expect.poll(() => calls.join()).toContain('app.cal.com')
})

test('clavier : visionneuse et menu', async ({ page }) => {
  await page.goto('/portfolio')
  const thumb = page.getByRole('button', { name: /^Agrandir/ }).first()
  await thumb.click()
  const dialog = page.getByRole('dialog')
  for (const key of ['Tab', 'Tab', 'Tab', 'Tab', 'Shift+Tab']) {
    await page.keyboard.press(key)
    await expect(dialog.locator(':focus')).toHaveCount(1)
  }
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(thumb).toBeFocused()

  await page.setViewportSize({ width: 390, height: 844 })
  const burger = page.locator('[aria-controls="menu-mobile"]')
  await burger.click()
  await page.keyboard.press('Escape')
  await expect(burger).toHaveAttribute('aria-expanded', 'false')
  await expect(burger).toBeFocused()
})

test('réservation : message si Cal.com ne charge pas', async ({ page }) => {
  await page.route(/cal\.com/, route => route.abort())
  await page.goto('/reserver')
  const open = page.getByRole('button', { name: 'Choisir un créneau' }).first()
  await open.click()
  await expect(page.getByRole('alert')).toContainText('calendrier')
  await page.getByRole('button', { name: 'Fermer le calendrier' }).click()
  await open.click()
  await expect(page.getByRole('alert')).toContainText('calendrier')
})

test('téléphone : la barre Réserver ne double pas le bouton de l’accueil', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const bar = page.locator('#root > a[href="/reserver"]')
  await expect(page.locator('[data-hero-cta]')).toBeVisible()
  await expect(bar).toHaveCount(0)
  await page.mouse.wheel(0, 1500)
  await expect(bar).toBeVisible()
  await page.goto('/portfolio')
  await expect(bar).toBeVisible()
})

test('réservation : le carrousel ne charge que la photo affichée et la suivante', async ({ page }) => {
  // Les autres tests réduisent les animations, ce qui arrête le carrousel
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/reserver')
  const imgs = page.locator('article').first().locator('img')
  await expect(imgs).toHaveCount(2)
  // La suivante doit être chargée avant d'apparaître
  await expect(imgs).toHaveCount(3, { timeout: 6000 })
  await expect.poll(() => imgs.nth(1).evaluate(i => i.complete && i.naturalWidth > 0)).toBe(true)
})

test('chaque page a son titre et sa description dans le HTML brut', async ({ request }) => {
  for (const [route, { title, description }] of Object.entries(seo)) {
    const html = await (await request.get(route)).text()
    expect(html).toContain(`<title>${title}</title>`)
    expect(html).toContain(`<meta name="description" content="${description}"`)
    expect(html).toContain(`<link rel="canonical" href="https://evoproductions.fr${route}" />`)
    expect(() => JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1])).not.toThrow()
  }
})

test('chaque page a son texte dans le HTML brut, et le reprend sans erreur', async ({ page, request }) => {
  for (const route of Object.keys(seo)) {
    const html = await (await request.get(route)).text()
    expect(html).toContain(`data-route="${route}"`)
    expect(html).toContain('<h1')
    expect(html.match(/<title>/g)).toHaveLength(1)
  }
  // Une adresse inconnue reçoit le HTML de l'accueil : retour à l'accueil, sans erreur
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.goto('/adresse-inconnue')
  await expect(page).toHaveURL('/')
  await expect(page.locator('h1')).toBeVisible()
  expect(errors).toEqual([])
})

test('contact : les champs attendus par Netlify', async ({ page }) => {
  await page.goto('/contact')
  // Le formulaire affiché, puis sa copie statique (celle que Netlify lit au build)
  for (const form of ['#root form', 'form[name="contact"]']) {
    for (const field of ['bot-field', 'name', 'email', 'message']) {
      await expect(page.locator(`${form} [name="${field}"]`)).toHaveCount(1)
    }
  }
  await expect(page.locator('#root input[name="form-name"]')).toHaveValue('contact')
})
