import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import JsonLd from '@/components/JsonLd'
import BlogContent from '@/app/blog/BlogContent'
import { posts } from '@/app/blog/posts'
import { buildBlogHubSchema } from '@/lib/seo/blog-hub'

export const metadata: Metadata = {
  title: 'IA enterprise, ServiceNow e AgentOps',
  description:
    'Notas sobre IA enterprise, ServiceNow e AgentOps: modelo operacional, governança e execução. Treinamento sob medida fica na página de treinamentos.',
  alternates: {
    canonical: '/blog',
    languages: {
      'pt-BR': '/blog',
      'en-US': '/en/blog',
      'x-default': '/blog',
    },
  },
  openGraph: {
    title: 'IA enterprise, ServiceNow e AgentOps | pierrondi.dev',
    description:
      'Notas sobre IA enterprise, ServiceNow e AgentOps: modelo operacional, governança e execução. Treinamento sob medida fica na página de treinamentos.',
    url: '/blog',
    siteName: 'pierrondi.dev',
    type: 'website',
    locale: 'pt_BR',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'IA enterprise, ServiceNow e AgentOps no pierrondi.dev' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IA enterprise, ServiceNow e AgentOps | pierrondi.dev',
    description:
      'Notas sobre IA enterprise, ServiceNow e AgentOps: modelo operacional, governança e execução. Treinamento sob medida fica na página de treinamentos.',
    images: ['/og'],
  },
}

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={buildBlogHubSchema({
          name: 'IA enterprise, ServiceNow e AgentOps',
          description:
            'Notas sobre IA enterprise, ServiceNow e AgentOps: modelo operacional, governança e execução. Treinamento sob medida fica na página de treinamentos.',
          posts,
        })}
      />
      <PageHeader
        eyebrow="IDEIAS"
        title={<>Notas sobre <span className="text-primary">IA enterprise.</span></>}
        lead={
          <>
            Notas sobre IA enterprise, ServiceNow e AgentOps: modelo operacional, governança e execução. A plataforma está em{' '}
            <Link href="/blog/servicenow-como-plataforma-de-orquestracao">
              ServiceNow como camada de orquestração de IA
            </Link>
            . Treinamento de ServiceNow sob medida fica em <Link href="/treinamentos">treinamentos</Link>.
          </>
        }
      />
      <BlogContent lang="pt" />
    </>
  )
}
