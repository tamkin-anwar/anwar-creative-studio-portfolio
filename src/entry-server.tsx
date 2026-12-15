import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { pages } from './pages/index.ts'

// Used only at build time (scripts/prerender.mjs) so every page ships real HTML for search
// engines and link previews. In the browser the homepage hydrates it; the others stay as they are.
export { feed } from './feed.ts'

export function render(page: string) {
  const Page = page === 'home' ? App : pages[page]
  if (!Page) throw new Error(`No page called ${page}`)
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  )
}
