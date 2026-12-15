import { entryId, journal } from './content/journal'

// The Newsroom as RSS 2.0, written to /journal/feed.xml at build time (scripts/prerender.mjs).
const SITE = 'https://anwarcreativestudio.com'
const PAGE = `${SITE}/journal/`
const NEWEST = 30

const esc = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const absolute = (href: string) => (href.startsWith('/') ? SITE + href : href)
// Entries have a day and no time: noon GMT is that same day from California to Dhaka.
const rfc822 = (iso: string) => new Date(`${iso}T12:00:00Z`).toUTCString()

export function feed() {
  const items = journal.slice(0, NEWEST).map((entry) => {
    const url = `${PAGE}#${entryId(entry)}`
    const link = entry.link ? `<p><a href="${esc(absolute(entry.link.href))}">${esc(entry.link.label)}</a></p>` : ''
    return `    <item>
      <title>${esc(entry.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(entry.date)}</pubDate>${entry.product ? `\n      <category>${entry.product}</category>` : ''}
      <description>${esc(`<p>${esc(entry.body)}</p>${link}`)}</description>
    </item>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Anwar Creative Studio Newsroom</title>
    <link>${PAGE}</link>
    <atom:link href="${PAGE}feed.xml" rel="self" type="application/rss+xml" />
    <description>Releases and milestones from Anwar Creative Studio, the makers of Artha and Corres.</description>
    <language>en-us</language>
    <lastBuildDate>${rfc822(journal[0].date)}</lastBuildDate>
${items.join('\n')}
  </channel>
</rss>
`
}
