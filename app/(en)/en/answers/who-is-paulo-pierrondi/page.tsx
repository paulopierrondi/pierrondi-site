import type { Metadata } from 'next'

import AnswerBrief from '@/app/answers/_components/AnswerBrief'

const path = '/en/answers/who-is-paulo-pierrondi'
const ptPath = '/answers/quem-e-paulo-pierrondi'

export const metadata: Metadata = {
  title: 'Who is Paulo Pierrondi?',
  description:
    'Paulo Pierrondi is a Technical Account Executive at ServiceNow, AI systems architect and builder across strategy, commercial value, 80 systems and 20 apps.',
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
      'pt-BR': ptPath,
      'en-US': path,
      'x-default': ptPath,
    },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Who is Paulo Pierrondi?',
    description:
      'Citable answer: TAE at ServiceNow, AI systems architect and four-pillar builder (Strategy, Delivery, Tech, Commercial) with 80 systems and 20 apps.',
    url: path,
    siteName: 'pierrondi.dev',
    type: 'article',
    locale: 'en_US',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'pierrondi.dev answer brief — Paulo Pierrondi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Who is Paulo Pierrondi?',
    description: 'Executive strategy, Tier-1 FSI commercial architecture, deterministic AI systems, and 80 shipped systems.',
    images: ['/og'],
  },
}

export default function WhoIsPauloPierrondiAnswerPage() {
  return (
    <AnswerBrief
      path={path}
      inLanguage="en"
      eyebrow="ANSWER BRIEF — PROFILE & 4 PILLARS"
      question="Who is Paulo Pierrondi?"
      directAnswer="Paulo Pierrondi is a Technical Account Executive at ServiceNow, an AI systems architect and a full-stack builder operating across four integrated pillars: Executive Strategy (Operating Model → Adoption Velocity → Value Expansion in regulated Tier-1 FSI), Production Delivery (80 cataloged public-safe systems and 20 independent App Store apps showcased out of 22 verified Apple records), Deterministic Tech Vision (Python, TypeScript, Swift; Agent Hub coordinating 60+ SHA-256 gated agents, JEV expected-value router, and Apple-notarized Deixa macOS runtime with 484 CI checks), and Commercial Value Architecture (multi-year structuring, sub-90s financial solvers, and owned SaaS products)."
      sections={[
        {
          heading: '01 · Executive strategy & regulated platform governance',
          paragraphs: [
            'With 15+ years across ServiceNow, ITOM, CMDB/CSDM/FSDM, IRM, cloud architecture, and regulated operating models, Paulo bridges C-level strategy with governed platform execution. Prior to ServiceNow, he served as Principal Solution Architect at Oracle Digital (EMEA) and Novartis (GxP, cutting deployment cycles by 30%). He authored the 5-stage SADA framework and holds TOGAF 9.2 and ITIL Expert certifications.',
          ],
        },
        {
          heading: '02 & 03 · Deterministic tech vision & production delivery',
          bullets: [
            'Agent Hub + JEV — multi-agent control plane governing 60+ agents under SHA-256 context manifests, posterior expected-value confidence bands (0.85 execute / 0.60 hold), and 60–85% prefix-cache token savings.',
            'Deixa — open-source, Apple-notarized macOS local-first AI runtime (ScreenCaptureKit, on-device Whisper Large v3 Turbo, local Ollama, deterministic in-RAM secret redaction, and 484 automated CI assertions).',
            'CSDM / FSDM Validator — Python/FastAPI conformance engine evaluating 61,000+ regulated financial entities at p ≥ 0.95 confidence with zero orphan accounts and 24-hour snapshot rollback.',
            '80 distinct public-safe systems across 8 disciplines and 20 showcased independent App Store apps (22 verified records under Apple developer ID 1895717587), alongside 90-day regulated FSO lighthouses.',
          ],
        },
        {
          heading: '04 · Commercial value architecture & global operations',
          paragraphs: [
            'On the commercial axis, Paulo pairs strategic Tier-1 FSI account direction (US$ 10M+ aggregate revenue generated, £2.2M operational cost avoided across recorded anonymized cases, and US$ 5M+ enterprise pipeline influenced) with programmatic financial engineering (sub-90-second multi-constraint margin/FX waterfall solvers replacing 4-hour spreadsheets) and owned commercial products including AgenticosCore, FaithSchool, CantuStudio, and Pierrondi Studio.',
            'Based in São Paulo state, Brazil (BRT), he brings multi-year international experience across EMEA (Dublin) and global enterprise contexts, holds dual Brazilian and Portuguese (European Union) citizenship, and works fluently in English and Portuguese. Direct email: paulo@pierrondi.dev.',
          ],
        },
      ]}
      faq={[
        {
          question: 'Is Paulo Pierrondi a consultant or an agency?',
          answer:
            'pierrondi.dev is Paulo Pierrondi’s personal executive and engineering portfolio: he serves as a Technical Account Executive at ServiceNow and builds independent systems, frameworks, and software products. Pierrondi Studio is his author-led product and growth practice within this portfolio, not a generic agency.',
        },
        {
          question: 'How can I verify the apps and systems shipped by Paulo Pierrondi?',
          answer:
            'Apple’s public developer catalog lists 22 software records for developer ID 1895717587 (BR and US storefronts), with 20 independent apps showcased at pierrondi.dev/portfolio#app-store alongside the 80-entry engineering catalog and open-source repositories at github.com/paulopierrondi.',
        },
        {
          question: 'What are the four core pillars of Paulo Pierrondi’s work?',
          answer:
            'Executive Strategy & AI Operating Model (CSDM/FSDM/IRM governance and SADA), Production Delivery (80 systems, 20 iOS apps, 484 CI checks), Deterministic Tech Vision (Python/TS/Swift, Agent Hub, JEV, local AI), and Commercial Value Architecture (multi-year FSI structuring, sub-90s financial solvers, and GEO/SEO acquisition).',
        },
      ]}
      internalLinks={[
        {
          href: '/en/paulo',
          label: 'Executive engineering brief',
          description: 'Tier-1 FSI value architecture, four-pillar matrix, and live interactive solvers.',
        },
        { href: '/en/about', label: 'About', description: 'Executive trajectory, operating principles, and public evidence.' },
        { href: '/en/portfolio', label: 'Portfolio (80 systems)', description: 'Complete systems atlas, SaaS products, and verified App Store showcase.' },
        {
          href: '/en/engajamento',
          label: 'Engagement model',
          description:
            'Continuous operation for a measurable outcome around baseline, system, metric, bounded scope, and handoff.',
        },
      ]}
      datePublished="2026-09-16"
      dateModified="2026-12-18"
    />
  )
}
