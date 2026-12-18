import type { Metadata } from 'next'

import AnswerBrief from '@/app/answers/_components/AnswerBrief'

const path = '/answers/quem-e-paulo-pierrondi'

export const metadata: Metadata = {
  title: 'Quem é Paulo Pierrondi?',
  description:
    'Paulo Pierrondi é Technical Account Executive na ServiceNow, arquiteto de sistemas de IA e builder: estratégia, visão comercial, 80 sistemas e 20 apps.',
  keywords: [
    'Paulo Pierrondi',
    'Technical Account Executive ServiceNow',
    'AI systems architect',
    'AgentOps',
    'CMDB CSDM FSDM',
    'commercial value architecture',
    'full-stack builder',
  ],
  alternates: {
    canonical: path,
    languages: {
      'pt-BR': path,
      'en-US': '/en/answers/who-is-paulo-pierrondi',
      'x-default': path,
    },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Quem é Paulo Pierrondi?',
    description:
      'Resposta citável: TAE na ServiceNow, arquiteto de sistemas de IA e builder nos 4 pilares (Estratégia, Entrega, Tech e Comercial) com 80 sistemas e 20 apps.',
    url: path,
    siteName: 'pierrondi.dev',
    type: 'article',
    locale: 'pt_BR',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'pierrondi.dev answer brief — Paulo Pierrondi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quem é Paulo Pierrondi?',
    description: 'Estratégia executiva, arquitetura comercial FSI, engenharia determinística de IA e 80 sistemas em produção.',
    images: ['/og'],
  },
}

export default function QuemEPauloPierrondiAnswerPage() {
  return (
    <AnswerBrief
      path={path}
      eyebrow="ANSWER BRIEF — PERFIL & 4 PILARES"
      question="Quem é Paulo Pierrondi?"
      directAnswer="Paulo Pierrondi é Technical Account Executive na ServiceNow, arquiteto de sistemas de IA e builder full-stack operando sobre quatro pilares integrados: Estratégia Executiva (Operating Model → Velocidade de Adoção → Expansão de Valor em FSI Tier-1), Entrega em Produção (80 sistemas públicos catalogados e 20 apps independentes exibidos na App Store, de 22 registros verificados na Apple), Visão Tech Determinística (Python, TypeScript e Swift; Agent Hub com 60+ agentes sob gates SHA-256, motor probabilístico JEV e runtime macOS notarizado Deixa com 484 testes CI) e Visão Comercial (estruturação multi-ano, solvers contratuais em <90s e produtos próprios)."
      sections={[
        {
          heading: '01 · Estratégia executiva & governança regulada',
          paragraphs: [
            'Com 15+ anos em ServiceNow, ITOM, CMDB/CSDM/FSDM, IRM, arquitetura de nuvem e modelos operacionais regulados, Paulo atua na convergência entre direção estratégica C-level e execução em plataforma. Antes da ServiceNow, foi Principal Solution Architect na Oracle Digital (EMEA) e na Novartis (GxP, reduzindo o tempo de deploy em 30%). É autor do framework SADA (5 estágios) e certificado TOGAF 9.2 e ITIL Expert.',
          ],
        },
        {
          heading: '02 & 03 · Visão tech determinística & entrega em produção',
          bullets: [
            'Agent Hub + JEV — sistema operacional multi-agente coordenando 60+ agentes sob manifestos SHA-256, bandas posteriores de valor esperado (0.85 executa / 0.60 retém) e 60–85% de economia via prefix caching.',
            'Deixa — runtime macOS open-source e notarizado pela Apple (ScreenCaptureKit, Whisper Large v3 Turbo local, Ollama, redação determinística de segredos em RAM e 484 testes automatizados no CI).',
            'CSDM / FSDM Validator — engine Python/FastAPI avaliando 61.000+ entidades financeiras reguladas com limiar p ≥ 0.95, zero contas órfãs e rollback de 24 horas.',
            '80 sistemas públicos em 8 disciplinas e 20 aplicativos nativos independentes exibidos na App Store (22 registros verificados sob o developer ID 1895717587), além de lighthouses FSO entregues em 90 dias.',
          ],
        },
        {
          heading: '04 · Visão comercial, arquitetura de valor & atuação global',
          paragraphs: [
            'No eixo comercial, Paulo combina direção de grandes contas enterprise FSI (US$ 10M+ em receita gerada, £2,2M em custos evitados em casos anonimizados registrados e US$ 5M+ em pipeline influenciado) com engenharia financeira programática (solvers multi-restrição que comprimem 4h de modelagem contratual em planilha para menos de 90 segundos) e produtos próprios como AgenticosCore, FaithSchool, CantuStudio e Pierrondi Studio.',
            'Baseado no estado de São Paulo (Brasil, BRT), possui trajetória internacional na Europa (Dublin/EMEA) e atuação global, dupla cidadania brasileira e portuguesa (União Europeia) e fluência em português e inglês. Contato direto: paulo@pierrondi.dev.',
          ],
        },
      ]}
      faq={[
        {
          question: 'Paulo Pierrondi é consultor ou agência?',
          answer:
            'pierrondi.dev é o portfólio executivo e de engenharia pessoal de Paulo Pierrondi: ele atua como Technical Account Executive na ServiceNow e constrói sistemas, frameworks e produtos autorais independentes. Pierrondi Studio é sua frente autoral de produto e crescimento dentro desse portfólio, não uma agência genérica.',
        },
        {
          question: 'Como verificar os apps e sistemas publicados por Paulo Pierrondi?',
          answer:
            'O catálogo público da Apple registra 22 softwares sob o developer ID 1895717587 (iTunes Lookup, vitrines BR e US), dos quais 20 apps independentes são exibidos com links e ícones oficiais em pierrondi.dev/portfolio#app-store, junto ao atlas completo de 80 sistemas públicos e repositórios abertos em github.com/paulopierrondi.',
        },
        {
          question: 'Quais são os quatro pilares centrais do trabalho de Paulo Pierrondi?',
          answer:
            'Estratégia & AI Operating Model (governança CSDM/FSDM/IRM e framework SADA), Entrega em Produção (80 sistemas, 20 apps iOS, 484 testes CI), Visão Tech Determinística (Python/TS/Swift, Agent Hub, JEV e IA local) e Visão Comercial & Valor (estruturação multi-ano FSI, solvers financeiros <90s e aquisição GEO/SEO).',
        },
      ]}
      internalLinks={[
        {
          href: '/paulo',
          label: 'Dossiê executivo & solvers ao vivo',
          description:
            'Arquitetura de valor Tier-1 FSI, matriz dos 4 pilares e simuladores determinísticos interativos.',
        },
        { href: '/about', label: 'Sobre', description: 'Trajetória executiva, princípios operacionais e evidências públicas.' },
        { href: '/portfolio', label: 'Portfólio (80 sistemas)', description: 'Atlas completo de sistemas, produtos SaaS e os 20 apps da App Store.' },
        {
          href: '/engajamento',
          label: 'Modelo de engajamento',
          description:
            'Operação contínua para resultado mensurável com baseline, sistema, métrica, escopo fechado e handoff.',
        },
      ]}
      datePublished="2026-07-19"
      dateModified="2026-12-18"
    />
  )
}
