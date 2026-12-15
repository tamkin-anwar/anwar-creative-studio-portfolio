# Device sweep

Tests that anwarcreativestudio.com and corres.app look right and work on every screen, from a 280 px folded phone to a 2560 px desktop, in the Chrome and Safari engines. Written during the December 2026 sweep, which found three faults on corres.app that only showed on narrow phones and in some languages.

## Running it

```sh
npm run sweep                  # the live sites, every check
npm run sweep -- local         # this checkout: builds it, serves it on port 4173, tests it
npm run sweep -- quick         # leaves out the slow last check
npm run sweep -- local nobuild only=widths,header
```

Run it with `local` before publishing a change, and again without it once the change is live. Every check prints PASS or FAIL, and the run ends with a summary. DID NOT FINISH means the check itself stopped, usually on a slow network answer: run that one again with `only=`. The whole run takes about twenty minutes; `quick` takes about eight.

The checks use Playwright, which is not one of the site's dependencies. If it is missing, the run says so and gives the one command that installs it and its browsers: `npx playwright install chromium webkit`.

## The checks

Run one or a few with `only=`, or start a check directly: `node scripts/sweep/widths.mjs` for the live sites. With `local`, a check started directly expects the built site to be served already on port 4173; the runner does that for you.

| Check | What it answers |
| --- | --- |
| `widths` | Does any page scroll sideways? Every page, at 25 widths. |
| `header` | Does corres.app's header fit in every language? Nothing overlapping, cut or outside the bar, at 17 widths. |
| `covered` | Can every link and button be tapped, or is something else lying on top of it? |
| `interactions` | Do the menu, the tours, the questions, the anchors, Doorsong and corres.app's links work when used, by touch and by mouse? |
| `reveal` | Does every section and picture on corres.app appear when the page is scrolled the way a person scrolls? |
| `links` | Does every link and image on every page answer? |
| `pages` | The slow one. Opens every page at 13 screen sizes and reports pages that didn't load, script errors, files that failed, broken pictures and sideways scrolling. |

The pages come from the two sitemaps (`scripts/site-pages.mjs`, which the studio's sitemap is built from, and `public/corres/sitemap.xml`), so a new page or a new language is tested as soon as it is in its sitemap.

`pages` takes options: `sizes=all` for all 22 screen sizes, `scheme=dark`, `langs=all` for corres.app's home page in every language, `page=journal` for only the pages whose address contains that text, and `shots=all` (or a size's name) to save a full-page screenshot of each page. `sheet.mjs` lays those screenshots side by side in one picture to look over by eye.

Results and screenshots are written to `scripts/sweep/out/`, which git ignores.

## What the checks expect

- On the narrowest screens corres.app's header drops the Pricing link first and the wordmark second, and keeps the button whole. `header` lists where each happens. The dropped link is clipped from view, and still there for screen readers and keyboards.
- The studio site's menu, on a touch screen, opens without raising the keyboard and shows a Close button in place of the key hints.
- 382, 669 and 951 px are the iPhone Duo's page widths in Safari: closed, open and upright, and open. Its screen is wider (466 px closed), and Safari's own bars take the rest.

## What these checks can't do

They run in browser engines on this Mac, not on phones. Before a release, also open both sites on the iPhone Duo simulator in Safari (closed, open, and open upright) and on a real Android phone. The checks also can't judge how a page looks; for that, save screenshots with `shots=` and look at them.

## Traps

- corres.app shows its sections as they scroll into view and loads pictures late. A script that scrolls faster than a person gets screenshots with blank stretches. That is the script's doing, which is why `pages` and `reveal` scroll slowly.
- corres.app scrolls smoothly, so a tap sent while the page is still moving lands on the wrong thing. `settle()` in `lib.mjs` waits for the page to stop.
- Test the built site (`local`), not `npm run dev`: the dev server answers `/corres/ja/` with the studio's home page.
- On the local server three things differ from the live sites and are not faults: the analytics beacon is refused, Safari's engine reports view transitions it skipped, and a page that doesn't exist answers 200 rather than 404. The checks allow for all three.
- Doorsong opens behind a "Tap to begin" screen that covers its controls on purpose. `covered` and `interactions` begin the piece first.
- Safari doesn't give a button focus when it is tapped, which is why the Menu button focuses itself.
