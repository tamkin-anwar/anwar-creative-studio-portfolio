# Anwar Creative Studio

Live at [anwarcreativestudio.com](https://anwarcreativestudio.com). The company website of Anwar Creative Studio, an independent software company. Artha and Corres are its two flagship apps, and the site presents the company the way Apple or Panic present theirs: in the company's own voice, with the founder named once, under Leadership on About.

Contact: contact@anwarcreativestudio.com

## Running locally

```sh
npm install
npm run dev
npm run build
npm run lint
```

React 19, TypeScript, Vite and Tailwind CSS v4. Every page is prerendered to HTML at build time (`src/entry-server.tsx`, `scripts/prerender.mjs`), then React hydrates it. Fonts are self-hosted. GitHub Actions deploys `dist/` to GitHub Pages when main is updated, on the custom domain anwarcreativestudio.com (set in the repo's Pages settings, DNS at Namecheap).

## Testing on every screen

```sh
npm run sweep -- local
npm run sweep
```

The first builds this checkout and tests it; the second tests the live sites. Both go through every page of anwarcreativestudio.com and corres.app, in all its languages, from a folded phone to a large desktop, in the Chrome and Safari engines. What each check does, and what the checks can't do, is in `scripts/sweep/README.md`.

## Where things live

- `src/components/sections/`: the homepage, from the hero to the footer.
- `src/lib/tours.ts`: the Artha and Corres tours on the homepage.
- `src/components/identity/Lockup.tsx`: the hanging a, the "Anwar." lockup and the "a." end mark.
- `src/components/devices/Bezels.tsx`: Apple's Product Bezels around the live screens.
- `src/styles/site.css`: shared design (header, footer, inner pages). `src/styles/home.css`: the homepage only, loaded by `src/main.tsx`. Tokens for light and dark are in `src/styles/theme.css`.
- `src/content/`: company facts, the Newsroom entries (`journal.ts`) and links. Each entry has its own address, /journal/#date-title, and the build writes the newest 30 to /journal/feed.xml (`src/feed.ts`). If you reword a published title, keep its old address with `slug`.
- `src/pages/`: About, Newsroom (at /journal/), Press, Contact, About this site (at /colophon/), Privacy, Terms and the 404 page. /now/ forwards to the Newsroom (`public/now/index.html`). Experiments (`src/pages/ExperimentsPage.tsx`) lists small pieces that aren't products; Doorsong's hosted copy is `public/experiments/doorsong/` (from the Doorsong repo, with no em dashes, company links and its own preview image).
- `src/components/CommandPalette.tsx`: the Menu button and ⌘K navigation. The homepage runs React; every other page is plain HTML with a small script (`src/lib/menu.ts`) that fetches React and the menu the first time it's opened. Anything interactive on those pages has to be started from `src/page-main.tsx`.
- `src/styles/fonts.css`: the three typefaces, and the stand-ins matched to their widths so text doesn't move when they load.
- `scripts/site-pages.mjs`: the list of pages in the sitemap. The build dates each one by its last commit, so add a new page here and leave the dates alone.
- `public/og-image.png`: the card shown when a link to the site is shared.
- `design/`: the design record, every homepage concept and the logo study. Not deployed.

Corres also has a copy of its site at anwarcreativestudio.com/corres/ (static, `public/corres/`), with its iPhone Duo section, support, terms and the privacy policy (what each service sees, how long each record is kept, and how to delete it). `scripts/publish-corres-app.sh` publishes the same files to corres.app; edit them here, never in corres-site.

Jotfield’s help, privacy policy and terms are at anwarcreativestudio.com/jotfield/support/, /privacy/ and /terms/ (static, `public/jotfield/`), copied from `Web/public/` in the Jotfield repo with the links pointed here. Change both when the words change. /jotfield/ itself forwards to the Jotfield section of the homepage. Keep `public/google3cee5c276a72f1e6.html`: it proves the domain to Google.

Built by Anwar Creative Studio.
