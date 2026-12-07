// Does any page scroll sideways? Loads every page once per engine, then steps the window through
// 25 widths from the narrowest folded phone to a large desktop.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ENGINES, OUT, allPages, finish, lanes, short } from './lib.mjs'

const PAGES = allPages()
// 382, 669 and 951 are the iPhone Duo's page widths in Safari: closed, open upright, open.
const WIDTHS = [280, 300, 320, 344, 360, 375, 382, 390, 412, 430, 466, 540, 600, 669, 744, 768, 820, 861, 951, 1024, 1180, 1280, 1440, 1920, 2560]

const out = []
for (const [name, engine] of ENGINES) {
  const browser = await engine.launch()
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true })
  await lanes(ctx, PAGES, 4, async (page, url) => {
    try {
      await page.setViewportSize({ width: 390, height: 800 })
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
      await page.evaluate(() => document.fonts && document.fonts.ready)
      for (const w of WIDTHS) {
        await page.setViewportSize({ width: w, height: 800 })
        await page.waitForTimeout(60)
        const r = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth
          const sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
          if (sw <= vw + 1) return null
          const sel = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '')
          const offenders = []
          for (const el of document.querySelectorAll('body *')) {
            const box = el.getBoundingClientRect()
            if (!box.width || getComputedStyle(el).position === 'fixed') continue
            if ((box.right > vw + 1.5 || box.left < -1.5) && (el.children.length === 0 || offenders.length < 2)) {
              offenders.push(`${sel(el)} [${Math.round(box.left)}..${Math.round(box.right)}] "${(el.textContent || '').trim().slice(0, 18)}"`)
            }
          }
          return { vw, sw, offenders: offenders.slice(0, 5) }
        })
        if (r) out.push({ engine: name, url, w, ...r })
      }
    } catch (e) {
      out.push({ engine: name, url, error: String(e).slice(0, 160) })
    }
  })
  await browser.close()
}

writeFileSync(join(OUT, 'widths.json'), JSON.stringify(out, null, 1))
const by = {}
for (const o of out) (by[o.url] = by[o.url] || []).push(o)
for (const [url, list] of Object.entries(by)) {
  const failed = list.find((o) => o.error)
  if (failed) { console.log(short(url), 'could not be loaded:', failed.error); continue }
  console.log(short(url), [...new Set(list.map((o) => `${o.w}: ${o.sw - o.vw}px too wide`))].join(', '))
  console.log('   ', list[0].engine, list[0].offenders.slice(0, 3).join('   '))
}
const bad = Object.keys(by).length
finish('Sideways scrolling', bad, `${bad} of ${PAGES.length} pages scroll sideways, at ${WIDTHS.length} widths in 2 engines`)
