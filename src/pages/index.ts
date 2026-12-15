import type { ComponentType } from 'react'
import { AboutPage } from './AboutPage.tsx'
import { ColophonPage } from './ColophonPage.tsx'
import { ContactPage } from './ContactPage.tsx'
import { ExperimentsPage } from './ExperimentsPage.tsx'
import { JournalPage } from './JournalPage.tsx'
import { NotFoundPage } from './NotFoundPage.tsx'
import { PressPage } from './PressPage.tsx'
import { PrivacyPage } from './PrivacyPage.tsx'
import { TermsPage } from './TermsPage.tsx'

// Every page except the homepage. Each HTML file names its own with data-page.
export const pages: Record<string, ComponentType> = {
  about: AboutPage,
  colophon: ColophonPage,
  contact: ContactPage,
  experiments: ExperimentsPage,
  journal: JournalPage,
  notFound: NotFoundPage,
  press: PressPage,
  privacy: PrivacyPage,
  terms: TermsPage,
}
