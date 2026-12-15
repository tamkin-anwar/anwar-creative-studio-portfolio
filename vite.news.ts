import { fileURLToPath } from 'node:url'
import { runnerImport, type Plugin } from 'vite'

const ID = 'virtual:latest-news'
const JOURNAL = fileURLToPath(new URL('./src/content/journal.ts', import.meta.url))

/** The date, title, product and address of the three newest Newsroom entries, for the homepage. */
export function latestNews(): Plugin {
  return {
    name: 'latest-news',
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    async load(id) {
      if (id !== `\0${ID}`) return
      this.addWatchFile(JOURNAL)
      const { module } = await runnerImport<typeof import('./src/content/journal.ts')>(JOURNAL)
      const latest = module.journal
        .slice(0, 3)
        .map((entry) => ({ id: module.entryId(entry), date: entry.date, title: entry.title, product: entry.product }))
      return `export const latest = ${JSON.stringify(latest)}`
    },
  }
}
