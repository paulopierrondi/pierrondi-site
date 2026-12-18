import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { profilePageMainEntity } from '@/lib/authority/authority'
import { SITE_URL } from '@/lib/site'
import PauloPortfolioExperience from '@/app/paulo/PauloPortfolioExperience'

export const metadata: Metadata = {
  title: 'Paulo Pierrondi — Applied AI Systems',
  description:
    'Executive brief of Paulo Pierrondi: applied AI systems engineering, deterministic multi-agent runtimes, local LLM inference and FSI architecture.',
  keywords: [
    'Paulo Pierrondi',
    'Applied AI Systems Engineer',
    'Multi-Agent Infrastructure',
    'Deterministic AI Guardrails',
    'LLM Inference Engineering',
    'Local-First AI',
    'Financial Services AI Architecture',
    'Python',
    'TypeScript',
    'Swift',
    'AgentOps',
  ],
  alternates: {
    canonical: '/en/paulo',
    languages: {
      'pt-BR': '/paulo',
      'en-US': '/en/paulo',
      'x-default': '/paulo',
    },
  },
  openGraph: {
    title: 'Paulo Pierrondi — Executive Strategy, Applied AI Systems & FSI Architecture',
    description:
      'Executive strategy, Tier-1 FSI commercial value architecture, deterministic multi-agent runtimes (Agent Hub, JEV, Deixa), and 80 shipped systems.',
    url: '/en/paulo',
    siteName: 'pierrondi.dev',
    type: 'profile',
    locale: 'en_US',
    alternateLocale: ['pt_BR'],
    images: [
      {
        url: '/assets/paulo-pierrondi-cinematic-fsi.jpg',
        width: 960,
        height: 1200,
        alt: 'Paulo Pierrondi — Executive Strategy, Applied AI Systems & FSI Architecture',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paulo Pierrondi — Applied AI Systems & FSI Value Architecture',
    description:
      'Executive strategy, commercial value architecture, deterministic multi-agent runtimes, and shipped production software.',
    images: ['/assets/paulo-pierrondi-cinematic-fsi.jpg'],
  },
}

const enPauloWebPageSchema = {
  '@context': 'https://schema.org',
  '@type': ['WebPage', 'ProfilePage'],
  '@id': `${SITE_URL}/en/paulo#profile`,
  url: `${SITE_URL}/en/paulo`,
  name: 'Paulo Pierrondi — Applied AI Systems',
  description:
    'Executive engineering dossier of Paulo Pierrondi covering applied AI systems, deterministic multi-agent runtimes, local/hybrid LLM inference, and regulated FSI software.',
  inLanguage: 'en-US',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#person` },
  mainEntity: profilePageMainEntity,
  publisher: { '@id': `${SITE_URL}/#organization` },
}

export default function PauloEnPage() {
  return (
    <>
      <JsonLd data={enPauloWebPageSchema} />
      <PauloPortfolioExperience lang="en" />
    </>
  )
}
