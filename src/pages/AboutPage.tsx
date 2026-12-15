import { PageShell } from '../components/PageShell'
import { company, principles } from '../content/company'
import { links } from '../content/links'
import { EndMark } from '../components/identity/Lockup'

export function AboutPage() {
  return (
    <PageShell eyebrow="About">
      <div className="prose-page flex flex-col gap-[var(--space-3)]">
        <h1 className="leading-[1.1]" style={{ fontSize: 'var(--text-display)' }}>
          An independent software company.
        </h1>
        <p>
          Anwar Creative Studio makes software for iPhone, iPad, Mac, Apple Watch and the web. Our apps open
          on the answer you came for: what&rsquo;s safe to spend, or which emails need you. We build our own
          products, support them for the long term, and don&rsquo;t take on client work.
        </p>

        <h2>What we make</h2>
        <p>
          <strong>Artha</strong> opens on what&rsquo;s safe to spend: what&rsquo;s left for the month once the
          bills still to come are counted, and what that comes to each day. It never asks for a bank login, and it speaks 18 languages.
          It&rsquo;s free on the web, and the app for iPhone, iPad, Mac and Apple Watch is in beta on
          TestFlight, on its way to the App Store.{' '}
          <a href={links.artha} target="_blank" rel="noreferrer">arthaapp.com</a>
        </p>
        <p>
          <strong>Corres</strong> is an email app that opens on what needs you: the emails that ask
          something of you, with the reason each one is there. Gmail, Outlook, iCloud Mail and other IMAP
          accounts share one inbox, on iPhone, iPad, Mac and Apple Watch, in 29 languages. It&rsquo;s in beta
          on TestFlight, on its way to the App Store.{' '}
          <a href={links.corres} target="_blank" rel="noreferrer">corres.app</a>
        </p>

        <p>
          Our newest app is <strong>Jotfield</strong>, a notes app that reads your notes on your device for what&rsquo;s
          still open: something you said you&rsquo;d do, a question you haven&rsquo;t answered, someone you&rsquo;re
          waiting on. It&rsquo;s in beta on TestFlight for iPhone, iPad, Mac and Apple Watch, on its way to the App
          Store.{' '}
          <a href={`${import.meta.env.BASE_URL}#jotfield`}>A first look</a>
        </p>
        <p>
          We also make <strong>Tether</strong>, a Chrome extension for watching shows and movies in sync with
          someone far away.{' '}
          <a href={links.tether} target="_blank" rel="noreferrer">Chrome Web Store</a>
        </p>
        <p>
          Smaller pieces we make to try out an idea, like Doorsong, are on the{' '}
          <a href={`${import.meta.env.BASE_URL}experiments/`}>Experiments</a> page.
        </p>

        <h2>Why we started</h2>
        <p>
          The studio started with a habit: looking for an app, not loving any of the ones out there, and
          building the one we wanted. Artha began because budgeting apps showed every number except how much
          you can safely spend. Corres began because no email app answered the first question of the
          morning: which of these need me?
        </p>
        <p>
          We&rsquo;re independent and self-funded. There are no investors to answer to and no advertisers
          to please, so the apps answer only to the people who use them.
        </p>

        <h2>Leadership</h2>
        <p>
          Anwar Creative Studio was founded by Tamkin Anwar, who leads the company&rsquo;s product, design and
          engineering. Everything we ship is designed, built and supported in-house.&nbsp;<EndMark />
        </p>

        <h2>Our commitments</h2>
        <ul>
          {principles.map((p) => (
            <li key={p.statement}>
              <strong>{p.statement}</strong> {p.support}
            </li>
          ))}
        </ul>

        <h2>Company details</h2>
        <dl className="detail-list">
          <dt>Company</dt>
          <dd>{company.legalName}, {company.entity}</dd>
          <dt>Founder</dt>
          <dd>{company.founder}</dd>
          <dt>Funding</dt>
          <dd>Independent and self-funded</dd>
          <dt>Contact</dt>
          <dd>
            <a className="hit" href={`mailto:${links.email}`}>{links.email}</a>
          </dd>
          <dt>Careers</dt>
          <dd>We&rsquo;re not hiring right now.</dd>
        </dl>
      </div>
    </PageShell>
  )
}
