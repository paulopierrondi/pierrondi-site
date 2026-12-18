import JsonLd from '@/components/JsonLd'
import { CONTACT, OFFICIAL_SAME_AS } from '@/lib/contact'
import type { HomeLang } from '@/lib/i18n/site-language'
import { SITE_URL } from '@/lib/site'

const SCHEMA_COPY: Record<
  HomeLang,
  {
    personDescription: string
    sadaDescription: string
    websiteDescription: string
    contactActionName: string
  }
> = {
  pt: {
    personDescription:
      'Technical Account Executive na ServiceNow, arquiteto de sistemas de IA e full-stack builder. Une estratégia executiva, arquitetura comercial multi-ano, engenharia determinística (Agent Hub, JEV, Deixa) e 80 sistemas públicos em produção.',
    sadaDescription:
      'Framework independente desenvolvido por Paulo Pierrondi para conectar intenção, contexto, controle, ação e evidência em IA enterprise governada.',
    websiteDescription:
      'Portfólio executivo e de engenharia de Paulo Pierrondi: estratégia, visão comercial, sistemas determinísticos de IA e entrega em produção.',
    contactActionName: 'Contato por email',
  },
  en: {
    personDescription:
      'Technical Account Executive at ServiceNow, AI systems architect, and full-stack builder uniting executive operating-model strategy, multi-year commercial value architecture, deterministic AI runtimes (Agent Hub, JEV, Deixa), and 80 shipped systems.',
    sadaDescription:
      'Independent operating-model framework authored by Paulo Pierrondi connecting intent, context, control, action, and evidence in governed enterprise AI.',
    websiteDescription:
      'Official executive and engineering portfolio of Paulo Pierrondi: strategy, commercial value architecture, deterministic AI systems, and production delivery.',
    contactActionName: 'Contact by email',
  },
}

const SOFTWARE_GRAPH_NODES = [
  {
    '@id': 'https://github.com/paulopierrondi/deixa#software',
    '@type': 'SoftwareSourceCode',
    name: 'Deixa',
    url: 'https://github.com/paulopierrondi/deixa',
    programmingLanguage: ['Swift', 'TypeScript'],
    runtimePlatform: 'macOS 15+ (Apple Silicon)',
    creator: { '@id': `${SITE_URL}/#person` },
  },
  {
    '@id': 'https://faithschool.app/#software',
    '@type': 'SoftwareApplication',
    name: 'FaithSchool',
    url: 'https://faithschool.app',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web, iOS, iPadOS',
    creator: { '@id': `${SITE_URL}/#person` },
    subjectOf: [
      { '@type': 'DataFeed', url: 'https://faithschool.app/answers.json' },
      { '@type': 'DigitalDocument', url: 'https://faithschool.app/llms.txt' },
    ],
  },
  {
    '@id': 'https://cantustudio.app/#software',
    '@type': 'SoftwareApplication',
    name: 'CantuStudio',
    url: 'https://cantustudio.app',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web, iOS, iPadOS',
    creator: { '@id': `${SITE_URL}/#person` },
    subjectOf: [
      { '@type': 'DataFeed', url: 'https://cantustudio.app/answers.json' },
      { '@type': 'DigitalDocument', url: 'https://cantustudio.app/llms.txt' },
    ],
  },
  {
    '@id': 'https://agenticoscore.ai/#software',
    '@type': 'SoftwareApplication',
    name: 'AgenticosCore',
    alternateName: ['Agentic OS Core', 'Agent OS Core'],
    url: 'https://agenticoscore.ai',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    creator: { '@id': `${SITE_URL}/#person` },
    subjectOf: [
      { '@type': 'DataFeed', url: 'https://agenticoscore.ai/answers.json' },
      { '@type': 'DigitalDocument', url: 'https://agenticoscore.ai/llms.txt' },
    ],
  },
]

function buildSiteSchema(lang: HomeLang) {
  const copy = SCHEMA_COPY[lang]

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${SITE_URL}/#organization`,
        '@type': 'Organization',
        name: 'pierrondi.dev',
        alternateName: 'Paulo Pierrondi Studio',
        url: SITE_URL,
        logo: `${SITE_URL}/pierrondi-logo-1024.png`,
        sameAs: [...OFFICIAL_SAME_AS],
        disambiguatingDescription:
          'Official site of Paulo Pierrondi at https://www.pierrondi.dev. Distinct from freelance marketplace listings.',
        founder: { '@id': `${SITE_URL}/#person` },
        knowsAbout: [
          'Enterprise AI operating models and platform strategy',
          'Commercial and enterprise value architecture',
          'ServiceNow, CSDM, CMDB, FSDM and IRM',
          'Deterministic AI decision systems and AgentOps',
          'LLM inference and cost engineering',
          'Full-stack and native software delivery',
        ],
      },
      {
        '@id': `${SITE_URL}/#person`,
        '@type': 'Person',
        name: 'Paulo Pierrondi',
        givenName: 'Paulo',
        familyName: 'Pierrondi',
        // Homepage is the official brand/person entity URL (not /paulo).
        url: SITE_URL,
        image: `${SITE_URL}/assets/paulo-pierrondi-cinematic-fsi.jpg`,
        email: CONTACT.email,
        jobTitle: 'Technical Account Executive',
        description: copy.personDescription,
        disambiguatingDescription:
          'Official website of Paulo Pierrondi at https://www.pierrondi.dev — Technical Account Executive at ServiceNow. Distinct from freelance marketplace listings.',
        address: { '@type': 'PostalAddress', addressCountry: 'BR' },
        worksFor: {
          '@id': 'https://www.servicenow.com/#organization',
          '@type': 'Organization',
          name: 'ServiceNow',
          url: 'https://www.servicenow.com/',
        },
        knowsAbout: [
          'Executive AI Operating Models',
          'Commercial and Enterprise Value Architecture',
          'Financial Services Operations (FSO) and FSDM',
          'ServiceNow, Now Assist and AI Agents',
          'Deterministic AI Decision Systems and AgentOps',
          'LLM Inference and Cost Engineering',
          'CSDM, CMDB and Enterprise AI Governance',
          'Full-Stack and Native Software Engineering (Python, TypeScript, Swift)',
          'TOGAF 9.2 and ITIL Expert Governance',
        ],
        subjectOf: [
          { '@id': `${SITE_URL}/portfolio#collection` },
          { '@id': `${SITE_URL}/feitos/sada-servicenow#work` },
        ],
        sameAs: [...OFFICIAL_SAME_AS],
      },
      ...SOFTWARE_GRAPH_NODES,
      {
        '@id': `${SITE_URL}/feitos/sada-servicenow#work`,
        '@type': 'CreativeWork',
        name: 'SADA — ServiceNow AI-Driven Architecture',
        description: copy.sadaDescription,
        url: `${SITE_URL}/feitos/sada-servicenow`,
        creator: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@id': `${SITE_URL}/#website`,
        '@type': 'WebSite',
        name: 'pierrondi.dev',
        description: copy.websiteDescription,
        url: SITE_URL,
        inLanguage: ['pt-BR', 'en-US'],
        publisher: { '@id': `${SITE_URL}/#organization` },
        about: { '@id': `${SITE_URL}/#person` },
        potentialAction: {
          '@type': 'CommunicateAction',
          target: lang === 'en' ? `${SITE_URL}/en#contact` : `${SITE_URL}/#contact`,
          name: copy.contactActionName,
        },
      },
    ],
  }
}

export default function SiteJsonLd({ lang = 'pt' }: { lang?: HomeLang }) {
  return <JsonLd data={buildSiteSchema(lang)} />
}
