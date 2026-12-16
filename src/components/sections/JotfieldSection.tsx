import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { IPhoneBezel } from '../devices/Bezels'
import { links } from '../../content/links'
import { Fn } from './Footnotes'

const BASE = import.meta.env.BASE_URL

// Jotfield is still in beta, so it gets its own section below the two flagships
// rather than a card beside them. The phone is drawn in Jotfield's own design
// system (paper, New York, one vermilion point) from its App Store shots, with
// sample notes. The circles work: tap one and the line leaves the list, as in
// the app. The first one ticks itself once, when the phone comes into view.
type Row = { id: string; text: string; why?: string; when: string; group: 'up' | 'any'; note?: string }

// The sample notes from Jotfield's own App Store shots
const ROWS: Row[] = [
  { id: 'mockups', text: 'I’ll send her the updated mockups by Thursday', why: 'You said you would · Call with Priya', when: 'Thursday', group: 'up' },
  { id: 'seeds', text: 'Need to order seeds before February', why: 'You meant to · Ideas for the garden', when: 'Jan 31, 2027', group: 'up' },
  { id: 'sam', text: 'Ask Sam about the annual plan discount', why: 'To look into', when: '2 hr. ago', group: 'any', note: 'Call with Priya' },
  { id: 'testers', text: 'What did we promise the early testers?', why: 'A question', when: '2 hr. ago', group: 'any', note: 'Call with Priya' },
  { id: 'counter', text: 'Confirm the countertop measurements', when: '2 days ago', group: 'any', note: 'Kitchen renovation' },
  { id: 'dana', text: 'Waiting on Dana for the revised quote', why: 'Waiting on someone', when: '2 days ago', group: 'any', note: 'Kitchen renovation' },
  { id: 'sink', text: 'Still not sure whether to keep the old sink', why: 'Not decided', when: '2 days ago', group: 'any', note: 'Kitchen renovation' },
]

const GROUPS = [
  { key: 'up', label: 'Coming up' },
  { key: 'any', label: 'Anytime' },
] as const

export function JotfieldSection() {
  const phone = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState<string[]>([])
  const [leaving, setLeaving] = useState<string[]>([])
  const open = ROWS.filter((r) => !done.includes(r.id))

  const tick = (id: string) => {
    if (leaving.includes(id) || done.includes(id)) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return setDone((d) => [...d, id])
    setLeaving((l) => [...l, id])
    // the point fills the circle, then the row leaves (as in the app)
    window.setTimeout(() => {
      setDone((d) => [...d, id])
      setLeaving((l) => l.filter((x) => x !== id))
    }, 720)
  }

  useEffect(() => {
    const el = phone.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          timer = window.setTimeout(() => tick('mockups'), 1400)
        }
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(timer)
    }
    // run once, on the first view
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section className="sec" id="jotfield" aria-labelledby="jotfield-title">
      <div className="intro">
        <div>
          <div className="appname"><img src={`${BASE}press/jotfield-icon.png`} alt="" loading="lazy" decoding="async" /><span><b id="jotfield-title">Jotfield</b><small>Notes that know what&rsquo;s still open.</small></span></div>
          <p className="soon">In beta</p>
          <h2 className="h2">The notes you meant to come back to.</h2>
          <p className="lead">Jotfield reads your notes on your device for the lines that are still open: something you said you&rsquo;d do, a question you haven&rsquo;t answered, someone you&rsquo;re waiting on. It opens on that short list, in your own words, with the reason each one is there.</p>
        </div>
        <div>
          <ul className="ticks"><li>Read on your device, with no cloud AI, and synced end-to-end encrypted</li><li>Checklists, links between notes, photos, and recordings written out as you speak</li><li>iPhone, iPhone Duo, iPad, Mac and Apple Watch, in seven languages</li></ul>
          <p className="soon-meta">In beta on TestFlight<Fn n={[1, 4]} />, free while it is, and on its way to the App Store.</p>
          <div className="links"><a className="tlink" href={links.jotfieldBeta}>Join the beta &rarr;</a><a className="tlink" href={`${BASE}jotfield/support/`}>Help &rarr;</a></div>
        </div>
      </div>
      <div className="duo jdemo">
        <div>
          <div className="dev iphone jphone" style={{ '--ip-w': 'min(300px, 100vw - 56px)', margin: '0 auto' } as CSSProperties} ref={phone}>
            <div className="screen"><div className="jscreen" role="group" aria-label="Jotfield’s Open list, with sample notes. Tap a circle to mark that line done.">
              <div className="sbar" aria-hidden="true"><span>9:57</span><span className="icons"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg viewBox="0 0 16 12"><path d="M8 11.6 10.4 9a3.4 3.4 0 0 0-4.8 0L8 11.6Zm-4.3-4.6 1.4 1.5a4.2 4.2 0 0 1 5.8 0l1.4-1.5a6.2 6.2 0 0 0-8.6 0ZM.8 4l1.4 1.5a8.3 8.3 0 0 1 11.6 0L15.2 4A10.3 10.3 0 0 0 .8 4Z" fill="currentColor"/></svg><svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="18" height="8" rx="2" fill="currentColor"/><path d="M25 4v4a2 2 0 0 0 0-4Z" fill="currentColor" opacity=".45"/></svg></span></div>
              <div className="jnav" aria-hidden="true"><b>Jotfield</b><span className="jmore"><i></i><i></i><i></i></span></div>
              <div className="jbody">
                <div className="jdate" aria-hidden="true">Friday, December 11</div>
                <div className="jcount" aria-live="polite">{open.length ? `${open.length} still open` : 'Nothing open.'}</div>
                <div className="jchips" aria-hidden="true"><span>Priya <small>1</small></span><span>Sam <small>1</small></span><span>Dana <small>1</small></span></div>
                {open.length === 0 && (
                  <div className="jempty">
                    <p>Nothing in your notes is waiting on you.</p>
                    <button type="button" onClick={() => setDone([])}>Show the sample again</button>
                  </div>
                )}
                {GROUPS.map((g) => {
                  const rows = open.filter((r) => r.group === g.key)
                  if (!rows.length) return null
                  return (
                    <div key={g.key}>
                      <div className="jgroup" aria-hidden="true">{g.label}</div>
                      {rows.map((r, i) => (
                        <div key={r.id}>
                          {r.note && r.note !== rows[i - 1]?.note ? (
                            <div className="jnote" aria-hidden="true">{r.note} <small>{rows.filter((x) => x.note === r.note).length}</small></div>
                          ) : null}
                          <div className={`jrow${leaving.includes(r.id) ? ' leaving' : ''}`}>
                            <button type="button" className="jdot" onClick={() => tick(r.id)} aria-label={`Mark done: ${r.text}`}><i></i></button>
                            <div className="jtext">{r.text}</div>
                            <div className="jwhy"><span>{r.why}</span><span className="jwhen">{r.when}</span></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                })}
              </div>
              <div className="jsearch" aria-hidden="true"><span><svg viewBox="0 0 20 20"><circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.8" fill="none"/><path d="m13 13 3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>Search Notes or #tags</span><i><svg viewBox="0 0 20 20"><path d="M4 16h3.5L16 7.5 12.5 4 4 12.5V16Z" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinejoin="round"/></svg></i></div>
              <span className="homebar"></span>
            </div></div><IPhoneBezel />
          </div>
        </div>
        <div>
          <ol className="jpoints">
            <li><b>It notices</b><span>Promises, questions, decisions and the people you&rsquo;re waiting on, found in what you already write. Nothing to file or tag.</span></li>
            <li><b>It says why</b><span>Every line keeps its reason and how long it has been open. &ldquo;By Thursday&rdquo; becomes a date, and &ldquo;waiting on Dana&rdquo; puts it with Dana.</span></li>
            <li><b>It stays quiet</b><span>Tick it, cross it out or write &ldquo;done&rdquo;, and it leaves the list. There are no badges or red dots, and every change can be undone.</span></li>
            <li><b>It&rsquo;s ready before you meet</b><span>When someone on your calendar has something open with you, it moves to the top, under that meeting. You turn this on yourself, and your calendar is read on your device.</span></li>
          </ol>
          <p className="jtry">Tap a circle on the phone to try it.</p>
        </div>
      </div>
    </section>
  )
}
