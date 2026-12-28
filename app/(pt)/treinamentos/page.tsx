import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import PageHeader from '@/components/PageHeader'
import TreinamentosContent from '@/app/treinamentos/TreinamentosContent'
import { TREINAMENTOS_COPY } from '@/app/treinamentos/treinamentos-content'
import { buildTrainingSchema } from '@/app/treinamentos/training-schema'

export const metadata: Metadata = {
  title: 'Treinamento ServiceNow sob medida e CSDM',
  description:
    'Treinamento ServiceNow sob medida, hands-on: CSDM, CMDB e Service Graph para Now Assist e AI Agents, com exercícios no problema real do seu time.',
  alternates: {
    canonical: '/treinamentos',
    languages: {
      'pt-BR': '/treinamentos',
      'en-US': '/en/treinamentos',
      'x-default': '/treinamentos',
    },
  },
  openGraph: {
    title: 'Treinamento ServiceNow sob medida e CSDM | pierrondi.dev',
    description:
      'Treinamento ServiceNow sob medida, hands-on: CSDM, CMDB e Service Graph para Now Assist e AI Agents, com exercícios no problema real do seu time.',
    url: '/treinamentos',
    siteName: 'pierrondi.dev',
    type: 'website',
    locale: 'pt_BR',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'Treinamentos em IA, coding e ServiceNow com Paulo Pierrondi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Treinamento ServiceNow sob medida e CSDM | pierrondi.dev',
    description:
      'Treinamento ServiceNow sob medida, hands-on: CSDM, CMDB e Service Graph para Now Assist e AI Agents, com exercícios no problema real do seu time.',
    images: ['/og'],
  },
}

export default function TreinamentosPage() {
  const copy = TREINAMENTOS_COPY.pt

  return (
    <>
      <JsonLd data={buildTrainingSchema('pt')} />
      <PageHeader
        eyebrow={copy.header.eyebrow}
        title={<>Eu treino times para <span className="text-primary">operar IA</span>, não para assistir demo.</>}
        lead={copy.header.lead}
        chips={copy.header.chips}
      />
      <TreinamentosContent lang="pt" />
    </>
  )
}
