// Shared by every check in this folder: where Playwright is, which site to test, and the page lists.
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { PAGES } from '../site-pages.mjs'

export const ROOT = fileURLToPath(new URL('../..', import.meta.url))
export const OUT = join(ROOT, 'scripts/sweep/out')
mkdirSync(OUT, { recursive: true })

// Playwright is not one of the site's dependencies. It is looked for in PLAYWRIGHT_PATH, then in this
// repo's node_modules, then where `npx playwright` keeps it.
function loadPlaywright() {
  const require = createRequire(import.meta.url)
  const tries = []
  if (process.env.PLAYWRIGHT_PATH) tries.push(process.env.PLAYWRIGHT_PATH)
  tries.push('playwright')
  const npx = join(homedir(), '.npm/_npx')
  if (existsSync(npx)) {
    const found = readdirSync(npx).map((d) => join(npx, d, 'node_modules/playwright')).filter((p) => existsSync(p))
    found.sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)
    tries.push(...found)
  }
  for (const t of tries) {
    try { return require(t) } catch { /* try the next place */ }
  }
  console.error('Playwright was not found. Install it and its browsers with:\n\n  npx playwright install chromium webkit\n\nthen run this again.')
  process.exit(2)
}

export const { chromium, webkit } = loadPlaywright()
export const ENGINES = [['chromium', chromium], ['webkit', webkit]]

// Arguments: `live` or `local` picks the site, anything like key=value is an option.
const words = process.argv.slice(2)
export const args = Object.fromEntries(words.filter((w) => w.includes('=')).map((w) => { const i = w.indexOf('='); return [w.slice(0, i), w.slice(i + 1)] }))
export const LOCAL = words.includes('local') || process.env.SWEEP_TARGET === 'local'
export const PORT = 4173

// live: the two public sites. local: the built site (`npm run build`, then `vite preview`), where
// corres.app's pages are under /corres/.
export const ACS = process.env.ACS || (LOCAL ? `http://localhost:${PORT}` : 'https://anwarcreativestudio.com')
export const COR = process.env.COR || (LOCAL ? `http://localhost:${PORT}/corres` : 'https://corres.app')

// A check started on its own with `local` needs the built site to be served already; the runner does that.
if (LOCAL && !process.env.ACS && !process.argv[1].endsWith('run.mjs') && !(await fetch(ACS + '/').then((r) => r.ok, () => false))) {
  console.error(`Nothing is answering on port ${PORT}. Use the runner, which builds and serves the site first:\n\n  npm run sweep -- local only=<check>\n\nor serve the built site yourself with: npm run preview -- --port ${PORT}`)
  process.exit(2)
}

const locs = (file) => [...readFileSync(join(ROOT, file), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)

// Every page in the two sitemaps, so a page added to a sitemap is tested without touching this folder.
// The studio's sitemap is built from scripts/site-pages.mjs.
export const ACS_PATHS = PAGES.map((page) => page.path)
export const COR_PATHS = locs('public/corres/sitemap.xml')
const INNER = ['/privacy/', '/terms/', '/support/']
// corres.app's home page in each language: '' is English, then 'ja', 'zh-hans' and so on.
export const LANGS = COR_PATHS.filter((p) => !INNER.includes(p)).map((p) => p.replace(/\//g, ''))

// A real page answers 404 only on the live sites: the local preview server answers 200 for anything.
export const ACS_404 = ACS + (LOCAL ? '/404.html' : '/no-such-page/')
export const COR_404 = COR + (LOCAL ? '/404.html' : '/no-such-page/')

export const acsPages = () => ACS_PATHS.map((p) => ACS + p)
export const corPages = () => COR_PATHS.map((p) => COR + p)
export const langPages = () => LANGS.map((l) => COR + '/' + (l ? l + '/' : ''))
export const allPages = () => [...acsPages(), ACS_404, ...corPages(), COR_404]

export const short = (url) => url.replace(/^https?:\/\//, '')

// Only on the local preview: the analytics beacon is refused from localhost, and Safari's engine
// reports view transitions it skipped. Neither happens on the live sites.
export const noise = (text) => LOCAL && /cloudflareinsights|not allowed by Access-Control-Allow-Origin|Transition was skipped/.test(text)

// corres.app scrolls smoothly, so a tap sent while the page is still moving lands on the wrong thing.
// Wait until the scroll position has stopped changing.
export async function settle(page) {
  let last = -1, same = 0
  for (let i = 0; i < 80; i++) {
    const y = await page.evaluate(() => Math.round(scrollY))
    if (y === last) { if (++same >= 3) return } else same = 0
    last = y
    await page.waitForTimeout(150)
  }
}

// Open a page, trying a second time if the first try times out: one slow answer from the network
// shouldn't end a check.
export async function open(page, url, waitUntil = 'load') {
  try {
    return await page.goto(url, { waitUntil, timeout: 45000 })
  } catch {
    return page.goto(url, { waitUntil, timeout: 45000 })
  }
}

// A check that stops partway has not found a fault in the site. Say so, and end with a different
// exit code from a failed check.
process.on('uncaughtException', (e) => {
  console.error(`\nThis check stopped before it finished: ${String(e.message || e).split('\n')[0]}\nThat is the test or the network, not a result. Run it again.`)
  process.exit(2)
})

// Run `work(page, item)` over the items on a few tabs at once.
export async function lanes(ctx, items, count, work) {
  let next = 0
  await Promise.all(Array.from({ length: count }, async () => {
    const page = await ctx.newPage()
    while (next < items.length) await work(page, items[next++])
    await page.close()
  }))
}

// Each check ends with this: a one-line result, and a failing exit code when something is wrong.
export function finish(name, problems, detail) {
  console.log(`\n${problems ? 'FAIL' : 'PASS'}  ${name}: ${detail}`)
  process.exit(problems ? 1 : 0)
}
