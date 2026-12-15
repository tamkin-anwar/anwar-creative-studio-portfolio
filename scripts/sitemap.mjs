// Builds sitemap.xml with each page's date taken from git, so nobody has to remember to change it.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { PAGES, SITE } from './site-pages.mjs'

export function sitemap(root) {
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
  // Without the full history every page would get the newest commit's date. Google stops trusting
  // dates that are wrong, so then the sitemap goes out without any.
  let history = false
  try { history = git('rev-parse', '--is-shallow-repository') === 'false' } catch { /* not a git checkout */ }
  if (!history) console.warn('sitemap: no full git history here, so no dates (in CI, set fetch-depth: 0)')

  const lastmod = (files) => {
    if (!history) return ''
    const edited = git('status', '--porcelain', '--', ...files) !== ''
    return edited ? new Date().toLocaleDateString('en-CA') : git('log', '-1', '--format=%cs', '--', ...files)
  }

  const urls = PAGES.map(({ path, files }) => {
    for (const file of files) if (!existsSync(join(root, file))) throw new Error(`scripts/site-pages.mjs: ${path} names ${file}, which doesn't exist`)
    const date = lastmod(files)
    return `  <url>\n    <loc>${SITE}${path}</loc>\n${date ? `    <lastmod>${date}</lastmod>\n` : ''}  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}
