import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import AtuacaoContent from '@/app/atuacao/AtuacaoContent'

export const metadata: Metadata = {
  title: 'Atuação em IA enterprise e AgentOps',
  description:
    'Onde Paulo Pierrondi gera valor: AI Operating Model, ServiceNow, AgentOps e estratégia enterprise, do diagnóstico à execução governada.',
  alternates: {
    canonical: '/atuacao',
    languages: {
      'pt-BR': '/atuacao',
      'en-US': '/en/atuacao',
      'x-default': '/atuacao',
    },
  },
  openGraph: {
    title: 'Atuação em IA enterprise e AgentOps | pierrondi.dev',
    description: 'AI Operating Model, ServiceNow e AgentOps para ambientes enterprise regulados.',
    url: '/atuacao',
    siteName: 'pierrondi.dev',
    type: 'website',
    locale: 'pt_BR',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'Atuação de Paulo Pierrondi em IA enterprise' }],
  },
}

export default function AtuacaoPage() {
  return (
    <>
      <PageHeader
        eyebrow="ATUAÇÃO · 4 PILARES"
        title={<>Onde eu <span className="text-primary">gero valor.</span></>}
        lead="Quatro pilares integrados — Estratégia Executiva, Entrega em Produção, Visão Tech Determinística e Visão Comercial — da tese à execução governada."
        chips={['01 · Estratégia', '02 · Entrega', '03 · Visão Tech', '04 · Visão Comercial']}
      />
      <AtuacaoContent lang="pt" />
    </>
  )
}
