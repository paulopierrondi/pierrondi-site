import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import ContatoPageContent from '@/app/contato/ContatoPageContent'

export const metadata: Metadata = {
  title: 'Contact Paulo Pierrondi',
  description:
    'Get in touch with Paulo Pierrondi about enterprise AI, ServiceNow, AgentOps, operating models and automations with an evidence trail.',
  alternates: {
    canonical: '/en/contato',
    languages: {
      'pt-BR': '/contato',
      'en-US': '/en/contato',
      'x-default': '/contato',
    },
  },
  openGraph: {
    title: 'Contact Paulo Pierrondi | pierrondi.dev',
    description: 'Let\'s talk about AI that becomes governed execution.',
    url: '/en/contato',
    siteName: 'pierrondi.dev',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'Contact Paulo Pierrondi' }],
  },
}

export default function ContatoEnPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONTACT"
        title={<>Let&apos;s <span className="text-primary">start a good conversation.</span></>}
        lead="Email (paulo@pierrondi.dev) for architectural context and executive discussions, LinkedIn for global connection, and GitHub for public code."
        chips={['paulo@pierrondi.dev', 'Global LinkedIn', 'Technical + executive']}
      />
      <ContatoPageContent lang="en" />
    </>
  )
}
