import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { OFFICIAL_SAME_AS } from '@/lib/contact'
import { SITE_URL } from '@/lib/site'
import PauloPortfolioExperience from '@/app/paulo/PauloPortfolioExperience'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Paulo Pierrondi — portfólio ServiceNow',
  description:
    'Portfólio executivo de Paulo Pierrondi: ServiceNow, IA governada, inferência de LLMs, Agent OS, produto digital e execução enterprise.',
  keywords: [
    'Paulo Pierrondi',
    'portfólio executivo IA',
    'ServiceNow',
    'LLM inference',
    'LLM training',
    'AI agents',
    'Agent OS',
    'CSDM',
    'Now Assist',
    'enterprise AI governance',
  ],
  alternates: {
    canonical: '/paulo',
    languages: {
      'pt-BR': '/paulo',
      'en-US': '/en/paulo',
      'x-default': '/paulo',
    },
  },
  openGraph: {
    title: 'Paulo Pierrondi - AI Operating Systems for enterprise execution',
    description:
      'A bilingual executive portfolio on ServiceNow, LLM inference, agent governance and product execution.',
    url: '/paulo',
    siteName: 'pierrondi.dev',
    type: 'profile',
    locale: 'pt_BR',
    alternateLocale: ['en_US'],
    images: [
      {
        url: '/assets/paulo-pierrondi-executive-neural.jpg',
        width: 900,
        height: 900,
        alt: 'Paulo Pierrondi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paulo Pierrondi - AI, ServiceNow and Agent OS',
    description:
      'Executive portfolio on ServiceNow, governed AI, LLM inference and agent operating systems.',
    images: ['/assets/paulo-pierrondi-executive-neural.jpg'],
  },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Paulo Pierrondi',
  // Keep entity url on the homepage so /paulo does not fork the official brand URL.
  url: SITE_URL,
  image: `${SITE_URL}/assets/paulo-pierrondi-executive-neural.jpg`,
  jobTitle: 'Technical Account Executive, AI Operator and Agent OS Builder',
  knowsAbout: [
    'ServiceNow',
    'Enterprise AI governance',
    'LLM inference',
    'LLM training and evaluation',
    'Agent operating systems',
    'CSDM',
    'Now Assist',
    'Product execution',
  ],
  sameAs: [...OFFICIAL_SAME_AS],
}

export default function PauloPage() {
  return (
    <>
      <JsonLd data={personSchema} />
      <PauloPortfolioExperience lang="pt" />
    </>
  )
}
