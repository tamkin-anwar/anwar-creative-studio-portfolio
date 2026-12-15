// Every page of anwarcreativestudio.com that search engines should know, with the files whose
// words it shows. The build writes the sitemap from this list (scripts/prerender.mjs), dating
// each page by the last commit to those files, and the sweep tests every page on it.
// Shared styling and layout are left out on purpose: a lastmod date should mean the page's
// content changed.
export const SITE = 'https://anwarcreativestudio.com'

export const PAGES = [
  { path: '/', files: ['index.html', 'src/App.tsx', 'src/components/sections', 'src/lib/tours.ts', 'src/content'] },
  { path: '/about/', files: ['about/index.html', 'src/pages/AboutPage.tsx'] },
  { path: '/contact/', files: ['contact/index.html', 'src/pages/ContactPage.tsx'] },
  { path: '/colophon/', files: ['colophon/index.html', 'src/pages/ColophonPage.tsx'] },
  { path: '/privacy/', files: ['privacy/index.html', 'src/pages/PrivacyPage.tsx'] },
  { path: '/terms/', files: ['terms/index.html', 'src/pages/TermsPage.tsx'] },
  { path: '/journal/', files: ['journal/index.html', 'src/pages/JournalPage.tsx', 'src/content/journal.ts'] },
  { path: '/press/', files: ['press/index.html', 'src/pages/PressPage.tsx'] },
  { path: '/experiments/', files: ['experiments/index.html', 'src/pages/ExperimentsPage.tsx'] },
  { path: '/experiments/doorsong/', files: ['public/experiments/doorsong'] },
  { path: '/jotfield/support/', files: ['public/jotfield/support'] },
  { path: '/jotfield/privacy/', files: ['public/jotfield/privacy'] },
  { path: '/jotfield/terms/', files: ['public/jotfield/terms'] },
]
