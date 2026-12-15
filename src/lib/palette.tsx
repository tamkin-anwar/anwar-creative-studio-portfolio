import { createRoot } from 'react-dom/client'
import { CommandPalette } from '../components/CommandPalette'

/** Adds the palette to a prerendered page, already open. */
export function mountPalette() {
  createRoot(document.body.appendChild(document.createElement('div'))).render(<CommandPalette defaultOpen />)
}
