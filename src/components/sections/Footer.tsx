import { company } from '../../content/company'
import { links } from '../../content/links'
import { Lockup } from '../identity/Lockup'

const BASE = import.meta.env.BASE_URL

const columns = [
  {
    title: 'Products',
    items: [
      { label: 'Artha', href: links.artha },
      { label: 'Corres', href: links.corres },
      { label: 'Jotfield', href: `${BASE}#jotfield` },
      { label: 'Tether', href: links.tether },
      { label: 'Experiments', href: `${BASE}experiments/` },
    ],
  },
  {
    title: 'Company',
    items: [
      { label: 'About', href: `${BASE}about/` },
      { label: 'Newsroom', href: `${BASE}journal/` },
      { label: 'Press kit', href: `${BASE}press/` },
    ],
  },
  {
    title: 'Support',
    items: [
      { label: 'Artha', href: 'https://arthaapp.com/support' },
      { label: 'Corres', href: 'https://corres.app/support/' },
      { label: 'Jotfield', href: `${BASE}jotfield/support/` },
      { label: 'Contact', href: `${BASE}contact/` },
    ],
  },
  {
    title: 'Legal',
    items: [
      { label: 'Privacy', href: `${BASE}privacy/` },
      { label: 'Terms', href: `${BASE}terms/` },
      { label: 'About this site', href: `${BASE}colophon/` },
    ],
  },
]

export function Footer() {
  return (
    <footer className="wrap site-footer">
      <div className="foot">
        <div>
          <a href={BASE} className="site-home" aria-label="Anwar Creative Studio, home">
            <Lockup big />
          </a>
          <span className="foot-line">{company.descriptor}</span>
          <a className="foot-mail" href={`mailto:${links.email}`}>{links.email}</a>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <b>{column.title}</b>
            {column.items.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
              >
                {item.label}
              </a>
            ))}
          </nav>
        ))}
      </div>
      <div className="legal">
        <span>
          {/* each half stays whole, so a phone breaks the line at the dot, not inside "United States" */}
          <span className="whitespace-nowrap">&copy; {company.year} {company.legalName}</span> &middot;{' '}
          <span className="whitespace-nowrap">{company.registered}</span>
        </span>
        <span>Looked for it. Didn&rsquo;t love it. Built it.</span>
      </div>
    </footer>
  )
}
