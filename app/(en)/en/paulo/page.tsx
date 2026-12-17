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
    title: 'Paulo Pierrondi — Applied AI Systems & Agent Infrastructure',
    description:
      'Deterministic multi-agent runtimes, typed confidence routing, local/hybrid LLM inference, and regulated FSI engineering.',
    url: '/en/paulo',
    siteName: 'pierrondi.dev',
    type: 'profile',
    locale: 'en_US',
    alternateLocale: ['pt_BR'],
    images: [
      {
        url: '/og',
        width: 1200,
        height: 630,
        alt: 'Paulo Pierrondi — Applied AI Systems & Agent Infrastructure',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paulo Pierrondi — Applied AI Systems Engineering',
    description:
      'Deterministic runtime layers around probabilistic AI: multi-agent infrastructure, local/hybrid LLM engines, and FSI systems.',
    images: ['/og'],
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
