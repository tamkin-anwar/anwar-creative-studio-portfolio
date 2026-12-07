// Collects every link and image on every page of both sites, asks each address once, and reports
// the ones that don't answer. Also reports links to a part of the same page that isn't there.
import { chromium, acsPages, corPages, finish, open, short } from './lib.mjs'

const PAGES = [...acsPages(), ...corPages()]
const browser = await chromium.launch()
const page = await browser.newPage()
const found = new Map()
const anchors = []

for (const url of PAGES) {
  await open(page, url, 'domcontentloaded')
  const r = await page.evaluate(() => ({
    links: [...document.querySelectorAll('a[href], link[rel=alternate][href], link[rel=canonical][href]')].map((a) => a.href),
    images: [...document.querySelectorAll('img[src], source[srcset]')].map((i) => i.currentSrc || i.src || new URL(i.getAttribute('srcset').split(' ')[0], location.href).href),
    ids: [...document.querySelectorAll('[id]')].map((e) => e.id),
  }))
  for (const link of [...r.links, ...r.images]) {
    if (!/^https?:/.test(link)) continue
    const [address, hash] = link.split('#')
    if (!found.has(address)) found.set(address, new Set())
    found.get(address).add(url)
    if (hash && address === url && !r.ids.includes(decodeURIComponent(hash))) anchors.push(`${short(url)} links to #${hash}, which isn't on the page`)
  }
}
await browser.close()

const addresses = [...found.keys()]
const bad = []
let next = 0
// some sites refuse anything that doesn't look like a browser
const headers = { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15' }
await Promise.all(Array.from({ length: 8 }, async () => {
  while (next < addresses.length) {
    const address = addresses[next++]
    let status
    try {
      let r = await fetch(address, { method: 'HEAD', redirect: 'follow', headers })
      if (r.status >= 400) r = await fetch(address, { method: 'GET', redirect: 'follow', headers })
      status = r.status
    } catch (e) {
      status = 'no answer (' + String(e.cause?.code || e).slice(0, 40) + ')'
    }
    if (status !== 200) {
      const on = [...found.get(address)]
      bad.push(`${status}  ${address}   on ${short(on[0])}${on.length > 1 ? ' and ' + (on.length - 1) + ' more' : ''}`)
    }
  }
}))

bad.sort().forEach((line) => console.log(line))
anchors.forEach((line) => console.log(line))
finish('Links and images', bad.length + anchors.length, `${bad.length} of ${addresses.length} addresses don't answer, ${anchors.length} broken in-page links (${PAGES.length} pages)`)
