export type PositioningLang = 'pt' | 'en'

export const CANONICAL_METRICS = {
  publicCatalogSystems: 80,
  catalogDisciplines: 8,
  publicAppStoreApps: 20,
  verifiedAppleDeveloperRecords: 22,
  appleDeveloperId: '1895717587',
  governedAgents: '60+',
  multiLlmLanes: 6,
  deixaCiChecks: 484,
  fsdmGraphNodes: '61K+',
  fsdmConfidenceFloor: '0.95',
  financialSolverTurnaround: '4h → <90s',
  fsoLighthouseDays: 90,
  fsoBuildCompression: '40–55%',
  atfCoverageFloor: '85%',
  prefixCacheSavings: '60–85%',
  productionWorkflows: '500+',
  hoursSaved: '50,000+',
  recordedRevenueGeneratedUsd: 'US$ 10M+',
  enterprisePipelineInfluencedUsd: 'US$ 5M+',
  recordedCostAvoidedGbp: '£2.2M',
} as const

export interface CanonicalPillarBadge {
  name: string
  note?: string
}

export interface CanonicalPillar {
  id: 'strategy' | 'delivery' | 'tech' | 'commercial'
  index: '01' | '02' | '03' | '04'
  kicker: string
  title: string
  shortLabel: string
  kpiBadge: string
  icon: 'Landmark' | 'Rocket' | 'BrainCircuit' | 'Briefcase'
  summary: string
  badges: CanonicalPillarBadge[]
}

export const FOUR_PILLARS: Record<PositioningLang, CanonicalPillar[]> = {
  pt: [
    {
      id: 'strategy',
      index: '01',
      kicker: 'ESTRATÉGIA & OPERATING MODEL',
      title: 'Estratégia Executiva & Governança',
      shortLabel: 'Estratégia',
      kpiBadge: 'Operating Model → Expansão',
      icon: 'Landmark',
      summary:
        'Direção executiva conectando modelo operacional de IA, governança regulatória FSI (CSDM/CMDB/FSDM/IRM) e velocidade de adoção à expansão sustentável.',
      badges: [
        { name: 'AI Operating Model', note: 'SADA · 5 estágios' },
        { name: 'Tier-1 FSI Governance', note: 'FSDM · IRM · SoD' },
        { name: 'ServiceNow Architecture', note: 'CSDM · CMDB · Now Assist' },
        { name: 'Enterprise Track Record', note: 'ServiceNow · Oracle · Novartis' },
        { name: 'TOGAF 9.2 · ITIL Expert' },
      ],
    },
    {
      id: 'delivery',
      index: '02',
      kicker: 'ENTREGA & ESCALA EM PRODUÇÃO',
      title: 'Entrega Real & Velocidade em Produção',
      shortLabel: 'Entrega',
      kpiBadge: '80 sistemas · 20 apps iOS · 90d',
      icon: 'Rocket',
      summary:
        'Zero slideware: propriedade ponta a ponta do desenho arquitetural ao software publicado, testado em CI, notarizado e operado em produção.',
      badges: [
        { name: '80 sistemas públicos', note: '8 disciplinas' },
        { name: '20 apps na App Store', note: '22 registros Apple' },
        { name: '484 testes CI', note: 'runtime macOS notarizado' },
        { name: '500+ workflows', note: '50.000+ horas poupadas' },
        { name: 'Lighthouses 90 dias', note: '40–55% ciclo menor · ≥85% ATF' },
      ],
    },
    {
      id: 'tech',
      index: '03',
      kicker: 'VISÃO TECH & ENGENHARIA DETERMINÍSTICA',
      title: 'Sistemas Determinísticos & AgentOps',
      shortLabel: 'Visão Tech',
      kpiBadge: '60+ agentes · 61K+ nós · -60–85%',
      icon: 'BrainCircuit',
      summary:
        'Envelopes determinísticos ao redor de modelos probabilísticos em Python, TypeScript e Swift: roteamento por valor esperado, validação de grafos e IA local.',
      badges: [
        { name: 'Agent Hub + JEV', note: '60+ agentes · bandas 0.85/0.60' },
        { name: 'Python · TypeScript · Swift', note: 'FastAPI · Next.js · PostgreSQL' },
        { name: 'FSDM Graph Engine', note: '61K+ entidades · p ≥ 0.95' },
        { name: 'Deixa Local-AI Runtime', note: 'Whisper · Ollama · RAM Egress Guard' },
        { name: 'Economia de Inferência', note: '60–85% prefix cache' },
      ],
    },
    {
      id: 'commercial',
      index: '04',
      kicker: 'VISÃO COMERCIAL, GTM & VALOR',
      title: 'Arquitetura Comercial, Receita & GTM',
      shortLabel: 'Visão Comercial',
      kpiBadge: 'US$ 10M+ receita · <90s solver',
      icon: 'Briefcase',
      summary:
        'Estruturação econômica multi-ano em contas estratégicas, solvers determinísticos de precificação/margem e construção de produtos próprios com aquisição GEO/SEO.',
      badges: [
        { name: 'US$ 10M+ receita gerada', note: '£2,2M custos evitados (casos)' },
        { name: 'US$ 5M+ pipeline enterprise', note: 'direção de contas FSI' },
        { name: 'Financial Constraint Solver', note: '4h planilha → <90s código' },
        { name: 'Produtos & Legacy Exit', note: 'AgenticosCore · Cantu · FaithSchool' },
        { name: 'Aquisição Multi-Engine', note: 'GEO · SEO · Answer Graphs' },
      ],
    },
  ],
  en: [
    {
      id: 'strategy',
      index: '01',
      kicker: 'STRATEGY & OPERATING MODEL',
      title: 'Executive Strategy & Platform Governance',
      shortLabel: 'Strategy',
      kpiBadge: 'Operating Model → Expansion',
      icon: 'Landmark',
      summary:
        'Executive leadership connecting AI operating models, Tier-1 FSI regulatory governance (CSDM/CMDB/FSDM/IRM), and adoption velocity to compounding platform value.',
      badges: [
        { name: 'AI Operating Model', note: 'SADA · 5-stage framework' },
        { name: 'Tier-1 FSI Governance', note: 'FSDM · IRM · SoD' },
        { name: 'ServiceNow Architecture', note: 'CSDM · CMDB · Now Assist' },
        { name: 'Enterprise Track Record', note: 'ServiceNow · Oracle · Novartis' },
        { name: 'TOGAF 9.2 · ITIL Expert' },
      ],
    },
    {
      id: 'delivery',
      index: '02',
      kicker: 'PRODUCTION DELIVERY & SCALE',
      title: 'Relentless Shipping & Production Velocity',
      shortLabel: 'Delivery',
      kpiBadge: '80 systems · 20 iOS apps · 90d',
      icon: 'Rocket',
      summary:
        'Zero slideware: end-to-end ownership from architectural thesis to live, CI-verified, Apple-notarized, and production-operated software systems.',
      badges: [
        { name: '80 public-safe systems', note: '8 disciplines' },
        { name: '20 App Store apps', note: '22 verified Apple records' },
        { name: '484 CI assertions', note: 'Apple-notarized macOS runtime' },
        { name: '500+ workflows shipped', note: '50,000+ hours saved' },
        { name: '90-day FSO lighthouses', note: '40–55% faster build · ≥85% ATF' },
      ],
    },
    {
      id: 'tech',
      index: '03',
      kicker: 'TECH VISION & DETERMINISTIC SYSTEMS',
      title: 'Deterministic Engineering & AgentOps',
      shortLabel: 'Tech Vision',
      kpiBadge: '60+ agents · 61K+ nodes · -60–85%',
      icon: 'BrainCircuit',
      summary:
        'Deterministic envelopes around probabilistic models in Python, TypeScript, and Swift: expected-value routing, graph conformance engines, and local-first AI.',
      badges: [
        { name: 'Agent Hub + JEV', note: '60+ agents · 0.85/0.60 bands' },
        { name: 'Python · TypeScript · Swift', note: 'FastAPI · Next.js · PostgreSQL' },
        { name: 'FSDM Graph Engine', note: '61K+ entities · p ≥ 0.95' },
        { name: 'Deixa Local-AI Runtime', note: 'Whisper · Ollama · RAM Egress Guard' },
        { name: 'Inference Economics', note: '60–85% prefix-cache cut' },
      ],
    },
    {
      id: 'commercial',
      index: '04',
      kicker: 'COMMERCIAL VISION, GTM & VALUE',
      title: 'Commercial, Deal & Revenue Architecture',
      shortLabel: 'Commercial Vision',
      kpiBadge: 'US$ 10M+ revenue · <90s solver',
      icon: 'Briefcase',
      summary:
        'Multi-year institutional economic structuring, deterministic margin/FX deal solvers, and commercial productization backed by multi-engine GEO/SEO acquisition.',
      badges: [
        { name: 'US$ 10M+ revenue generated', note: '£2.2M cost avoided (recorded)' },
        { name: 'US$ 5M+ enterprise pipeline', note: 'Tier-1 FSI account direction' },
        { name: 'Financial Constraint Solver', note: '4h spreadsheets → <90s code' },
        { name: 'Products & Legacy Exit', note: 'AgenticosCore · Cantu · FaithSchool' },
        { name: 'Multi-Engine Acquisition', note: 'GEO · SEO · Answer Graphs' },
      ],
    },
  ],
}

export const GLOBAL_EXECUTIVE_MOBILITY = {
  pt: 'Baseado no estado de São Paulo (Brasil), com trajetória internacional na Europa (Dublin/EMEA), EUA e América Latina; dupla cidadania brasileira e portuguesa (União Europeia) e atuação fluente em português e inglês.',
  en: 'Based in São Paulo state, Brazil, with international operating experience across EMEA (Dublin), the United States, and Latin America; dual Brazilian and Portuguese (EU) citizen fluent in Portuguese and English.',
} as const
