// corres.app shows each section as it scrolls into view and loads its pictures late. This scrolls
// the page the way a person does, on a phone and a desktop, down and then back up from the end, and
// checks that every section appeared and every picture loaded.
//
// A script that scrolls faster than a person leaves blank stretches in its screenshots. That is the
// test's doing, not a fault in the page, and it is why this check scrolls slowly.
import { COR, ENGINES, finish, open } from './lib.mjs'

const SIZES = [['phone 382', { width: 382, height: 580 }, true], ['desktop 1440', { width: 1440, height: 900 }, false]]
let runs = 0, bad = 0

for (const [name, engine] of ENGINES) {
  const browser = await engine.launch()
  for (const [sizeName, viewport, touch] of SIZES) {
    for (const mode of ['scrolling down', 'jumping to the end, then scrolling back up']) {
      const ctx = await browser.newContext({ viewport, hasTouch: touch })
      const page = await ctx.newPage()
      await open(page, COR + '/')
      const height = await page.evaluate(() => document.documentElement.scrollHeight)
      const step = Math.round(viewport.height * 0.45)
      let late = 0
      // a section that is in the middle of the screen 300 ms after arriving, and still hidden
      const look = async () => { late += await page.evaluate(() => [...document.querySelectorAll('.reveal')].filter((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight * 0.7 && r.bottom > innerHeight * 0.3 && !el.classList.contains('in') }).length) }
      if (mode.startsWith('jumping')) {
        await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))
        await page.waitForTimeout(600)
        await look()
        for (let y = height; y > 0; y -= step) { await page.mouse.wheel(0, -step); await page.waitForTimeout(300); await look() }
      } else {
        for (let y = 0; y < height; y += step) { await page.mouse.wheel(0, step); await page.waitForTimeout(300); await look() }
      }
      await page.waitForTimeout(1200)
      const r = await page.evaluate(() => {
        const all = [...document.querySelectorAll('.reveal')]
        return { sections: all.length, hidden: all.filter((e) => !e.classList.contains('in')).length, pictures: [...document.images].filter((i) => !i.complete || !i.naturalWidth).length }
      })
      runs++
      const wrong = r.hidden || r.pictures || late || !r.sections
      if (wrong) bad++
      console.log(`${wrong ? 'FAIL  ' : 'pass  '}[${name}, ${sizeName}] ${mode}: ${r.sections} sections, ${r.hidden} never appeared, ${late} appeared late, ${r.pictures} pictures missing`)
      await ctx.close()
    }
  }
  await browser.close()
}

finish('corres.app sections and pictures', bad, `${bad} of ${runs} runs had a section or picture that didn't appear`)
