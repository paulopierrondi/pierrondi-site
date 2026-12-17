import { BrainCircuit, Cpu, Network, ShieldCheck, type LucideIcon } from 'lucide-react'

export type PauloLang = 'pt' | 'en'
type NodeColor = 'green' | 'cyan' | 'brass'

export interface DiagramSpec {
  nodes: Array<{ id: string; label: string; x: number; y: number; color: NodeColor }>
  edges: Array<{ from: string; to: string; dashed?: boolean }>
  signals: Array<{ edgeIndex: number; delay: number; duration: number }>
}

export interface ShippedSystemItem {
  id: string
  tag: string
  status: string
  title: string
  summary: string
  mechanism: string
  stack: string[]
  actions: Array<{ label: string; href: string; external?: boolean; download?: boolean }>
}

export interface ArchitectureItem {
  tag: string
  title: string
  subtitle: string
  outcome: string
  href: string
  linkLabel: string
  external?: boolean
}

export interface CapabilityItem {
  icon: LucideIcon
  title: string
  copy: string
}

const ROUTING_SIGNALS = [
  { edgeIndex: 0, delay: 0, duration: 2 },
  { edgeIndex: 1, delay: 2, duration: 2 },
  { edgeIndex: 2, delay: 4, duration: 2 },
  { edgeIndex: 3, delay: 6, duration: 2 },
  { edgeIndex: 4, delay: 8, duration: 2 },
  { edgeIndex: 5, delay: 10, duration: 2 },
]

const INFERENCE_SIGNALS = [
  { edgeIndex: 0, delay: 0, duration: 1.6 },
  { edgeIndex: 1, delay: 1.6, duration: 1.6 },
  { edgeIndex: 2, delay: 3.2, duration: 1.6 },
  { edgeIndex: 3, delay: 4.8, duration: 1.6 },
  { edgeIndex: 4, delay: 6.4, duration: 1.6 },
  { edgeIndex: 6, delay: 8, duration: 1.9 },
]

const LOCAL_SIGNALS = [
  { edgeIndex: 0, delay: 0, duration: 1.7 },
  { edgeIndex: 1, delay: 1.7, duration: 1.7 },
  { edgeIndex: 2, delay: 3.4, duration: 1.7 },
  { edgeIndex: 3, delay: 5.1, duration: 1.7 },
  { edgeIndex: 4, delay: 6.8, duration: 1.7 },
  { edgeIndex: 6, delay: 8.6, duration: 1.9 },
]

const FSI_SIGNALS = [
  { edgeIndex: 0, delay: 0, duration: 1.5 },
  { edgeIndex: 1, delay: 1.5, duration: 1.5 },
  { edgeIndex: 2, delay: 3, duration: 1.5 },
  { edgeIndex: 3, delay: 4.5, duration: 1.5 },
  { edgeIndex: 4, delay: 0.5, duration: 2 },
  { edgeIndex: 5, delay: 2.5, duration: 2 },
]

const DIAGRAM_LABELS: Record<
  PauloLang,
  {
    routing: [string, string, string, string, string, string, string]
    inference: [string, string, string, string, string, string, string]
    local: [string, string, string, string, string, string, string]
    fsi: [string, string, string, string, string, string]
  }
> = {
  en: {
    routing: ['Intent', 'SHA-256 Gate', 'Typed Router', 'Risk / Eval', 'Policy Hold', 'Agent Runner', 'Audit Ledger'],
    inference: ['Query', 'Hybrid RAG', 'Prefix Cache', 'Tiered LLM', 'Refusal Gate', 'Fallback', 'Telemetry'],
    local: ['Audio Stream', 'On-Mac Whisper', 'Egress Guard', 'Local Ollama', 'RAM Sandbox', '484 CI Checks', 'Verified Output'],
    fsi: ['FSI Data Graph', 'Constraint Rules', 'AI Agents', 'Execution', 'Value Ledger', '24h Rollback'],
  },
  pt: {
    routing: ['Intento', 'Gate SHA-256', 'Router Tipado', 'Risco / Eval', 'Human Gate', 'Runner', 'Audit Ledger'],
    inference: ['Tarefa', 'RAG Híbrido', 'Prefix Cache', 'LLM em Tiers', 'Gate Eval', 'Fallback', 'Telemetria'],
    local: ['Áudio Local', 'Whisper Local', 'Egress Guard', 'Ollama Local', 'RAM Sandbox', '484 Testes CI', 'Saída Segura'],
    fsi: ['CSDM / CMDB', 'Regras / MTP', 'AI Agents', 'Workflow', 'Evidência', 'Governança'],
  },
}

export function buildDiagrams(lang: PauloLang): DiagramSpec[] {
  const labels = DIAGRAM_LABELS[lang]
  const [r0, r1, r2, r3, r4, r5, r6] = labels.routing
  const [i0, i1, i2, i3, i4, i5, i6] = labels.inference
  const [l0, l1, l2, l3, l4, l5, l6] = labels.local
  const [f0, f1, f2, f3, f4, f5] = labels.fsi

  return [
    {
      nodes: [
        { id: 'intent', label: r0, x: 44, y: 60, color: 'brass' },
        { id: 'sha', label: r1, x: 152, y: 60, color: 'cyan' },
        { id: 'router', label: r2, x: 278, y: 60, color: 'green' },
        { id: 'eval', label: r3, x: 278, y: 140, color: 'cyan' },
        { id: 'gate', label: r4, x: 152, y: 140, color: 'green' },
        { id: 'runner', label: r5, x: 152, y: 210, color: 'green' },
        { id: 'audit', label: r6, x: 278, y: 210, color: 'brass' },
      ],
      edges: [
        { from: 'intent', to: 'sha' },
        { from: 'sha', to: 'router' },
        { from: 'router', to: 'eval' },
        { from: 'eval', to: 'gate' },
        { from: 'gate', to: 'runner' },
        { from: 'runner', to: 'audit' },
        { from: 'sha', to: 'gate', dashed: true },
      ],
      signals: ROUTING_SIGNALS,
    },
    {
      nodes: [
        { id: 'query', label: i0, x: 50, y: 62, color: 'brass' },
        { id: 'rag', label: i1, x: 155, y: 58, color: 'cyan' },
        { id: 'cache', label: i2, x: 268, y: 62, color: 'green' },
        { id: 'llm', label: i3, x: 286, y: 142, color: 'cyan' },
        { id: 'refusal', label: i4, x: 165, y: 156, color: 'brass' },
        { id: 'fallback', label: i5, x: 55, y: 142, color: 'green' },
        { id: 'telemetry', label: i6, x: 165, y: 215, color: 'green' },
      ],
      edges: [
        { from: 'query', to: 'rag' },
        { from: 'rag', to: 'cache' },
        { from: 'cache', to: 'llm' },
        { from: 'llm', to: 'refusal' },
        { from: 'refusal', to: 'fallback' },
        { from: 'fallback', to: 'query', dashed: true },
        { from: 'refusal', to: 'telemetry' },
        { from: 'cache', to: 'telemetry', dashed: true },
      ],
      signals: INFERENCE_SIGNALS,
    },
    {
      nodes: [
        { id: 'stream', label: l0, x: 56, y: 62, color: 'brass' },
        { id: 'whisper', label: l1, x: 184, y: 62, color: 'cyan' },
        { id: 'egress', label: l2, x: 294, y: 62, color: 'green' },
        { id: 'ollama', label: l3, x: 294, y: 144, color: 'cyan' },
        { id: 'ram', label: l4, x: 184, y: 144, color: 'brass' },
        { id: 'verify', label: l5, x: 56, y: 144, color: 'green' },
        { id: 'output', label: l6, x: 184, y: 212, color: 'green' },
      ],
      edges: [
        { from: 'stream', to: 'whisper' },
        { from: 'whisper', to: 'egress' },
        { from: 'egress', to: 'ollama' },
        { from: 'ollama', to: 'ram' },
        { from: 'ram', to: 'verify' },
        { from: 'verify', to: 'stream', dashed: true },
        { from: 'ram', to: 'output' },
      ],
      signals: LOCAL_SIGNALS,
    },
    {
      nodes: [
        { id: 'graph', label: f0, x: 62, y: 70, color: 'cyan' },
        { id: 'rules', label: f1, x: 192, y: 70, color: 'green' },
        { id: 'agents', label: f2, x: 294, y: 70, color: 'green' },
        { id: 'workflow', label: f3, x: 294, y: 154, color: 'brass' },
        { id: 'value', label: f4, x: 192, y: 154, color: 'green' },
        { id: 'rollback', label: f5, x: 62, y: 154, color: 'brass' },
      ],
      edges: [
        { from: 'graph', to: 'rules' },
        { from: 'rules', to: 'agents' },
        { from: 'agents', to: 'workflow' },
        { from: 'workflow', to: 'value' },
        { from: 'value', to: 'rollback', dashed: true },
        { from: 'rollback', to: 'graph', dashed: true },
        { from: 'rules', to: 'workflow', dashed: true },
      ],
      signals: FSI_SIGNALS,
    },
  ]
}

export const PAULO_PORTFOLIO_COPY = {
  pt: {
    nav: {
      aria: 'Seções do portfólio executivo',
      thesis: 'Tese',
      proof: 'Métricas',
      systems: 'Sistemas',
      work: 'Engenharia',
      motion: 'Arquiteturas',
      contact: 'Contato',
      language: 'EN',
      languageHref: '/en/paulo',
      languageLabel: 'Abrir versão em inglês (/en/paulo)',
      motionOn: 'Pausar fluxo',
      motionOff: 'Ativar fluxo',
      motionOnLabel: 'Pausar animações de arquitetura',
      motionOffLabel: 'Ativar animações de arquitetura',
    },
    hero: {
      eyebrow: 'Portfólio executivo · Applied AI Systems & AgentOps',
      title: 'Sistemas determinísticos ao redor de IA probabilística.',
      lead:
        'Engenharia de sistemas de IA aplicada e arquitetura FSI na ServiceNow. Construo runtimes multi-agente, roteadores tipados por confiança, inferência local/híbrida e automações financeiras em Python, TypeScript e Swift.',
      specs: [
        ['DOMÍNIO', 'Serviços Financeiros Regulados (FSI)'],
        ['STACK', 'Python · TypeScript · Swift · PostgreSQL'],
        ['RUNTIME IA', 'Roteamento Tipado · Evals · Local/Cloud · MCP'],
        ['ESCOPO', 'Execução Global (BR · US · EMEA)'],
      ] as const,
      aboutLabel: 'Trajetória e tese completa:',
      aboutLinkText: 'sobre Paulo Pierrondi',
      aboutHref: '/about',
      ctaPrimary: 'Iniciar conversa técnica',
      ctaSecondary: 'Inspecionar sistemas',
      portrait: 'Retrato executivo de Paulo Pierrondi',
      statusLabel: 'APPLIED AI · ARQUITETURA FSI',
      statusStrong: 'Runtimes governados & sistemas em produção',
    },
    proofTitle: 'Não é apresentação de slides. É engenharia em produção.',
    proofLead:
      'Cada tese arquitetural roda em código versionado: controle de contexto por hash, baterias de avaliação, redação de segredos em memória e produtos publicados.',
    metrics: [
      ['60+', 'agentes sob atestação SHA-256 e gates de risco'],
      ['484', 'testes automatizados verdes no runtime local Deixa'],
      ['20', 'aplicativos iOS e iPadOS publicados na App Store'],
      ['60–85%', 'redução de custo LLM via prefix cache e tiers'],
    ] as const,
    systemsSection: {
      title: 'Sistemas auditáveis em operação.',
      lead:
        'Quatro frentes que demonstram engenharia de software, controle de risco em IA e modelagem determinística sobre fluxos complexos — sem expor dados confidenciais.',
      items: [
        {
          id: 'deixa',
          tag: 'OPEN SOURCE · APPLE NOTARIZED',
          status: 'macOS 15+ · Apple Silicon',
          title: 'Deixa — Runtime Local-First de IA em Tempo Real',
          summary:
            'Aplicação nativa macOS que captura áudio/contexto e transcreve localmente no Mac com Whisper Large v3 Turbo, acoplada a motor dual Ollama local / DeepSeek sob opt-in.',
          mechanism:
            'Inclui modo RAM-only sem persistência em disco, egress-guard determinístico para redação de segredos antes de qualquer chamada externa e 484 testes no CI.',
          stack: ['Swift', 'ScreenCaptureKit', 'Whisper v3 Turbo', 'Ollama', 'Node.js'],
          actions: [
            { label: 'Repositório GitHub', href: 'https://github.com/paulopierrondi/deixa', external: true },
            { label: 'Baixar DMG notarizado', href: '/downloads/deixa', download: true },
          ],
        },
        {
          id: 'agent-hub',
          tag: 'CONTROL PLANE · TYPED ROUTING',
          status: 'Em produção · 170+ repositórios',
          title: 'Agent Hub + JEV — Sistema Operacional Multi-Agente',
          summary:
            'Plano de controle que orquestra mais de 60 agentes especialistas com registry, scheduler, worktrees isoladas, memória estruturada e trilha de auditoria.',
          mechanism:
            'Motor de decisão tipado (JEV) opera por bandas de confiança (>= 0.85 aceita, >= 0.60 retém, abaixo cai em rota determinística) com validação host-verified SHA-256.',
          stack: ['Python', 'TypeScript', 'MCP', 'SHA-256 Gates', 'Eval Harness'],
          actions: [{ label: 'Ver dossiê de execução', href: '/feitos' }],
        },
        {
          id: 'fsi-pricing-engine',
          tag: 'FSI ARCHITECTURE · CASE ANONIMIZADO',
          status: 'Automação determinística + agêntica',
          title: 'Motor Multi-Restrição de Modelagem & Precificação FSI',
          summary:
            'Arquitetura de engenharia que substitui cascatas manuais em planilhas complexas na estruturação de contratos enterprise multi-ano em serviços financeiros.',
          mechanism:
            'Reconcilia histórico contratual, pisos de preço (MTP), dependências de portfólio e regras de alçada para gerar estruturas validadas em minutos.',
          stack: ['Python', 'TypeScript', 'Rules Engine', 'CRM Integration', 'Audit'],
          actions: [{ label: 'Provas de execução enterprise', href: '/feitos' }],
        },
        {
          id: 'fsdm-validator',
          tag: 'DECLARATIVE ENGINE · MULTI-PLATFORM',
          status: 'App público + 20 apps App Store',
          title: 'CSDM / FSDM Validator & Portfólio Multiplataforma',
          summary:
            'Motor declarativo em Python/FastAPI que avalia maturidade de grafos de dados financeiros (61K+ registros), sugere correções com confiança >= 0.95 e mantém rollback de 24h.',
          mechanism:
            'Complementado por produtos completos em produção como CantuStudio (harmonização coral por IA + MusicXML) e 20 apps independentes na App Store (BR/US).',
          stack: ['Python', 'FastAPI', 'Pydantic', 'Next.js', 'SwiftUI'],
          actions: [
            {
              label: 'Abrir FSDM Validator',
              href: 'https://csdm-validator-production.up.railway.app',
              external: true,
            },
            { label: 'Atlas completo de produtos', href: '/portfolio' },
          ],
        },
      ] as ShippedSystemItem[],
    },
    operating: {
      title: 'Disciplina de engenharia para ambientes de alto risco.',
      body:
        'Em finanças e operações críticas, LLMs puros falham por variância. Meu foco é a camada determinística que torna a IA confiável, mensurável e auditável.',
    },
    capabilities: [
      {
        icon: ShieldCheck,
        title: 'Guardrails determinísticos e risco',
        copy:
          'Bandas de confiança, refusal gates, schemas tipados, atestação criptográfica de contexto e controle de raio de explosão antes da execução.',
      },
      {
        icon: BrainCircuit,
        title: 'Inferência LLM, RAG e custo',
        copy:
          'Retrieval híbrido (vetor + FTS), prefix prompt caching, roteamento entre modelos locais e frontier, e eval harnesses contra regressão.',
      },
      {
        icon: Network,
        title: 'Sistemas financeiros e FSI',
        copy:
          'Motores de regras e precificação multi-restrição, conformidade de grafos FSDM/CSDM, reconciliação idempotente e governança regulada.',
      },
      {
        icon: Cpu,
        title: 'Execução full-stack ponta a ponta',
        copy:
          'Da API Python/FastAPI e interfaces Next.js/TypeScript até runtimes macOS assinados/notarizados pela Apple e 20 apps publicados em Swift.',
      },
    ] as CapabilityItem[],
    architectureTitle: 'Arquiteturas operacionais em sinal vivo.',
    architectureLead:
      'Quatro fluxos que ilustram como intenção, dados, política de risco, inferência local/cloud e validação convergem em software confiável.',
    architectures: [
      {
        tag: 'Architecture 01',
        title: 'Roteamento probabilístico tipado & gates de risco',
        subtitle:
          'Intento passa por manifesto SHA-256, bandas de confiança, avaliação de impacto e gate de política antes de acionar o runner e o ledger.',
        outcome: 'Resultado: autonomia multi-agente com zero mutação fora de escopo.',
        href: '/feitos/agentes-governados',
        linkLabel: 'Explorar arquitetura de agentes',
      },
      {
        tag: 'Architecture 02',
        title: 'Inferência híbrida, RAG & engenharia de custo',
        subtitle:
          'RAG híbrido, prefix cache estável, seleção de modelo por tier, refusal gate e telemetria contínua de latência e custo por tarefa.',
        outcome: 'Resultado: 60–85% de compressão em custo de tokens sem perda de precisão.',
        href: '/feitos/llm-inferencia',
        linkLabel: 'Explorar pipeline de inferência',
      },
      {
        tag: 'Architecture 03',
        title: 'IA local-first no dispositivo & Egress Guard',
        subtitle:
          'Captura nativa, Whisper on-device, redação determinística de segredos em RAM, Ollama local e bateria de 484 verificações no CI.',
        outcome: 'Resultado: baixa latência e privacidade verificável em código aberto.',
        href: 'https://github.com/paulopierrondi/deixa',
        linkLabel: 'Inspecionar código no GitHub',
        external: true,
      },
      {
        tag: 'Architecture 04',
        title: 'Sistema de ação FSI & conformidade declarativa',
        subtitle:
          'Grafo de dados financeiros, regras multi-restrição, agentes especializados, rollback de 24h e trilha de valor auditável.',
        outcome: 'Resultado: velocidade operacional em contas financeiras reguladas.',
        href: '/feitos/sada-servicenow',
        linkLabel: 'Explorar framework SADA',
      },
    ] as ArchitectureItem[],
    investor: {
      eyebrow: 'Conexão técnica direta',
      title: 'Engenharia de sistemas de IA onde precisão, risco e entrega importam.',
      body:
        'Portfólio pessoal independente — não representa empregadores ou clientes. Para conversas estratégicas sobre engenharia de IA aplicada, sistemas financeiros e arquitetura multi-agente, fale direto.',
      bullets: [
        'Applied AI Systems',
        'Deterministic Guardrails',
        'Financial Services Domain',
        'Python · TypeScript · Swift',
      ],
      emailLabel: 'Email direto',
      githubLabel: 'GitHub (@paulopierrondi)',
      linkedinLabel: 'LinkedIn',
      portfolioLabel: 'Portfólio completo',
      portfolioHref: '/portfolio',
    },
  },
  en: {
    nav: {
      aria: 'Executive engineering brief sections',
      thesis: 'Thesis',
      proof: 'Metrics',
      systems: 'Systems',
      work: 'Capabilities',
      motion: 'Architectures',
      contact: 'Connect',
      language: 'PT',
      languageHref: '/paulo',
      languageLabel: 'Switch to Portuguese (/paulo)',
      motionOn: 'Pause flow',
      motionOff: 'Enable flow',
      motionOnLabel: 'Pause architecture signal animations',
      motionOffLabel: 'Enable architecture signal animations',
    },
    hero: {
      eyebrow: 'Executive Engineering Brief · Applied AI & Agent Infrastructure',
      title: 'Deterministic systems around probabilistic AI.',
      lead:
        'Software and applied AI systems engineer operating inside regulated Financial Services. I build multi-agent runtimes, typed confidence routers, local/hybrid LLM engines, and financial workflow automation in Python, TypeScript, and Swift.',
      specs: [
        ['DOMAIN', 'Regulated Financial Services (Tier-1 FSI)'],
        ['CORE STACK', 'Python · TypeScript · Swift · PostgreSQL'],
        ['AI RUNTIME', 'Typed Routing · Evals · Local/Cloud · MCP'],
        ['EXECUTION', 'Global Scope (US · EMEA · Brazil)'],
      ] as const,
      aboutLabel: 'Operating thesis and trajectory:',
      aboutLinkText: 'about Paulo Pierrondi',
      aboutHref: '/en/about',
      ctaPrimary: 'Start a technical conversation',
      ctaSecondary: 'Inspect shipped systems',
      portrait: 'Executive portrait of Paulo Pierrondi',
      statusLabel: 'APPLIED AI · FSI ARCHITECTURE',
      statusStrong: 'Deterministic runtimes & shipped software',
    },
    proofTitle: 'Not a slide deck. Production engineering with evidence.',
    proofLead:
      'Every architectural claim runs as versioned, testable software: cryptographic context gates, evaluation harnesses, in-memory egress redaction, and shipped multi-platform applications.',
    metrics: [
      ['60+', 'specialized agents under SHA-256 context gates'],
      ['484', 'automated CI tests passing on local-AI runtime Deixa'],
      ['20', 'independent iOS & iPadOS apps on the US/BR App Store'],
      ['60–85%', 'LLM inference cost cut via prefix caching & tiers'],
    ] as const,
    systemsSection: {
      title: 'Inspectable systems in production.',
      lead:
        'Four engineering proofs spanning on-device AI runtimes, confidence-banded multi-agent orchestration, financial constraint modeling, and declarative data conformance.',
      items: [
        {
          id: 'deixa',
          tag: 'OPEN SOURCE · APPLE NOTARIZED',
          status: 'macOS 15+ · Apple Silicon',
          title: 'Deixa — Local-First Real-Time AI & Meeting Runtime',
          summary:
            'Native macOS engine combining ScreenCaptureKit and on-device Whisper Large v3 Turbo transcription with an opt-in dual Ollama (local) / DeepSeek inference pipeline.',
          mechanism:
            'Engineered with RAM-only zero-persistence demo mode, deterministic egress-guard secret redaction before any network boundary, prompt-cache telemetry, and 484 CI tests.',
          stack: ['Swift', 'ScreenCaptureKit', 'Whisper v3 Turbo', 'Ollama', 'Node.js'],
          actions: [
            { label: 'Inspect GitHub Repo', href: 'https://github.com/paulopierrondi/deixa', external: true },
            { label: 'Download Notarized DMG', href: '/downloads/deixa', download: true },
          ],
        },
        {
          id: 'agent-hub',
          tag: 'CONTROL PLANE · TYPED DECISION ENGINE',
          status: 'Production · 170+ repositories',
          title: 'Agent Hub + JEV — Multi-Agent OS & Probabilistic Router',
          summary:
            'Control plane coordinating 60+ specialized coding, research, and validation agents across isolated git worktrees, structured memory, and auditable handoffs.',
          mechanism:
            'Wraps probabilistic models in a typed decision engine (JEV) using confidence bands (>= 0.85 accept, >= 0.60 hold, deterministic fallback), blast-radius checks, and SHA-256 manifest ACKs.',
          stack: ['Python', 'TypeScript', 'MCP', 'SHA-256 Gates', 'Eval Harness'],
          actions: [{ label: 'View execution dossier', href: '/en/feitos' }],
        },
        {
          id: 'fsi-pricing-engine',
          tag: 'FINANCIAL SYSTEMS · ANONYMIZED CASE',
          status: 'Deterministic + agentic execution',
          title: 'Multi-Constraint FSI Pricing & Deal Modeling Engine',
          summary:
            'Software architecture replacing brittle multi-sheet spreadsheet waterfalls in complex multi-year enterprise contracts within regulated financial services.',
          mechanism:
            'Reconciles historical contract baselines, minimum threshold pricing (MTP) floors, portfolio dependencies, and approval constraints to output validated structures in minutes.',
          stack: ['Python', 'TypeScript', 'Constraint Rules', 'Workflow APIs', 'Audit'],
          actions: [{ label: 'Inspect enterprise proof', href: '/en/feitos' }],
        },
        {
          id: 'fsdm-validator',
          tag: 'DECLARATIVE ENGINE · MULTI-PLATFORM',
          status: 'Live web engine + 20 App Store apps',
          title: 'FSDM / CSDM Conformance Engine & Shipped Product Suite',
          summary:
            'Declarative Python/FastAPI rule engine evaluating 61K+ financial-services data graph records, emitting fixes at >= 0.95 confidence with 24-hour snapshot rollback.',
          mechanism:
            'Paired with full-stack AI products including CantuStudio (4-part AI choir harmonization + MusicXML export) and 20 independent iOS apps shipped on Apple’s US/BR storefronts.',
          stack: ['Python', 'FastAPI', 'Pydantic', 'Next.js', 'SwiftUI'],
          actions: [
            {
              label: 'Open Live FSDM Engine',
              href: 'https://csdm-validator-production.up.railway.app',
              external: true,
            },
            { label: 'Explore 80-entry Product Atlas', href: '/en/portfolio' },
          ],
        },
      ] as ShippedSystemItem[],
    },
    operating: {
      title: 'Engineering discipline for high-stakes environments.',
      body:
        'In financial workflows and critical operations, raw LLMs fail under tail variance. My craft is engineering the deterministic envelope that makes AI reliable, bounded, and fast.',
    },
    capabilities: [
      {
        icon: ShieldCheck,
        title: 'Deterministic guardrails & risk bounds',
        copy:
          'Confidence-banded decision routing, refusal gates, typed schemas, SHA-256 context attestation, and blast-radius controls around probabilistic models.',
      },
      {
        icon: BrainCircuit,
        title: 'LLM inference, RAG & cost engineering',
        copy:
          'Hybrid vector + FTS retrieval, stable-prefix prompt caching, local Ollama + frontier model routing, and regression evaluation harnesses.',
      },
      {
        icon: Network,
        title: 'Financial domain & constraint systems',
        copy:
          'Multi-variable pricing and contract modeling, FSDM/CSDM graph conformance, idempotent settlement flows, and auditable execution ledgers.',
      },
      {
        icon: Cpu,
        title: 'End-to-end shipping velocity',
        copy:
          'Full-stack execution from Python/FastAPI engines and Next.js/TypeScript web systems to Apple-notarized macOS runtimes and 20 shipped Swift iOS apps.',
      },
    ] as CapabilityItem[],
    architectureTitle: 'System architectures in live signal.',
    architectureLead:
      'Four runtime topologies showing how intent, domain data, risk policy, local/cloud inference, and verification converge into reliable software.',
    architectures: [
      {
        tag: 'Architecture 01',
        title: 'Typed probabilistic routing & risk gates',
        subtitle:
          'Intent passes through SHA-256 manifest verification, confidence bands, blast-radius evaluation, and policy holds before runner execution and ledger logging.',
        outcome: 'Outcome: multi-agent velocity with zero out-of-bounds mutation.',
        href: '/en/feitos',
        linkLabel: 'Explore governed execution proof',
      },
      {
        tag: 'Architecture 02',
        title: 'Hybrid inference, RAG & token cost compression',
        subtitle:
          'Hybrid retrieval, cache-aligned prefixes, tiered model routing, refusal gates, and per-workflow latency/cost telemetry.',
        outcome: 'Outcome: 60–85% inference cost reduction without accuracy degradation.',
        href: '/en/answers/what-is-agentops',
        linkLabel: 'Read AgentOps architecture brief',
      },
      {
        tag: 'Architecture 03',
        title: 'Local-first on-device AI & memory egress guard',
        subtitle:
          'Native audio capture, on-device Whisper v3 Turbo, deterministic in-RAM secret redaction, local Ollama inference, and 484 automated CI assertions.',
        outcome: 'Outcome: low-latency local inference with verifiable open-source privacy.',
        href: 'https://github.com/paulopierrondi/deixa',
        linkLabel: 'Inspect open-source repository',
        external: true,
      },
      {
        tag: 'Architecture 04',
        title: 'Regulated FSI system of action & data conformance',
        subtitle:
          'Financial data graphs, multi-constraint pricing/policy rules, specialized agents, 24-hour snapshot rollback, and measurable value attribution.',
        outcome: 'Outcome: auditable automation velocity inside Tier-1 financial services.',
        href: 'https://csdm-validator-production.up.railway.app',
        linkLabel: 'Open live FSDM conformance engine',
        external: true,
      },
    ] as ArchitectureItem[],
    investor: {
      eyebrow: 'Direct technical connection',
      title: 'Building AI systems where precision, risk bounds, and shipping velocity matter.',
      body:
        'Independent personal engineering portfolio — does not represent any employer or client. For conversations on applied AI systems engineering, quantitative/financial tooling, and multi-agent infrastructure, reach out directly.',
      bullets: [
        'Applied AI Systems',
        'Deterministic Guardrails',
        'Financial Services Domain',
        'Python · TypeScript · Swift',
      ],
      emailLabel: 'Direct Email',
      githubLabel: 'GitHub (@paulopierrondi)',
      linkedinLabel: 'LinkedIn',
      portfolioLabel: 'Full English Portfolio',
      portfolioHref: '/en/portfolio',
    },
  },
}
