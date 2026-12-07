// Can every link and button be tapped? For each control on each page, look at what is actually at
// its centre: if it is some other element, a tap there goes to the wrong place. This is the check
// that found corres.app's language links sitting on top of one another.
import { ENGINES, allPages, finish, lanes, short } from './lib.mjs'

const PAGES = allPages()
// the iPhone Duo closed and open upright in Safari, and a desktop
const VIEWPORTS = [{ width: 382, height: 580 }, { width: 669, height: 819 }, { width: 1440, height: 900 }]
let total = 0, bad = 0

for (const [name, engine] of ENGINES) {
  const browser = await engine.launch()
  for (const viewport of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport, hasTouch: viewport.width < 1000 })
    await lanes(ctx, PAGES, 3, async (page, url) => {
      const r = await page.goto(url, { waitUntil: 'load', timeout: 45000 }).then(async () => {
        // Doorsong opens behind a "Tap to begin" screen that covers everything on purpose: begin first
        const begin = page.locator('#enterOverlay')
        if (await begin.isVisible().catch(() => false)) { await begin.click(); await page.waitForTimeout(1500) }
      }).then(() => page.evaluate(() => {
        document.documentElement.style.scrollBehavior = 'auto'
        const out = []
        let n = 0
        const nav = document.querySelector('.bar .nav')
        for (const a of document.querySelectorAll('a[href], button, summary, input, select, textarea')) {
          if (!a.getClientRects().length || getComputedStyle(a).visibility === 'hidden') continue
          if (a.closest('[inert], [aria-hidden="true"]')) continue
          const details = a.closest('details')
          if (details && !details.open && a.tagName !== 'SUMMARY') continue
          // corres.app's header clips a link that has wrapped below the bar: hidden on purpose
          if (nav && nav.contains(a) && a.getBoundingClientRect().top >= nav.getBoundingClientRect().bottom) continue
          a.scrollIntoView({ block: 'center' })
          const box = a.getClientRects()[0]
          if (box.width < 1 || box.height < 1) continue
          const x = Math.min(Math.max(box.left + box.width / 2, 1), innerWidth - 1), y = box.top + box.height / 2
          if (y < 0 || y > innerHeight) continue
          n++
          const el = document.elementFromPoint(x, y)
          if (el && el !== a && !a.contains(el) && !el.contains(a)) {
            const other = el.closest('a[href], button, summary') || el
            out.push(`"${(a.textContent || a.getAttribute('aria-label') || a.tagName).trim().slice(0, 22)}" is under ${other.tagName.toLowerCase()} "${(other.textContent || '').trim().slice(0, 18)}"`)
          }
        }
        return { n, out }
      })).catch((e) => ({ n: 0, out: ['could not be checked: ' + String(e).slice(0, 100)] }))
      total += r.n
      bad += r.out.length
      if (r.out.length) console.log(`${name} ${viewport.width} ${short(url)}: ${r.out.length} of ${r.n}: ${r.out.slice(0, 4).join('; ')}`)
    })
    await ctx.close()
  }
  await browser.close()
}

finish('Covered links and buttons', bad, `${bad} of ${total} controls are covered by something else (${PAGES.length} pages, 3 sizes, 2 engines)`)
