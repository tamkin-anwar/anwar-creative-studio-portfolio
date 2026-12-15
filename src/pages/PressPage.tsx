import { PageShell } from '../components/PageShell'
import { Lockup, Symbol } from '../components/identity/Lockup'
import { company } from '../content/company'
import { links } from '../content/links'

const BASE = import.meta.env.BASE_URL

export function PressPage() {
  return (
    <PageShell eyebrow="Press kit">
      <div className="prose-page flex flex-col gap-[var(--space-3)]">
        <h1 className="leading-[1.1]" style={{ fontSize: 'var(--text-display)' }}>
          Press kit.
        </h1>
        <p>
          Everything you need to write about Anwar Creative Studio, Artha, Corres or Jotfield. Use any of it freely
          in coverage. For anything else, including interviews or beta access for review, write to{' '}
          <a href={`mailto:${links.email}?subject=Press`}>{links.email}</a>.
        </p>
        <p>
          <a href={`${BASE}press/anwar-creative-studio-press-kit.zip`} className="btn">
            Download the press kit (zip, 4 MB)
          </a>
        </p>

        <h2>The company</h2>
        <dl className="detail-list">
          <dt>Name</dt>
          <dd>{company.name}</dd>
          <dt>Legal name</dt>
          <dd>{company.legalName}</dd>
          <dt>What it is</dt>
          <dd>An independent software company making apps for iPhone, iPad, Mac and Apple Watch</dd>
          <dt>Founder</dt>
          <dd>Tamkin Anwar</dd>
          <dt>Based in</dt>
          <dd>{company.registered}</dd>
          <dt>Funding</dt>
          <dd>Independent and self-funded</dd>
        </dl>

        <h2>The logo</h2>
        <p>
          The studio&rsquo;s mark is a lowercase a hanging from a headline, with a gold point. Beside it,
          &ldquo;Anwar.&rdquo; ends on the same gold point.
        </p>
        <div className="brand-tiles">
          <figure className="brand-tile on-paper">
            <Lockup big />
            <figcaption>On light backgrounds</figcaption>
          </figure>
          <figure className="brand-tile on-ink">
            <Lockup big />
            <figcaption>On dark backgrounds</figcaption>
          </figure>
          <figure className="brand-tile on-paper square">
            <Symbol className="sym" />
            <figcaption>The hanging a, for square spaces</figcaption>
          </figure>
        </div>
        <ul>
          <li>Leave clear space around the logo of at least half its height.</li>
          <li>Keep it at least 80 px wide on screen, 20 mm in print.</li>
          <li>Use the files as they are: no recoloring, stretching, outlines, shadows or effects.</li>
          <li>In text, write the name as &ldquo;Anwar Creative Studio&rdquo;.</li>
        </ul>
        <p className="brand-files">
          <a href={`${BASE}press/identity/anwar-lockup-ink.png`}>Lockup, dark ink (PNG)</a>
          <a href={`${BASE}press/identity/anwar-lockup-light.png`}>Lockup, light ink (PNG)</a>
          <a href={`${BASE}press/identity/anwar-symbol-ink.svg`}>The hanging a, dark (SVG)</a>
          <a href={`${BASE}press/identity/anwar-symbol-light.svg`}>The hanging a, light (SVG)</a>
          <a href={`${BASE}press/identity/USING-THE-LOGO.txt`}>How to use the logo (text)</a>
        </p>

        <h2>Artha</h2>
        <div className="press-product">
          <img src={`${BASE}press/artha-icon.webp`} alt="The Artha app icon" width={96} height={96} />
          <p>
            <strong>Know what&rsquo;s safe to spend.</strong> Artha opens on one number: what&rsquo;s safe to spend
            for the rest of the month, with the bills still to come already counted. Free on the web, with an app for iPhone, iPad, Mac
            and Apple Watch in beta on TestFlight, on one account. It speaks 18 languages and handles about 160
            currencies, with no bank login, ads or tracking. Safe to spend is free; Artha Pro adds Artha AI, receipts and scans read for you, scenarios
            and longer reports, at $9.99 a month or $79.99 a year after a one-month free trial, once it goes on sale.
            Until then everyone in the beta has Pro free, and anyone with an account by November 12, 2026, or who uses the apps on TestFlight before the sale, keeps it free for good.{' '}
            <a href={links.artha} target="_blank" rel="noreferrer">arthaapp.com</a>
          </p>
        </div>

        <div className="press-shots bare">
          <img src={`${BASE}press/artha-iphone.webp`} alt="Artha on iPhone, showing what’s safe to spend with sample figures" width={700} height={1429} loading="lazy" />
          <img src={`${BASE}press/artha-mac.webp`} alt="Artha on Mac, showing Today with sample figures" width={1600} height={1053} loading="lazy" />
        </div>

        <h2>Corres</h2>
        <div className="press-product">
          <img src={`${BASE}press/corres-icon.webp`} alt="The Corres app icon" width={96} height={96} />
          <p>
            <strong>Email, considered.</strong> Corres opens on the emails that ask something of you, with the
            reason each one is there. Gmail, Outlook, iCloud Mail and other IMAP accounts in one inbox, on
            iPhone, iPad, Mac and Apple Watch, in 29 languages. It reads and sorts mail on the device, and
            summarizes and drafts replies with Apple Intelligence where the device has it. In beta on TestFlight, where Pro is free. Mail is free, with a count of what needs you; Corres Pro adds all of Needs You, Waiting,
            answers in Search, summaries and suggested replies, at $14.99 a month or $149.99 a year, after a two-week free trial.{' '}
            <a href={links.corres} target="_blank" rel="noreferrer">corres.app</a>
          </p>
        </div>
        <div className="press-shots">
          <img src={`${BASE}press/corres-iphone.jpg`} alt="Corres on iPhone, showing Needs You with sample mail" width={414} height={900} loading="lazy" />
          <img src={`${BASE}press/corres-mac.jpg`} alt="Corres on Mac, showing Needs You and an invitation with sample mail" width={1400} height={875} loading="lazy" />
        </div>

        <h2>Jotfield</h2>
        <div className="press-product">
          <img src={`${BASE}press/jotfield-icon.png`} alt="The Jotfield app icon" width={96} height={96} />
          <p>
            <strong>Notes that know what&rsquo;s still open.</strong> Jotfield reads your notes on your device for
            the lines you meant to come back to, like something you said you&rsquo;d do, a question you haven&rsquo;t
            answered or someone you&rsquo;re waiting on, and opens on that list, in your own words, with the reason
            each one is there. There&rsquo;s no cloud AI, and sync is end-to-end encrypted. In beta on TestFlight for iPhone,
            iPhone Duo, iPad, Mac and Apple Watch, in seven languages.{' '}
            <a href={`${BASE}#jotfield`}>A first look</a>
          </p>
        </div>

        <h2>In the zip</h2>
        <ul>
          <li>A one-page fact sheet</li>
          <li>The logo and the hanging a, with how to use them</li>
          <li>Artha, Corres and Jotfield app icons at 1024 &times; 1024</li>
          <li>Artha on iPhone and Mac, made with sample figures</li>
          <li>Corres screenshots on iPhone, iPad and Mac, made with sample mail</li>
        </ul>
        <p>
          Recent news is in the <a href={`${BASE}journal/`}>Newsroom</a>.
        </p>
      </div>
    </PageShell>
  )
}
