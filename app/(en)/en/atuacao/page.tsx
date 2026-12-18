import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import AtuacaoContent from '@/app/atuacao/AtuacaoContent'

export const metadata: Metadata = {
  title: 'Enterprise AI work and AgentOps',
  description:
    'Where Paulo Pierrondi creates value: AI Operating Model, ServiceNow, AgentOps and enterprise strategy, from diagnosis to governed execution.',
  alternates: {
    canonical: '/en/atuacao',
    languages: {
      'pt-BR': '/atuacao',
      'en-US': '/en/atuacao',
      'x-default': '/atuacao',
    },
  },
  openGraph: {
    title: 'Enterprise AI work and AgentOps | pierrondi.dev',
    description: 'AI Operating Model, ServiceNow and AgentOps for regulated enterprise environments.',
    url: '/en/atuacao',
    siteName: 'pierrondi.dev',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'Paulo Pierrondi enterprise AI work' }],
  },
}

export default function AtuacaoEnPage() {
  return (
    <>
      <PageHeader
        eyebrow="WORK · 4 PILLARS"
        title={<>Where I <span className="text-primary">create value.</span></>}
        lead="Four integrated pillars — Executive Strategy, Production Delivery, Deterministic Tech Vision, and Commercial Value Architecture — from thesis to governed execution."
        chips={['01 · Strategy', '02 · Delivery', '03 · Tech Vision', '04 · Commercial Vision']}
      />
      <AtuacaoContent lang="en" />
    </>
  )
}
