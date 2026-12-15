import { createRoot } from 'react-dom/client'
import { pages } from './pages/index.ts'

/** Dev server only: draws the page that the build would have prerendered. */
export function renderPage(root: HTMLElement) {
  const Page = pages[root.dataset.page ?? '']
  if (!Page) throw new Error(`No page called ${root.dataset.page}`)
  createRoot(root).render(<Page />)
}
