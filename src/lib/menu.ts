import { openCommandPalette } from './commandPalette'

// The menu on prerendered pages. The palette and React (about 70 KB compressed) are fetched the
// first time someone reaches for the menu, and then it's the same palette as on the homepage.
let palette: Promise<unknown> | undefined
let ready = false

function load() {
  palette ??= import('./palette.tsx').catch((error) => {
    palette = undefined // a dropped connection: the next press tries again
    throw error
  })
  return palette as Promise<typeof import('./palette.tsx')>
}

async function open() {
  if (ready) return openCommandPalette()
  try {
    const { mountPalette } = await load()
    if (ready) return
    ready = true
    mountPalette()
  } catch {
    // the footer has the same links
    document.querySelector('footer')?.scrollIntoView()
  }
}

export function startMenu() {
  const button = document.querySelector<HTMLButtonElement>('.site-menu')
  const preload = () => void load().catch(() => {})
  for (const event of ['pointerenter', 'pointerdown', 'focus'] as const) {
    button?.addEventListener(event, preload, { once: true, passive: true })
  }
  button?.addEventListener('click', () => {
    // Safari doesn't focus a button it is tapped on, and focus has to come back here
    button.focus()
    void open()
  })
  window.addEventListener('keydown', (event) => {
    // once it's mounted, the palette listens for its own shortcut
    if (ready || !(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return
    event.preventDefault()
    void open()
  })
}
