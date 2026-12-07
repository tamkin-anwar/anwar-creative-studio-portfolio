// corres.app's header in every language, at 17 widths: nothing overlaps, nothing is cut, nothing
// leaves the bar, and the page doesn't scroll sideways. On the narrowest screens the header is meant
// to drop the Pricing link first and the wordmark second, and to keep the button whole; the last
// lines say where each of those happens.
import { ENGINES, LANGS, COR, finish, open } from './lib.mjs'

const WIDTHS = [280, 300, 320, 344, 359, 360, 375, 382, 390, 412, 466, 669, 768, 900, 951, 1024, 1440]
let checks = 0, bad = 0
const noWord = {}, noLink = {}

for (const [name, engine] of ENGINES) {
  const browser = await engine.launch()
  const page = await browser.newPage()
  for (const lang of LANGS) {
    await page.setViewportSize({ width: 390, height: 700 })
    await open(page, COR + '/' + (lang ? lang + '/' : ''), 'domcontentloaded')
    await page.evaluate(() => document.fonts.ready)
    for (const w of WIDTHS) {
      await page.setViewportSize({ width: w, height: 700 })
      await page.waitForTimeout(40)
      checks++
      const r = await page.evaluate(() => {
        const q = (s) => document.querySelector(s), box = (e) => e.getBoundingClientRect()
        const img = box(q('.brand img')), word = box(q('.brand span')), brand = box(q('.brand')), btn = box(q('.nav .btn')), bar = box(q('.bar .wrap')), nav = box(q('.nav'))
        // a link that has wrapped below the bar is clipped from view on purpose
        const links = [...document.querySelectorAll('.nav a:not(.btn)')].filter((a) => a.getClientRects().length && box(a).top < nav.bottom).map(box)
        const wordShown = word.width > 0 && word.top < brand.bottom - 4 && word.bottom > brand.top + 4 && word.top - brand.top < 10
        const items = [img, ...(wordShown ? [word] : []), ...links, btn].sort((a, b) => a.left - b.left)
        const probs = []
        for (let i = 1; i < items.length; i++) if (items[i].left < items[i - 1].right + 4) probs.push(`items ${Math.round(items[i].left - items[i - 1].right)}px apart`)
        if (items[0].left < bar.left - 1 || items[items.length - 1].right > bar.right + 1) probs.push('outside the bar')
        if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) probs.push('page scrolls sideways')
        if (Math.abs((img.top + img.bottom) / 2 - (btn.top + btn.bottom) / 2) > 2) probs.push('mark and button not on one line')
        if (wordShown && (word.right > brand.right + 1 || word.left < brand.left - 1)) probs.push('wordmark cut')
        return { probs, wordShown, links: links.length }
      })
      const key = lang || 'en'
      if (!r.links) (noLink[key] = noLink[key] || new Set()).add(w)
      if (!r.wordShown) (noWord[key] = noWord[key] || new Set()).add(w)
      if (r.probs.length) { bad++; console.log(name, key, w, r.probs.join(', ')) }
    }
  }
  await browser.close()
}

const list = (m) => Object.entries(m).map(([k, v]) => `${k} ${[...v].sort((a, b) => a - b).join('/')}`).join(', ') || 'never'
console.log('Pricing link dropped at:', list(noLink))
console.log('Wordmark dropped at:', list(noWord))
finish('corres.app header', bad, `${bad} problems in ${checks} checks (${LANGS.length} languages, ${WIDTHS.length} widths, 2 engines)`)
