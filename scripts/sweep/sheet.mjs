// Contact sheet: lays several tall full-page screenshots side by side in one picture, each cut into
// columns and labeled, so a whole page at a phone size can be looked over at a glance. It is drawn
// in Chromium, so it needs no image tools.
//
//   node scripts/sweep/sheet.mjs <column width> <sheet height> <sheet.jpg> <shot.jpg> [<shot.jpg> ...]
import { readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { chromium } from './lib.mjs'

const [columnWidth, sheetHeight, sheet, ...shots] = process.argv.slice(2)
if (!shots.length) {
  console.error('usage: node scripts/sweep/sheet.mjs <column width> <sheet height> <sheet.jpg> <shot.jpg> [<shot.jpg> ...]')
  process.exit(2)
}
const width = +columnWidth, body = +sheetHeight - 22

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 800, height: 600 } })
// each screenshot goes into the sheet once, as a style rule its columns share: repeating a large
// picture for every column makes a page too big for the browser
let styles = '', html = ''
let columns = 0
for (const [n, shot] of shots.entries()) {
  const data = 'data:image/jpeg;base64,' + readFileSync(shot).toString('base64')
  await page.setContent(`<img id="i" src="${data}">`)
  const size = await page.evaluate(async () => { const i = document.getElementById('i'); await i.decode(); return { w: i.naturalWidth, h: i.naturalHeight } })
  const scaled = size.h * (width / size.w)
  styles += `.s${n}{height:${body}px;background:url(${data}) 0 0 / ${width}px ${scaled}px no-repeat #fff}`
  for (let c = 0; c < Math.ceil(scaled / body); c++) {
    columns++
    html += `<div style="width:${width}px;flex:none"><div style="height:22px;background:#000;color:#fff;overflow:hidden;white-space:nowrap">${c ? '' : basename(shot, '.jpg')}</div><div class="s${n}" style="background-position:0 ${-c * body}px"></div></div>`
  }
}
await page.setViewportSize({ width: columns * (width + 6) - 6, height: +sheetHeight })
await page.setContent(`<style>${styles}</style><body style="margin:0;background:#888;display:flex;gap:6px;font:bold 15px sans-serif">${html}`)
await page.screenshot({ path: sheet, type: 'jpeg', quality: 78 })
await browser.close()
console.log(`${sheet}: ${columns} columns, ${columns * (width + 6) - 6} x ${sheetHeight}`)
