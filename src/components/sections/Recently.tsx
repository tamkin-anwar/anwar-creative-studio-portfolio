import { latest } from 'virtual:latest-news'

const BASE = import.meta.env.BASE_URL
const short = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

// The newest Newsroom entry for each app: dated proof the company is shipping. They come from
// vite.news.ts, so the homepage carries three headlines and not the whole Newsroom.
export function Recently() {
  return (
    <section className="sec" id="recently" aria-labelledby="recently-title">
      <p className="kicker">Newsroom</p>
      <h2 className="h2" id="recently-title">Latest news.</h2>
      <div className="stand">
        {latest.map((entry) => (
          <a key={entry.id} href={`${BASE}journal/#${entry.id}`}>
            <time dateTime={entry.date}>{short(entry.date)}</time>
            <span>{entry.title}</span>
            <em>{entry.product}</em>
          </a>
        ))}
      </div>
      <a className="tlink more" href={`${BASE}journal/`}>All news →</a>
    </section>
  )
}
