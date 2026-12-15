import './index.css'

// The entry for every page except the homepage. These pages are plain HTML by the time they
// reach the browser, so the only script they need is the menu's, and React waits until it opens.
const root = document.getElementById('root')!

if (import.meta.env.DEV) {
  // the dev server has no prerendered HTML, so it draws the page here
  void import('./dev-page.tsx').then((m) => m.renderPage(root))
} else {
  void import('./lib/menu.ts').then((m) => m.startMenu())
}

if (root.dataset.page === 'colophon' || root.dataset.page === 'notFound') {
  void import('./lib/consoleEasterEgg.ts').then((m) => m.printConsoleEasterEgg())
}
