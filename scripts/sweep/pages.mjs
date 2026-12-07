// The slow, thorough pass: opens every page at every screen size in both engines, scrolls through it
// the way a person would, and records what went wrong: pages that didn't load, script errors, files
// that failed to load, broken pictures, sideways scrolling. It can also save a full-page screenshot
// of each one to look over by eye.
//
//   node scripts/sweep/pages.mjs [live|local] [sizes=all|name,name] [engines=chromium,webkit]
//                                [scheme=dark] [langs=all] [page=text] [shots=all|name,name]
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ACS, ACS_404, ACS_PATHS, COR, COR_404, COR_PATHS, ENGINES, LANGS, LOCAL, OUT, args, finish, lanes, noise, short } from './lib.mjs'

// name, width, height, touch, part of the usual run. The Duo sizes are its page in Safari, which is
// smaller than its screen (466 x 678 closed) because of Safari's own bars.
const SIZES = [
  ['fold-280', 280, 653, true, true],
  ['iphone-se1-320', 320, 568, true, true],
  ['android-360', 360, 800, true, true],
  ['iphone-se-375', 375, 667, true, false],
  ['duo-closed-382', 382, 580, true, true],
  ['iphone-390', 390, 844, true, true],
  ['pixel-6a-412', 412, 915, true, true],
  ['iphone-max-440', 440, 956, true, false],
  ['duo-screen-466', 466, 678, true, false],
  ['duo-open-upright-669', 669, 819, true, true],
  ['duo-screen-sideways-678', 678, 466, true, false],
  ['ipad-mini-744', 744, 1133, true, false],
  ['ipad-768', 768, 1024, true, true],
  ['ipad-air-820', 820, 1180, true, false],
  ['phone-sideways-844', 844, 390, true, false],
  ['duo-open-951', 951, 537, true, true],
  ['ipad-sideways-1024', 1024, 768, true, true],
  ['ipad-pro-1032', 1032, 1376, true, false],
  ['laptop-1280', 1280, 800, false, true],
  ['desktop-1440', 1440, 900, false, true],
  ['desktop-1920', 1920, 1080, false, false],
  ['desktop-2560', 2560, 1440, false, true],
]

// corres.app's home page is checked in a spread of languages here (two that read right to left, the
// longest words, other scripts). widths, header and covered go through all of them.
const SPREAD = ['', 'ar', 'he', 'ja', 'de', 'bn', 'uk']
const langs = args.langs === 'all' ? LANGS : LANGS.filter((l) => SPREAD.includes(l))
const corPaths = COR_PATHS.filter((p) => !LANGS.includes(p.replace(/\//g, '')) || langs.includes(p.replace(/\//g, '')))
let pages = [
  ...ACS_PATHS.map((p) => ACS + p), ACS + '/now/', ACS + '/tether/join.html', ACS_404,
  ...corPaths.map((p) => COR + p), COR_404,
]
if (args.page) pages = pages.filter((u) => u.includes(args.page))
const notFound = new Set([ACS_404, COR_404])

const sizes = SIZES.filter(([name, , , , usual]) => (args.sizes === 'all' ? true : args.sizes ? args.sizes.split(',').includes(name) : usual))
const engines = ENGINES.filter(([name]) => !args.engines || args.engines.split(',').includes(name))
const scheme = args.scheme || 'light'
const shots = new Set((args.shots || '').split(',').filter(Boolean))

// runs inside the page
function audit() {
  const doc = document.documentElement
  const vw = doc.clientWidth
  const sel = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : '')
  const out = { vw, scrollW: Math.max(doc.scrollWidth, document.body.scrollWidth), h1: document.querySelectorAll('h1').length }
  out.brokenImages = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.currentSrc).map((i) => i.currentSrc).slice(0, 8)
  // text cut off by its own box, where the box doesn't end it with an ellipsis
  out.cutText = []
  for (const el of document.querySelectorAll('h1,h2,h3,h4,p,a,button,li,span,dt,dd,figcaption,label')) {
    const cs = getComputedStyle(el)
    if (cs.display === 'inline' || cs.visibility === 'hidden' || !el.textContent.trim() || el.closest('.sr-only')) continue
    if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 2 && /(hidden|clip)/.test(cs.overflowX) && cs.textOverflow !== 'ellipsis') out.cutText.push(`${sel(el)} "${el.textContent.trim().slice(0, 30)}"`)
  }
  out.cutText = out.cutText.slice(0, 6)
  // text under 11px
  out.tinyText = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode() && out.tinyText.length < 4) {
    const node = walker.currentNode, el = node.parentElement
    if (!node.nodeValue.trim() || !el.getClientRects().length) continue
    const cs = getComputedStyle(el)
    if (cs.visibility !== 'hidden' && parseFloat(cs.fontSize) < 11) out.tinyText.push(`${sel(el)} ${cs.fontSize} "${node.nodeValue.trim().slice(0, 24)}"`)
  }
  // controls with a tap area under 40px. The studio site widens small controls with an invisible
  // ::after box, so that box counts.
  out.smallTaps = []
  for (const el of document.querySelectorAll('a[href],button,summary,input,select,textarea')) {
    const box = el.getBoundingClientRect(), cs = getComputedStyle(el)
    if (!box.width || cs.visibility === 'hidden' || (el.tagName === 'A' && cs.display === 'inline')) continue
    if (box.bottom + scrollY <= 0 || box.right <= 0) continue // the skip link, off the page until it has focus
    let w = box.width, h = box.height
    const after = getComputedStyle(el, '::after')
    if (after.content !== 'none' && after.position === 'absolute') {
      w -= (parseFloat(after.left) || 0) + (parseFloat(after.right) || 0)
      h -= (parseFloat(after.top) || 0) + (parseFloat(after.bottom) || 0)
    }
    if (w < 40 || h < 40) out.smallTaps.push({ what: sel(el), text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24), w: Math.round(w), h: Math.round(h) })
  }
    return out
}

// At a person's speed, so sections that appear on scroll and pictures that load late behave as they
// do for a person. Scrolled faster, corres.app's screenshots come out with blank stretches.
const scrollThrough = (page) => page.evaluate(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms))
  const step = Math.floor(innerHeight * 0.8)
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo(0, y); await wait(170) }
  scrollTo(0, document.documentElement.scrollHeight)
  await wait(400)
  scrollTo(0, 0)
  await wait(200)
})

const results = []
for (const [engineName, engine] of engines) {
  const browser = await engine.launch()
  for (const [sizeName, width, height, touch] of sizes) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: touch ? 2 : 1, hasTouch: touch, isMobile: engineName === 'chromium' ? touch : undefined, colorScheme: scheme })
    await lanes(ctx, pages, 4, async (_, url) => {
      // a tab of its own for each page, so nothing left running by one page is blamed on the next
      const page = await ctx.newPage()
      const rec = { engine: engineName, size: sizeName, width, touch, url, errors: [], failed: [] }
      page.on('console', (m) => {
        // a file that failed to load is listed with its address under "Files that failed to load"
        if (m.type() === 'error' && !/^Failed to load resource/.test(m.text()) && !noise(m.text() + ' ' + m.location().url)) rec.errors.push(m.text().slice(0, 200))
      })
      page.on('pageerror', (e) => { if (!noise(String(e))) rec.errors.push(String(e).slice(0, 200)) })
      page.on('requestfailed', (r) => {
        const why = r.failure()?.errorText || 'failed'
        // a request the browser dropped because the test moved on is not a failure
        if (!/cancell?ed|ERR_ABORTED/i.test(why) && !noise(r.url())) rec.failed.push(`${why} ${r.url().slice(0, 120)}`)
      })
      page.on('response', (r) => { if (r.status() >= 400 && r.url() !== url && !noise(r.url())) rec.failed.push(`${r.status()} ${r.url().slice(0, 120)}`) })
      try {
        const response = await page.goto(url, { waitUntil: 'load', timeout: 45000 })
        rec.status = response ? response.status() : 0
        // a page that forwards (/now/, /tether/join.html) is checked where it lands, so let the move finish first;
        // looking at it mid-move fails with "Execution context was destroyed"
        const forwarding = await page.evaluate(() => !!document.querySelector('meta[http-equiv="refresh" i]')).catch(() => true)
        if (forwarding) await page.waitForURL((u) => u.href !== url, { timeout: 10000, waitUntil: 'load' }).catch(() => {})
        await page.waitForTimeout(350)
        if (!page.url().startsWith(ACS) && !page.url().startsWith(COR)) {
          // a page that only forwards to another site (/tether/join.html): that site isn't ours to test
          rec.forwardsTo = page.url()
          rec.errors = []
          rec.failed = []
        } else {
          await scrollThrough(page)
          await page.evaluate(() => document.fonts && document.fonts.ready)
          await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 4000 }).catch(() => {})
          Object.assign(rec, await page.evaluate(audit))
          if (shots.has('all') || shots.has(sizeName)) {
            const dir = join(OUT, 'shots', `${engineName}-${scheme}`, sizeName)
            mkdirSync(dir, { recursive: true })
            const file = short(url).replace(/^[^/]+\/?/, '').replace(/\/$/, '').replace(/[^a-z0-9.-]+/gi, '_') || 'home'
            await page.screenshot({ path: join(dir, `${url.startsWith(COR) ? 'corres' : 'studio'}-${file}.jpg`), fullPage: true, type: 'jpeg', quality: 70 }).catch(() => {})
          }
        }
      } catch (e) {
        rec.loadError = String(e).split('\n')[0].slice(0, 200)
      }
      results.push(rec)
      await page.close()
    })
    await ctx.close()
    process.stderr.write(`${engineName} ${sizeName} done\n`)
  }
  await browser.close()
}

writeFileSync(join(OUT, `pages-${scheme}.json`), JSON.stringify(results, null, 1))

// the report: one line per distinct problem, with how often and where
const group = (title, pick) => {
  const found = {}
  for (const r of results) for (const key of [pick(r)].flat().filter(Boolean)) (found[`${short(r.url)}: ${key}`] = found[`${short(r.url)}: ${key}`] || []).push(r)
  const keys = Object.keys(found)
  console.log(`\n${title}: ${keys.length || 'none'}`)
  for (const k of keys) console.log(`  ${k}   x${found[k].length}  ${[...new Set(found[k].map((r) => `${r.engine} ${r.size}`))].slice(0, 5).join(', ')}`)
  return keys.length
}
let bad = 0
bad += group('Pages that did not load', (r) => r.loadError)
// the live sites answer 404 for a page that isn't there; the local preview server answers 200
bad += group('Wrong answer from the server', (r) => (r.status === undefined || r.status === (notFound.has(r.url) && !LOCAL ? 404 : 200) ? null : 'answered ' + r.status))
bad += group('Pages that scroll sideways', (r) => (r.scrollW > r.vw + 1 ? `${r.scrollW - r.vw}px too wide` : null))
bad += group('Script errors', (r) => r.errors[0])
bad += group('Files that failed to load', (r) => r.failed[0])
bad += group('Broken pictures', (r) => r.brokenImages?.[0])
bad += group('Pages without exactly one main heading', (r) => (r.h1 === undefined || r.h1 === 1 ? null : r.h1 + ' h1 elements'))
// things to look at by eye, one line each however many pages and sizes they are on
const note = (title, pick) => {
  const found = {}
  for (const r of results) for (const key of (pick(r) || [])) (found[key] = found[key] || new Set()).add(short(r.url))
  const keys = Object.keys(found)
  console.log(`\n${title}: ${keys.length || 'none'}`)
  for (const k of keys) console.log(`  ${k}   on ${found[k].size === 1 ? [...found[k]][0] : found[k].size + ' pages'}`)
}
console.log('\nWorth a look, not counted as failures:')
const forwards = [...new Set(results.filter((r) => r.forwardsTo).map((r) => `${short(r.url)} forwards to ${short(r.forwardsTo)}`))]
if (forwards.length) console.log(`\nNot tested past the first step: ${forwards.join('; ')}`)
note('Text cut off by its box', (r) => r.cutText)
note('Text under 11px', (r) => r.tinyText)
// one line per kind of control: the smallest it gets, an example, and how many pages it is on
const taps = {}
for (const r of results) for (const t of (r.touch && r.smallTaps) || []) {
  const kind = (taps[t.what] = taps[t.what] || { w: t.w, h: t.h, text: t.text, pages: new Set() })
  kind.w = Math.min(kind.w, t.w)
  kind.h = Math.min(kind.h, t.h)
  kind.pages.add(short(r.url))
}
console.log(`\nTap areas under 40px on touch sizes: ${Object.keys(taps).length || 'none'}`)
for (const [what, t] of Object.entries(taps)) console.log(`  ${what}, as small as ${t.w} x ${t.h}, such as "${t.text}"   on ${t.pages.size === 1 ? [...t.pages][0] : t.pages.size + ' pages'}`)
if (shots.size) console.log(`\nScreenshots are in ${join(OUT, 'shots')}`)
finish('Every page at every size', bad, `${bad} kinds of problem in ${results.length} page loads (${pages.length} pages, ${sizes.length} sizes, ${engines.length} engines, ${scheme})`)
