import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import ContatoPageContent from '@/app/contato/ContatoPageContent'

export const metadata: Metadata = {
  title: 'Contato com Paulo Pierrondi',
  description:
    'Entre em contato com Paulo Pierrondi para conversar sobre IA enterprise, ServiceNow, AgentOps, modelo operacional e automações com evidência.',
  alternates: {
    canonical: '/contato',
    languages: {
      'pt-BR': '/contato',
      'en-US': '/en/contato',
      'x-default': '/contato',
    },
  },
  openGraph: {
    title: 'Contato com Paulo Pierrondi | pierrondi.dev',
    description: 'Vamos conversar sobre IA que vira execução governada.',
    url: '/contato',
    siteName: 'pierrondi.dev',
    type: 'website',
    locale: 'pt_BR',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'Contato com Paulo Pierrondi' }],
  },
}

export default function ContatoPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONTATO"
        title={<>Vamos <span className="text-primary">abrir uma boa conversa.</span></>}
        lead="Email corporativo (paulo@pierrondi.dev) para contexto estruturado, LinkedIn para conexão executiva e WhatsApp para alinhamento rápido."
        chips={['paulo@pierrondi.dev', 'LinkedIn executivo', 'Técnico + estratégico']}
      />
      <ContatoPageContent lang="pt" />
    </>
  )
}
