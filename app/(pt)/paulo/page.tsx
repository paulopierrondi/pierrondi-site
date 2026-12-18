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
    title: 'Paulo Pierrondi — Dossiê Executivo: Estratégia, IA & Sistemas FSI',
    description:
      'Estratégia executiva, arquitetura comercial Tier-1 FSI, engenharia determinística de IA (Agent Hub + JEV + Deixa) e 80 sistemas em produção.',
    url: '/paulo',
    siteName: 'pierrondi.dev',
    type: 'profile',
    locale: 'pt_BR',
    alternateLocale: ['en_US'],
    images: [
      {
        url: '/assets/paulo-pierrondi-cinematic-fsi.jpg',
        width: 960,
        height: 1200,
        alt: 'Paulo Pierrondi — Estratégia Executiva, Sistemas de IA & Arquitetura FSI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paulo Pierrondi — Estratégia, Sistemas de IA & Arquitetura FSI',
    description:
      'Dossiê executivo: modelo operacional FSI, visão comercial, sistemas determinísticos de IA e entrega real em produção.',
    images: ['/assets/paulo-pierrondi-cinematic-fsi.jpg'],
  },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Paulo Pierrondi',
  // Keep entity url on the homepage so /paulo does not fork the official brand URL.
  url: SITE_URL,
  image: `${SITE_URL}/assets/paulo-pierrondi-cinematic-fsi.jpg`,
  jobTitle: 'Technical Account Executive',
  knowsAbout: [
    'AI Operating Models and Enterprise Strategy',
    'Commercial and Value Architecture in Tier-1 FSI',
    'ServiceNow Architecture, CSDM, CMDB, FSDM and IRM',
    'Deterministic AI Decision Systems and AgentOps',
    'LLM Inference and Cost Engineering',
    'Full-Stack and Native Software Delivery (Python, TypeScript, Swift)',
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
