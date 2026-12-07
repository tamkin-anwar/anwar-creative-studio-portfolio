// The whole sweep in one command. See README.md in this folder.
//
//   npm run sweep                 the live sites, every check
//   npm run sweep -- local        this checkout: builds it, serves it, tests it
//   npm run sweep -- quick        leaves out the slow every-page-at-every-size pass
//   npm run sweep -- only=widths,header
//   npm run sweep -- local nobuild
import { spawn, spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { LOCAL, PORT, ROOT, args } from './lib.mjs'

const words = process.argv.slice(2)
const CHECKS = [
  ['widths', 'Sideways scrolling at 25 widths'],
  ['header', 'corres.app header in every language'],
  ['covered', 'Covered links and buttons'],
  ['interactions', 'Menus, tours, questions and links'],
  ['reveal', 'corres.app sections and pictures'],
  ['links', 'Links and images'],
  ['pages', 'Every page at every size'],
]
const wanted = args.only ? args.only.split(',') : CHECKS.map(([name]) => name).filter((name) => !(words.includes('quick') && name === 'pages'))
const unknown = wanted.filter((name) => !CHECKS.some(([n]) => n === name))
if (unknown.length) {
  console.error(`No such check: ${unknown.join(', ')}. The checks are: ${CHECKS.map(([n]) => n).join(', ')}.`)
  process.exit(2)
}

const answers = () => fetch(`http://localhost:${PORT}/`).then((r) => r.ok, () => false)
let server
if (LOCAL) {
  if (!words.includes('nobuild')) {
    console.log('Building the site...')
    if (spawnSync('npm', ['run', 'build'], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] }).status !== 0) {
      console.error('The build failed, so there is nothing to test.')
      process.exit(2)
    }
  }
  if (await answers()) {
    console.log(`Using the server already on port ${PORT}.`)
  } else {
    server = spawn(join(ROOT, 'node_modules/.bin/vite'), ['preview', '--port', String(PORT), '--strictPort'], { cwd: ROOT, stdio: 'ignore' })
    for (let i = 0; i < 40 && !(await answers()); i++) await new Promise((r) => setTimeout(r, 250))
    if (!(await answers())) {
      server.kill()
      console.error(`The preview server did not start on port ${PORT}.`)
      process.exit(2)
    }
  }
}
// keep the Mac from going to sleep partway through, which shows up as pages that never loaded
const awake = process.platform === 'darwin' ? spawn('caffeinate', ['-i', '-w', String(process.pid)], { stdio: 'ignore' }) : null
awake?.on('error', () => {})
const stop = () => server && server.kill()
process.on('SIGINT', () => { stop(); process.exit(130) })

console.log(`Testing ${LOCAL ? 'this checkout, built and served on localhost' : 'the live sites'}.\n`)
const summary = []
for (const [name, title] of CHECKS.filter(([n]) => wanted.includes(n))) {
  console.log(`\n=== ${title} (${name}) ===`)
  const started = Date.now()
  const pass = [...(LOCAL ? ['local'] : []), ...words.filter((w) => w.includes('=') && !w.startsWith('only='))]
  const { status } = spawnSync(process.execPath, [join(ROOT, 'scripts/sweep', name + '.mjs'), ...pass], { cwd: ROOT, stdio: 'inherit' })
  summary.push([title, status, Math.round((Date.now() - started) / 1000)])
}
stop()

console.log('\n=== Summary ===')
for (const [title, status, seconds] of summary) console.log(`${status === 0 ? 'PASS' : status === 1 ? 'FAIL' : 'DID NOT FINISH'}  ${title}  (${seconds}s)`)
process.exit(summary.every(([, status]) => status === 0) ? 0 : 1)
