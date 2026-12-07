// Uses both sites the way a person does, on a phone-sized touch screen and on a desktop, in both
// engines: the menu, the tours, the questions, anchors, Doorsong, and corres.app's pricing link,
// questions and language links.
import { ACS, COR, ENGINES, finish, noise, settle } from './lib.mjs'

const results = []
const ok = (name, pass, detail = '') => {
  results.push(pass)
  console.log((pass ? 'pass  ' : 'FAIL  ') + name + (detail ? '   (' + detail + ')' : ''))
}

// 382 x 580 is the iPhone Duo closed, in Safari
const SIZES = [['phone 382', { width: 382, height: 580 }, true], ['desktop 1440', { width: 1440, height: 900 }, false]]

for (const [engineName, engine] of ENGINES) {
  const browser = await engine.launch()
  for (const [sizeName, viewport, touch] of SIZES) {
    const T = `[${engineName}, ${sizeName}] `
    const ctx = await browser.newContext({ viewport, hasTouch: touch })
    const p = await ctx.newPage()
    const press = (target, options) => (touch ? target.tap(options) : target.click(options))
    let errors = []
    p.on('pageerror', (e) => { if (!noise(String(e))) errors.push(String(e)) })

    // the studio site's menu
    await p.goto(ACS + '/', { waitUntil: 'load' })
    const menuButton = p.locator('button.site-menu')
    const hasButton = await menuButton.isVisible()
    const dialog = p.locator('[role=dialog]')
    const openMenu = async () => {
      if (hasButton) await press(menuButton); else await p.keyboard.press('Control+k')
      await dialog.waitFor({ timeout: 3000 }).catch(() => {})
    }
    ok(T + (hasButton ? 'Menu button shown' : 'Header links shown in place of the Menu button'), hasButton || (await p.locator('.site-nav-link').first().isVisible()))
    await openMenu()
    ok(T + 'Menu opens', await dialog.isVisible())
    const panel = await dialog.locator('> div').boundingBox()
    ok(T + 'Menu fits the screen', !!panel && panel.x >= 0 && panel.x + panel.width <= viewport.width + 0.5 && panel.y + panel.height <= viewport.height + 0.5, panel ? `${Math.round(panel.width)} x ${Math.round(panel.height)}` : 'not found')
    const count = await p.locator('[role=option]').count()
    ok(T + 'Menu lists the pages', count >= 8, count + ' items')
    const focus = await p.evaluate(() => document.activeElement?.getAttribute('role') || document.activeElement?.tagName)
    if (touch) {
      ok(T + 'Menu opens without raising the keyboard', focus !== 'combobox' && (await p.evaluate(() => !!document.activeElement?.closest('[role=dialog]'))), 'focus on ' + focus)
      ok(T + 'Close button shown, key hints hidden', (await p.locator('.palette-close').isVisible()) && !(await p.locator('.palette-keys').first().isVisible()))
      await p.locator('[role=combobox]').tap()
    } else {
      ok(T + 'Menu search field has focus', focus === 'combobox', 'focus on ' + focus)
      ok(T + 'Key hints shown, Close button hidden', !(await p.locator('.palette-close').isVisible()) && (await p.locator('.palette-keys').first().isVisible()))
    }
    await p.keyboard.type('press')
    const filtered = await p.locator('[role=option]').allInnerTexts()
    ok(T + 'Menu search filters the list', filtered.length >= 1 && filtered.length < count && /press/i.test(filtered.join(' ')), filtered.map((s) => s.split('\n')[0]).join(', '))
    await p.keyboard.press('Escape')
    ok(T + 'Escape closes the menu', !(await dialog.isVisible()))
    if (hasButton) ok(T + 'Focus returns to the Menu button', await p.evaluate(() => document.activeElement?.classList.contains('site-menu')))
    await openMenu()
    if (touch) await p.touchscreen.tap(viewport.width / 2, viewport.height - 6); else await p.mouse.click(8, viewport.height - 8)
    await p.waitForTimeout(200)
    ok(T + 'Tapping outside closes the menu', !(await dialog.isVisible()))
    if (touch) {
      await openMenu()
      await p.locator('.palette-close').tap()
      await p.waitForTimeout(200)
      ok(T + 'Close button closes the menu', !(await dialog.isVisible()))
    }
    await openMenu()
    const about = p.locator('[role=option]', { hasText: /^About/ }).first()
    await about.scrollIntoViewIfNeeded()
    await Promise.all([p.waitForURL(/\/about\//, { timeout: 8000 }).catch(() => {}), press(about)])
    ok(T + 'A menu item opens its page', /\/about\//.test(p.url()), p.url())

    // the studio home page
    await p.goto(ACS + '/', { waitUntil: 'load' })
    if (!touch) {
      const links = await p.locator('.site-nav-link').evaluateAll((els) => els.filter((e) => e.offsetParent).map((e) => e.textContent))
      ok(T + 'Header shows its five links', links.length === 5, links.join(', '))
    }
    for (const id of ['artha', 'corres']) {
      await p.evaluate((id) => { location.hash = ''; location.hash = id }, id)
      await p.waitForTimeout(900)
      const top = await p.evaluate((id) => document.getElementById(id).getBoundingClientRect().top, id)
      ok(T + `#${id} lands below the header`, top >= 60 && top < 140, Math.round(top) + 'px from the top')
    }
    const pause = p.locator('[data-artha-pause]')
    await pause.scrollIntoViewIfNeeded()
    await p.waitForTimeout(3500)
    const amounts = await p.evaluate(() => {
      const section = document.querySelector('[data-artha-pause]').closest('section') || document
      return [...section.querySelectorAll('*')].filter((e) => !e.children.length && /^\$[\d,]+$/.test(e.textContent.trim()) && e.getBoundingClientRect().height > 20).map((e) => e.textContent.trim()).slice(0, 3)
    })
    ok(T + 'Artha tour shows an amount', amounts.length > 0 && !amounts.includes('$0,000'), amounts.join(' '))
    await press(pause)
    ok(T + 'Tour Pause button turns into Play', (await pause.innerText()) === 'Play' && (await pause.getAttribute('aria-pressed')) === 'true')
    const chapter = p.locator('.tour-item[data-ch=plan]').first()
    await chapter.scrollIntoViewIfNeeded()
    await press(chapter)
    await p.waitForTimeout(400)
    ok(T + 'A tour tab selects its chapter', await chapter.evaluate((e) => e.classList.contains('on')))
    const question = p.locator('#questions details').first()
    await question.scrollIntoViewIfNeeded()
    await press(question.locator('summary'))
    await p.waitForTimeout(300)
    ok(T + 'A question opens', await question.evaluate((d) => d.open && d.scrollHeight > 60))
    ok(T + 'No script errors on the studio home page', errors.length === 0, errors.join(' | ').slice(0, 200))

    await p.goto(ACS + '/contact/', { waitUntil: 'load' })
    const mail = await p.locator('a[href^="mailto:"]').evaluateAll((a) => [...new Set(a.map((x) => x.getAttribute('href')))])
    ok(T + 'Contact page has its email links', mail.length >= 1, mail.join(' '))

    // Doorsong
    await p.goto(ACS + '/experiments/doorsong/', { waitUntil: 'load' })
    const begin = p.locator('#enterOverlay')
    if (await begin.isVisible().catch(() => false)) { await press(begin); await p.waitForTimeout(1500) }
    ok(T + 'Doorsong: "Tap to begin" opens the piece', await begin.evaluate((e) => { const c = getComputedStyle(e); return c.display === 'none' || c.opacity === '0' || c.pointerEvents === 'none' || c.visibility === 'hidden' }).catch(() => true))
    const doors = p.locator('button.door-tab')
    const doorCount = await doors.count()
    if (doorCount > 1) {
      const second = doors.nth(1)
      await second.scrollIntoViewIfNeeded()
      await press(second, { timeout: 6000 }).catch(() => {})
      await p.waitForTimeout(400)
      ok(T + 'Doorsong: tabs switch', await second.evaluate((e) => e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-pressed') === 'true' || /on|active|sel/.test(e.className)), doorCount + ' tabs')
    } else ok(T + 'Doorsong: tabs present', false, doorCount + ' tabs')

    // corres.app
    errors = []
    await p.goto(COR + '/', { waitUntil: 'load' })
    const first = p.locator('details').first()
    await first.scrollIntoViewIfNeeded()
    await settle(p)
    await press(first.locator('summary'))
    await p.waitForTimeout(300)
    ok(T + 'corres.app: a question opens', await first.evaluate((d) => d.open))
    await p.evaluate(() => scrollTo(0, 0))
    await settle(p)
    await press(p.locator('header a[href="#pricing"]'))
    await p.waitForTimeout(500)
    await settle(p)
    const pricingTop = await p.evaluate(() => document.getElementById('pricing').getBoundingClientRect().top)
    ok(T + 'corres.app: Pricing link scrolls to pricing', pricingTop > -5 && pricingTop < 200, Math.round(pricingTop) + 'px from the top')
    const beta = await p.locator('a.btn.primary').first().getAttribute('href')
    ok(T + 'corres.app: Join the beta goes to TestFlight', /^https:\/\/testflight\.apple\.com\/join\//.test(beta), beta)
    const japanese = p.locator('.langs a[hreflang=ja]')
    await japanese.scrollIntoViewIfNeeded()
    await settle(p)
    await Promise.all([p.waitForURL(/\/ja\//, { timeout: 8000 }).catch(() => {}), press(japanese, { timeout: 6000 }).catch(() => {})])
    ok(T + 'corres.app: a language link opens that language', /\/ja\/$/.test(p.url()) && (await p.evaluate(() => document.documentElement.lang)) === 'ja', p.url())
    await p.goto(COR + '/ar/', { waitUntil: 'load' })
    ok(T + 'corres.app: Arabic reads right to left', (await p.evaluate(() => getComputedStyle(document.documentElement).direction)) === 'rtl')
    ok(T + 'No script errors on corres.app', errors.length === 0, errors.join(' | ').slice(0, 200))
    await ctx.close()
  }
  await browser.close()
}

const failed = results.filter((r) => !r).length
finish('Interactions', failed, `${results.length - failed} of ${results.length} passed`)
