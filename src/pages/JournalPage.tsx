import { PageShell } from '../components/PageShell'
import { EndMark } from '../components/identity/Lockup'
import { entryId, journal } from '../content/journal'

const format = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

export function JournalPage() {
  return (
    <PageShell eyebrow="Newsroom">
      <div className="prose-page flex flex-col gap-[var(--space-3)]">
        <h1 className="leading-[1.1]" style={{ fontSize: 'var(--text-display)' }}>
          News from Anwar Creative Studio.
        </h1>
        <p>
          Releases and milestones from Anwar Creative Studio, newest first. You can also{' '}
          <a href={`${import.meta.env.BASE_URL}journal/feed.xml`}>follow along with RSS</a>.
        </p>
        <ol className="journal-list">
          {journal.map((entry) => (
            <li key={entryId(entry)} id={entryId(entry)} className="journal-entry">
              <p className="font-mono journal-meta">
                <time dateTime={entry.date}>{format(entry.date)}</time>
                {entry.product ? <span> &middot; {entry.product}</span> : null}
              </p>
              <h2 className="journal-title">
                <a href={`#${entryId(entry)}`}>{entry.title}</a>
              </h2>
              <p>{entry.body}</p>
              {entry.link ? (
                <p>
                  {entry.link.href.startsWith('/') ? (
                    <a href={`${import.meta.env.BASE_URL}${entry.link.href.slice(1)}`}>{entry.link.label} →</a>
                  ) : (
                    <a href={entry.link.href} target="_blank" rel="noreferrer">
                      {entry.link.label} ↗
                    </a>
                  )}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
        <p>
          Logos, screenshots and the fact sheet are in the <a href={`${import.meta.env.BASE_URL}press/`}>press kit</a>.&nbsp;<EndMark />
        </p>
      </div>
    </PageShell>
  )
}
