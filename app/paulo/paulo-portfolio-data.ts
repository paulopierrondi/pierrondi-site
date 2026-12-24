import { BrainCircuit, Cpu, Network, ShieldCheck, type LucideIcon } from 'lucide-react'
import type { FsiValueSectionCopy } from '@/components/fsi/FsiValueArchitectureSection'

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
  blueprintLabel: string
  blueprintInvariants: string[]
  blueprintContract: string
  actions: Array<{ label: string; href: string; external?: boolean; download?: boolean }>
}

export interface ArchitectureItem {
  tag: string
  title: string
  subtitle: string
  outcome: string
  systemId?: string
  href?: string
  linkLabel: string
  external?: boolean
}

export interface CapabilityItem {
  icon: LucideIcon
  title: string
  copy: string
}

export interface AsymmetricEdgeItem {
  index: string
  title: string
  metric: string
  body: string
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
    fsi: ['CSDM / CMDB', 'Pisos / FX', 'AI Agents', 'Workflow', 'Evidência', 'Governança'],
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
  en: {
    topBar: {
      role: 'APPLIED AI & FINANCIAL SYSTEMS ENGINEER',
      edge: '4 Pillars',
      fsiValue: 'FSI Value',
      labs: 'Live Solvers',
      systems: 'Shipped Code',
      motion: 'Topologies',
      contact: 'Direct',
      copyBtn: 'Copy email',
      copiedBtn: 'Copied!',
      emailCta: 'Email paulo@pierrondi.dev',
      language: 'PT',
      languageHref: '/paulo',
      languageLabel: 'Switch to Portuguese (/paulo)',
      motionOnLabel: 'Pause live signal animations',
      motionOffLabel: 'Resume live signal animations',
    },
    hero: {
      eyebrow: 'EXECUTIVE ARCHITECTURE & SYSTEMS DOSSIER // STRATEGY · DELIVERY · TECH · COMMERCIAL',
      title: 'Deterministic systems around probabilistic AI.',
      subtitle: 'Built where institutional strategy, commercial stakes, tail risk, and shipping speed intersect.',
      lead:
        'Software engineer and enterprise executive operating inside Tier-1 Financial Services — uniting boardroom AI operating-model strategy and multi-year commercial value structuring with multi-agent control planes, deterministic financial solvers, Apple-notarized local-AI runtimes, and 20 App Store applications in Python, TypeScript, and Swift.',
      specs: [
        ['01 · STRATEGY & FSI', 'Operating Model → Velocity → Expansion · CSDM/FSDM/IRM'],
        ['02 · PRODUCTION DELIVERY', '80 Public Systems · 20 App Store Apps · 484 CI Checks'],
        ['03 · DETERMINISTIC TECH', 'Python · TypeScript · Swift · Agent Hub (60+) · JEV Router'],
        ['04 · COMMERCIAL & VALUE', 'US$ 10M+ Revenue · US$ 5M+ Pipeline · 4h → <90s Solver'],
      ] as const,
      ctaPrimary: 'paulo@pierrondi.dev',
      ctaSecondary: 'Run Live Financial & Risk Solvers',
      portrait: 'Cinematic executive portrait of Paulo Pierrondi',
      statusLabel: 'FOUR-PILLAR OPERATOR PROFILE',
      statusStrong: 'Executive strategy · commercial value · deterministic code · delivery',
      portraitHud: {
        topTag: 'TIER-1 FSI · APPLIED AI & SYSTEMS',
        focalTag: 'FSDM 61K // p ≥ 0.95',
        railLabel: 'OPERATING MODEL · VELOCITY · EXPANSION',
        metrics: [
          { label: 'FSI Graph', value: '61K+ nodes' },
          { label: 'Deal Solver', value: '4h → <90s' },
          { label: 'Runtime CI', value: '484 checks' },
        ],
        actionLabel: 'Inspect Tier-1 FSI Value Chain',
        actionHref: '#fsi-value',
      },
    },
    fsiValueSection: {
      chainPill: 'TIER-1 REGULATED FSI // OPERATING MODEL → ADOPTION VELOCITY → VALUE EXPANSION',
      title: 'How deterministic engineering creates compounding value in Tier-1 FSI.',
      lead:
        'Inside regulated financial institutions, raw generative pilots stall at audit, pricing complexity, or inference burn. Select each stage below to inspect how I turn operating-model discipline into production software and measurable economic impact:',
      portraitAlt: 'Paulo Pierrondi — Tier-1 FSI & AI Systems Architecture',
      ledgerEyebrow: 'PAULO PIERRONDI · FSI VALUE LEDGER',
      ledgerRole: 'Anonymized Tier-1 Financial Services Architecture & Code',
      solverCtaLabel: 'Stress-Test Live Financial & JEV Solvers',
      stages: [
        {
          id: 'graph-foundation',
          index: '01',
          phase: 'OPERATING MODEL',
          shortTitle: '61K+ FSDM / CSDM Graph Foundation',
          kpiBadge: 'p ≥ 0.95',
          headline: 'Eliminating structural data drift before granting agent autonomy.',
          bottleneckLabel: 'INSTITUTIONAL BOTTLENECK',
          bottleneckBody:
            'Autonomous agents deployed over fragmented financial data graphs hallucinate ownership, break Segregation of Duties (SoD), and fail regulatory audit.',
          deterministicLabel: 'DETERMINISTIC ARCHITECTURE SHIPPED',
          deterministicBody:
            'Declarative Python/FastAPI conformance engine validating 61,000+ regulated graph entities with >= 0.95 remediation confidence, zero orphan accounts, and 24-hour snapshot rollback.',
          contractLabel: 'RUNTIME INVARIANT // GRAPH_CONFORMANCE_GATE',
          contractCode: `FsdmDataGraph(entities=61_000+) -> RuleEvaluator(min_confidence=0.95, orphan_accounts=0) -> ReversibleSnapshot(ttl="24h")`,
          kpis: [
            ['Regulated entities evaluated', '61,000+'],
            ['Remediation confidence floor', '>= 0.95'],
            ['Orphan account tolerance', '0'],
          ],
          outcomeNote: 'Result: auditable single source of context enabling safe multi-agent execution.',
        },
        {
          id: 'risk-pricing-bounds',
          index: '02',
          phase: 'RISK & FINANCIAL BOUNDS',
          shortTitle: 'Deterministic Margin, FX & IRM Envelopes',
          kpiBadge: '4h → <90s',
          headline: 'Replacing fragile 4-hour spreadsheet waterfalls with exact constraint code.',
          bottleneckLabel: 'INSTITUTIONAL BOTTLENECK',
          bottleneckBody:
            'Multi-year institutional restructurings rely on multi-tab spreadsheets where margin yield floors, FX buffers, and approval tiers drift under time pressure.',
          deterministicLabel: 'DETERMINISTIC ARCHITECTURE SHIPPED',
          deterministicBody:
            'Programmatic multi-constraint waterfall solver paired with IRM policy contracts and JEV posterior confidence bands (0.85 execute / 0.60 hold / rule fallback).',
          contractLabel: 'RUNTIME INVARIANT // FINANCIAL_AND_RISK_ENVELOPE',
          contractCode: `LedgerBaseline + Constraints(MarginFloor, FX, SoD) -> WaterfallSolver(<5ms) -> JevRiskGate(band_a=0.85, band_b=0.60) -> ImmutableAuditPayload`,
          kpis: [
            ['Financial modeling cycle', '4h → <90s'],
            ['Blind unguarded automation', '0%'],
            ['Posterior execute threshold', 'p >= 0.85'],
          ],
          outcomeNote: 'Result: institutional deal & risk precision in seconds with deterministic floor protection.',
        },
        {
          id: 'agentic-velocity',
          index: '03',
          phase: 'ADOPTION VELOCITY',
          shortTitle: 'Build-vs-Runtime 90-Day FSO Lighthouses',
          kpiBadge: '40–55% faster',
          headline: 'Compressing 32–64 week bank delivery cycles into 90-day governed lighthouses.',
          bottleneckLabel: 'INSTITUTIONAL BOTTLENECK',
          bottleneckBody:
            'Bank-scale FSO programs consume 8,000–18,000 hours where 50–65% of engineering throughput is bottlenecked on manual mappings, test authoring, and compliance packs.',
          deterministicLabel: 'DETERMINISTIC ARCHITECTURE SHIPPED',
          deterministicBody:
            'Strict two-lane operating model: Build-time coding agents author deterministic FSDM mappings, IRM rules, and ATF tests (>= 85% coverage), while 10 Runtime specialist agents govern disputes and claims.',
          contractLabel: 'RUNTIME INVARIANT // DUAL_LANE_AGENT_VELOCITY',
          contractCode: `BuildLane(Coders -> FSDM + IRM + ATF_85pct) ==> PromotionGate ==> RuntimeLane(10_FSO_Agents -> Disputes · Claims · Evidence)`,
          kpis: [
            ['Regulated lighthouse window', '90 days'],
            ['Build-cycle compression', '40–55%'],
            ['Automated ATF test floor', '>= 85%'],
          ],
          outcomeNote: 'Result: repeatable production adoption velocity without sacrificing regulatory control.',
        },
        {
          id: 'value-expansion',
          index: '04',
          phase: 'VALUE EXPANSION',
          shortTitle: 'Unit Economics & Multi-Year Scale',
          kpiBadge: '-60–85% cost',
          headline: 'Turning governed production telemetry into sustainable economic expansion.',
          bottleneckLabel: 'INSTITUTIONAL BOTTLENECK',
          bottleneckBody:
            'Unoptimized enterprise LLM workloads suffer runaway token burn and lack attribution connecting agent actions to hard operational ROI.',
          deterministicLabel: 'DETERMINISTIC ARCHITECTURE SHIPPED',
          deterministicBody:
            'Byte-stable prefix prompt caching, local-first/frontier hybrid routing, and 100% traced action ledgers tying governed workflow throughput directly to multi-year platform expansion.',
          contractLabel: 'RUNTIME INVARIANT // UNIT_ECONOMICS_LEDGER',
          contractCode: `StablePrefixCache(hit_ratio="60-85%") + HybridTierRouter(Local | Frontier) -> ActionLedger(traceability="100%") -> CompoundingFsiValue`,
          kpis: [
            ['Recurring LLM token savings', '60–85%'],
            ['Auditable runtime actions', '100%'],
            ['Governed background agents', '60+'],
          ],
          outcomeNote: 'Result: predictable inference unit-economics that scale across mission-critical FSI lines.',
        },
      ],
    } as FsiValueSectionCopy,
    edgeSection: {
      title: 'The rare asymmetry uniting strategy, commercial value, deterministic code, and delivery.',
      lead:
        'Enterprise directors rarely write production routers or native macOS AI engines; systems engineers rarely structure multi-year Tier-1 FSI operating models and commercial economics. I bring all four pillars together:',
      items: [
        {
          index: '01 // EXECUTIVE & PLATFORM STRATEGY',
          title: 'Operating models built for regulated institutional scale',
          metric: 'Operating Model → Scale',
          body:
            '15+ years leading regulated architecture across ServiceNow (Tier-1 FSI), Oracle (EMEA), and Novartis (GxP). Creator of the 5-stage SADA operating model connecting CSDM/FSDM governance, IRM risk committees, and adoption velocity.',
        },
        {
          index: '02 // COMMERCIAL, DEAL & VALUE ARCHITECTURE',
          title: 'Multi-million commercial structuring & programmatic solvers',
          metric: 'US$ 10M+ rev · 4h -> <90s',
          body:
            'US$ 10M+ aggregate revenue generated and £2.2M cost avoided across recorded anonymized cases, US$ 5M+ enterprise pipeline influenced, and deterministic solvers encoding margin floors and FX corridors into sub-90s code.',
        },
        {
          index: '03 // TECH VISION & DECISION THEORY (JEV)',
          title: 'Expected-value envelopes around probabilistic models',
          metric: 'p >= 0.85 / 0.60 · 61K+ nodes',
          body:
            'Unbounded LLMs fail under tail variance. My JEV decision engine wraps every model call in posterior confidence bands, SHA-256 manifest verification, 61K-node FSDM conformance checks, and 60–85% prefix-cache cost compression.',
        },
        {
          index: '04 // RELENTLESS PRODUCTION DELIVERY',
          title: 'Zero slideware — end-to-end ownership from kernel to UI',
          metric: '80 systems · 20 iOS apps',
          body:
            'I design, code, test, notarize, and operate the entire stack: 80 cataloged public systems, 20 App Store applications (22 Apple records), 484 CI checks on the Deixa macOS runtime, 500+ workflows, and 90-day FSO lighthouses.',
        },
      ] as AsymmetricEdgeItem[],
    },
    labsSection: {
      title: 'Test the engineering live — right here.',
      lead:
        'No marketing detours. Adjust parameters below to stress-test two core mechanisms from my daily stack: a deterministic financial margin/FX constraint solver and the JEV probabilistic risk-gate router.',
    },
    metrics: [
      ['60+', 'specialized agents governed under SHA-256 context gates'],
      ['484', 'automated CI tests passing on Apple-notarized Deixa runtime'],
      ['61K+', 'financial-services graph entities evaluated at >=0.95 confidence'],
      ['60–85%', 'LLM token cost compression via stable-prefix cache tiers'],
    ] as const,
    systemsSection: {
      title: 'Shipped systems & inspectable blueprints.',
      lead:
        'Every card opens an in-page technical blueprint with runtime invariants and links directly to open-source repositories, signed binaries, or live engines.',
      items: [
        {
          id: 'deixa',
          tag: 'OPEN SOURCE · APPLE NOTARIZED',
          status: 'macOS 15+ · Apple Silicon · v0.5.0',
          title: 'Deixa — Local-First Real-Time AI & Meeting Runtime',
          summary:
            'Native macOS engine combining ScreenCaptureKit and on-device Whisper Large v3 Turbo transcription with an opt-in dual Ollama (local) / DeepSeek inference pipeline.',
          mechanism:
            'Engineered for high-confidentiality environments: RAM-only zero-persistence mode, deterministic egress-guard secret redaction before any socket call, and 484 automated CI tests.',
          stack: ['Swift', 'ScreenCaptureKit', 'Whisper v3 Turbo', 'Ollama', 'Node.js'],
          blueprintLabel: 'Inspect Technical Blueprint',
          blueprintInvariants: [
            'ZERO_DISK_LEAK: RAM-only volatile buffer mode leaves zero audio/transcript artifacts on disk.',
            'EGRESS_GUARD_DETERMINISTIC: Regex + token-entropy redactor strips secrets, keys, and identifiers in memory prior to any optional cloud inference.',
            'APPLE_NOTARIZED_CI: 484 automated unit/integration tests + signed & Apple-notarized DMG release pipeline.',
          ],
          blueprintContract: `AudioCapture(ScreenCaptureKit)
  -> OnDeviceASR(WhisperLargeV3Turbo, metal=true)
  -> EgressGuard(redact_secrets_in_ram=true)
  -> Router(local=Ollama_Qwen | opt_in=DeepSeek_PrefixCached)`,
          actions: [
            { label: 'Inspect GitHub Repo', href: 'https://github.com/paulopierrondi/deixa', external: true },
            { label: 'Download Notarized DMG', href: '/downloads/deixa', download: true },
          ],
        },
        {
          id: 'agent-hub',
          tag: 'CONTROL PLANE · TYPED DECISION ENGINE',
          status: 'Production · 60+ Agents · 170+ Repos',
          title: 'Agent Hub + JEV — Multi-Agent OS & Probabilistic Router',
          summary:
            'Control plane coordinating 60+ specialized coding, research, and verification agents across isolated git worktrees, structured memory, and auditable handoffs.',
          mechanism:
            'Wraps probabilistic models in a typed expected-value engine (JEV) enforcing confidence bands (>= 0.85 execute, >= 0.60 hold, deterministic fallback), blast-radius locks, and SHA-256 context ACKs.',
          stack: ['Python', 'TypeScript', 'MCP', 'SHA-256 Gates', 'Eval Harness'],
          blueprintLabel: 'Inspect Technical Blueprint',
          blueprintInvariants: [
            'HOST_VERIFIED_BOOTSTRAP: Fail-closed SHA-256 digest verification across project contracts before any workspace write.',
            'SINGLE_WRITER_CONCURRENCY: Per-repository mutex + isolated git worktree enforcement prevents race mutations.',
            'CACHE_PREFIX_DISCIPLINE: Byte-stable static system prefix + dynamic task suffix cuts recurring inference spend by 60–85%.',
          ],
          blueprintContract: `CoderBootstrap(sha256_manifest)
  -> JevDecisionEngine(band_a=0.85, band_b=0.60)
  -> IsolatedWorktree(single_writer_lock=true)
  -> ComplexityAndTestGate(hard_violations=0)`,
          actions: [
            { label: 'Inspect GitHub Profile', href: 'https://github.com/paulopierrondi', external: true },
          ],
        },
        {
          id: 'fsi-pricing-engine',
          tag: 'FINANCIAL ENGINEERING · ANONYMIZED ARCHITECTURE',
          status: 'Deterministic Solver + Agentic Synthesis',
          title: 'Multi-Constraint FSI Pricing & Deal Modeling Engine',
          summary:
            'Software architecture replacing multi-hour, multi-tab spreadsheet waterfalls in complex multi-year institutional contract restructurings.',
          mechanism:
            'Reconciles historical contract baselines, deterministic margin yield floors, FX/macro risk buffers, and portfolio coupling rules to generate validated structures in under 90 seconds.',
          stack: ['Python', 'TypeScript', 'Constraint Solver', 'Workflow APIs', 'Audit Ledger'],
          blueprintLabel: 'Inspect Technical Blueprint',
          blueprintInvariants: [
            'ZERO_SPREADSHEET_DRIFT: Eliminates manual Excel upload prerequisites via typed programmatic constraint solving.',
            'HARD_FLOOR_ENFORCEMENT: Yield floor thresholds and net-value preservation checked deterministically prior to structure sign-off.',
            'SUB_90S_TURNAROUND: Compresses 4+ hours of iterative financial modeling into an auditable sub-90-second run.',
          ],
          blueprintContract: `HistoricalLedger + ContractConstraints(MarginFloor, FX, Term)
  -> DeterministicWaterfallSolver(latency < 5ms)
  -> PolicyAndApprovalMatrix(tier_check)
  -> ValidatedStructurePayload(audit_trail=immutable)`,
          actions: [
            { label: 'Test in Live Solver Above', href: '#labs' },
          ],
        },
        {
          id: 'fsdm-validator',
          tag: 'DECLARATIVE GRAPH ENGINE · MULTI-PLATFORM',
          status: 'Live Python Engine + 20 App Store Apps',
          title: 'FSDM / CSDM Financial Graph Engine & 20 Shipped iOS Apps',
          summary:
            'Declarative Python/FastAPI conformance engine evaluating 61,000+ regulated financial-services graph records, emitting fixes at >= 0.95 confidence with 24-hour snapshot rollback.',
          mechanism:
            'Complemented by full-stack consumer & prosumer products including CantuStudio (4-part AI choir harmonization + MusicXML) and 20 native iOS/iPadOS apps on the US App Store.',
          stack: ['Python', 'FastAPI', 'Pydantic', 'Next.js', 'SwiftUI'],
          blueprintLabel: 'Inspect Technical Blueprint',
          blueprintInvariants: [
            'CONFIDENCE_THRESHOLD_095: Automated graph remediation proposals require >= 0.95 deterministic rule + schema score.',
            'SNAPSHOT_ROLLBACK_24H: Every batch graph mutation stores a reversible pre-image snapshot for instant recovery.',
            'SHIPPED_STOREFRONT_PROOF: 20 independent iOS/iPadOS apps reviewed and live on Apple US/BR App Store.',
          ],
          blueprintContract: `FinancialDataGraph(nodes=61000+)
  -> DeclarativeRuleEngine(FastAPI + Pydantic)
  -> RemediationPlanner(min_confidence=0.95, rollback_ttl="24h")`,
          actions: [
            {
              label: 'Open Live FSDM Engine',
              href: 'https://csdm-validator-production.up.railway.app',
              external: true,
            },
            { label: 'Explore 80-System Atlas', href: '/en/portfolio' },
          ],
        },
      ] as ShippedSystemItem[],
    },
    operating: {
      title: 'Engineering discipline for high-stakes environments.',
      body:
        'In financial markets and regulated operations, raw generative models fail at the tails. My craft is building the deterministic envelope that makes AI verifiable, bounded, and fast.',
    },
    capabilities: [
      {
        icon: ShieldCheck,
        title: 'Deterministic guardrails & risk bounds',
        copy:
          'Confidence-banded decision routing, refusal gates, typed schemas, SHA-256 context attestation, and blast-radius controls around probabilistic models.',
      },
      {
        icon: Network,
        title: 'Financial domain & constraint solvers',
        copy:
          'Multi-variable pricing and contract waterfalls, FSDM/CSDM graph conformance, idempotent reconciliation flows, and auditable execution ledgers.',
      },
      {
        icon: BrainCircuit,
        title: 'Hybrid LLM inference & cost engineering',
        copy:
          'Vector + FTS hybrid retrieval, byte-stable prefix prompt caching (60–85% cost cut), local Ollama + frontier routing, and regression eval harnesses.',
      },
      {
        icon: Cpu,
        title: 'Full-stack & native shipping velocity',
        copy:
          'End-to-end delivery from Python/FastAPI engines and TypeScript web systems to Apple-notarized macOS runtimes and 20 shipped Swift iOS apps.',
      },
    ] as CapabilityItem[],
    architectureTitle: 'Runtime topologies in live signal.',
    architectureLead:
      'Four production signal paths showing how intent, financial data, risk policy, local/cloud inference, and verification converge.',
    architectures: [
      {
        tag: 'Topology 01',
        title: 'Typed probabilistic routing & risk gates',
        subtitle:
          'Intent passes through SHA-256 manifest verification, posterior confidence bands, blast-radius checks, and policy holds before execution.',
        outcome: 'Outcome: multi-agent velocity with zero out-of-bounds mutation.',
        systemId: 'agent-hub',
        linkLabel: 'Inspect JEV router blueprint',
      },
      {
        tag: 'Topology 02',
        title: 'Multi-constraint financial solver & prefix cache',
        subtitle:
          'Deterministic floor/FX constraint solving paired with cache-aligned LLM synthesis and per-run latency/cost telemetry.',
        outcome: 'Outcome: 4h spreadsheet cycle compressed to <90s with 60–85% token savings.',
        systemId: 'fsi-pricing-engine',
        linkLabel: 'Inspect financial solver blueprint',
      },
      {
        tag: 'Topology 03',
        title: 'Local-first on-device AI & RAM egress guard',
        subtitle:
          'Native macOS audio capture, on-device Whisper v3 Turbo, deterministic in-RAM secret redaction, local Ollama inference, and 484 CI checks.',
        outcome: 'Outcome: low-latency local inference with verifiable open-source privacy.',
        href: 'https://github.com/paulopierrondi/deixa',
        linkLabel: 'Inspect Deixa open-source repo',
        external: true,
      },
      {
        tag: 'Topology 04',
        title: 'Financial data graph conformance & 24h rollback',
        subtitle:
          'Declarative Python/FastAPI validation across 61K+ entities with >= 0.95 remediation threshold and reversible snapshots.',
        outcome: 'Outcome: auditable data integrity inside Tier-1 financial architectures.',
        href: 'https://csdm-validator-production.up.railway.app',
        linkLabel: 'Open live FSDM engine',
        external: true,
      },
    ] as ArchitectureItem[],
    investor: {
      eyebrow: 'DIRECT ENGINEERING CHANNEL',
      title: 'Ready for high-signal conversations on applied AI, financial tooling, and decision systems.',
      body:
        'Independent personal engineering dossier — does not represent any employer or client. Reach out directly at paulo@pierrondi.dev for technical discussions and live code walkthroughs.',
      bullets: [
        'paulo@pierrondi.dev',
        'Applied AI & Decision Systems',
        'Financial Constraint Engineering',
        'Python · TypeScript · Swift',
      ],
      emailLabel: 'Email paulo@pierrondi.dev',
      githubLabel: 'GitHub (@paulopierrondi)',
      linkedinLabel: 'LinkedIn',
      portfolioLabel: '80-System Engineering Atlas',
      portfolioHref: '/en/portfolio',
      legalNote: 'Independent personal engineering portfolio. Views and software shown here are strictly personal, built without confidential employer or client data.',
      privacyLabel: 'Privacy',
      privacyHref: '/privacy',
      termsLabel: 'Legal Notice',
      termsHref: '/terms',
    },
  },
  pt: {
    topBar: {
      role: 'ESTRATÉGIA, ENGENHARIA DE IA & ARQUITETURA FSI',
      edge: '4 Pilares',
      fsiValue: 'Valor FSI',
      labs: 'Simuladores',
      systems: 'Sistemas',
      motion: 'Topologias',
      contact: 'Contato',
      copyBtn: 'Copiar e-mail',
      copiedBtn: 'Copiado!',
      emailCta: 'paulo@pierrondi.dev',
      language: 'EN',
      languageHref: '/en/paulo',
      languageLabel: 'Abrir versão em inglês (/en/paulo)',
      motionOnLabel: 'Pausar animações de sinal',
      motionOffLabel: 'Ativar animações de sinal',
    },
    hero: {
      eyebrow: 'DOSSIÊ EXECUTIVO & ARQUITETURA // ESTRATÉGIA · ENTREGA · TECH · COMERCIAL',
      title: 'Sistemas determinísticos ao redor de IA probabilística.',
      subtitle: 'Construídos onde estratégia institucional, valor comercial, controle de risco e velocidade de código convergem.',
      lead:
        'Engenheiro de software e executivo atuando em Serviços Financeiros Tier-1 — unindo estratégia de modelo operacional de IA e estruturação comercial multi-ano a planos de controle multi-agente, solvers financeiros determinísticos, runtimes locais notarizados pela Apple e 20 apps na App Store em Python, TypeScript e Swift.',
      specs: [
        ['01 · ESTRATÉGIA & FSI', 'Operating Model → Velocidade → Expansão · CSDM/FSDM/IRM'],
        ['02 · ENTREGA EM PRODUÇÃO', '80 Sistemas Públicos · 20 Apps App Store · 484 Testes CI'],
        ['03 · VISÃO TECH & JEV', 'Python · TypeScript · Swift · Agent Hub (60+) · Router JEV'],
        ['04 · VISÃO COMERCIAL', 'US$ 10M+ Receita · US$ 5M+ Pipeline · Solver 4h → <90s'],
      ] as const,
      ctaPrimary: 'paulo@pierrondi.dev',
      ctaSecondary: 'Testar Solvers Interativos',
      portrait: 'Retrato executivo cinematográfico de Paulo Pierrondi',
      statusLabel: 'PERFIL EXECUTIVO & BUILDER (4 PILARES)',
      statusStrong: 'Estratégia executiva · visão comercial · código determinístico · entrega',
      portraitHud: {
        topTag: 'TIER-1 FSI · APPLIED AI & SYSTEMS',
        focalTag: 'FSDM 61K // p ≥ 0.95',
        railLabel: 'OPERATING MODEL · VELOCITY · EXPANSION',
        metrics: [
          { label: 'Grafo FSI', value: '61K+ nós' },
          { label: 'Deal Solver', value: '4h → <90s' },
          { label: 'Testes CI', value: '484 checks' },
        ],
        actionLabel: 'Inspecionar Cadeia de Valor FSI',
        actionHref: '#fsi-value',
      },
    },
    fsiValueSection: {
      chainPill: 'TIER-1 REGULATED FSI // OPERATING MODEL → VELOCIDADE DE ADOÇÃO → EXPANSÃO DE VALOR',
      title: 'Como engenharia determinística gera valor composto em instituições financeiras Tier-1.',
      lead:
        'Em bancos e operações reguladas, pilotos de IA generativa travam em auditoria, complexidade contratual ou explosão de custo. Selecione cada estágio para inspecionar como conecto operating model, código determinístico e expansão econômica auditável:',
      portraitAlt: 'Paulo Pierrondi — Arquitetura de Valor Tier-1 FSI & Sistemas de IA',
      ledgerEyebrow: 'PAULO PIERRONDI · LEDGER DE VALOR FSI',
      ledgerRole: 'Arquitetura & Código em Serviços Financeiros Tier-1 (Anonimizado)',
      solverCtaLabel: 'Testar Solvers Financeiro & JEV Abaixo',
      stages: [
        {
          id: 'graph-foundation',
          index: '01',
          phase: 'OPERATING MODEL',
          shortTitle: 'Fundação de Grafo FSDM / CSDM 61K+',
          kpiBadge: 'p ≥ 0.95',
          headline: 'Eliminando deriva estrutural de dados antes de conceder autonomia a agentes.',
          bottleneckLabel: 'GARGALO INSTITUCIONAL',
          bottleneckBody:
            'Agentes operando sobre grafos CMDB/FSDM fragmentados alucinam dependências, violam Segregação de Funções (SoD) e reprovam em comitês de risco e auditoria.',
          deterministicLabel: 'ARQUITETURA DETERMINÍSTICA ENTREGUE',
          deterministicBody:
            'Engine declarativa em Python/FastAPI avaliando 61.000+ entidades financeiras com confiança >= 0.95, zero contas órfãs e snapshot reversível de 24 horas.',
          contractLabel: 'INVARIANTE DE RUNTIME // GRAPH_CONFORMANCE_GATE',
          contractCode: `FsdmDataGraph(entities=61_000+) -> RuleEvaluator(min_confidence=0.95, orphan_accounts=0) -> ReversibleSnapshot(ttl="24h")`,
          kpis: [
            ['Entidades reguladas avaliadas', '61.000+'],
            ['Limiar mínimo de remediação', '>= 0.95'],
            ['Tolerância a contas órfãs', '0'],
          ],
          outcomeNote: 'Resultado: base única e auditável de contexto que destrava execução multi-agente segura.',
        },
        {
          id: 'risk-pricing-bounds',
          index: '02',
          phase: 'RISK & FINANCIAL BOUNDS',
          shortTitle: 'Envelopes Determinísticos de Margem, FX & IRM',
          kpiBadge: '4h → <90s',
          headline: 'Substituindo cascatas manuais de 4 horas em planilhas por código exato.',
          bottleneckLabel: 'GARGALO INSTITUCIONAL',
          bottleneckBody:
            'Estruturações institucionais multi-ano dependem de planilhas frágeis onde pisos de margem, corredores cambiais e matrizes de alçada sofrem deriva sob pressão.',
          deterministicLabel: 'ARQUITETURA DETERMINÍSTICA ENTREGUE',
          deterministicBody:
            'Solver programático multi-restrição acoplado a contratos IRM e bandas posteriores JEV (0.85 executa / 0.60 retém / fallback determinístico).',
          contractLabel: 'INVARIANTE DE RUNTIME // FINANCIAL_AND_RISK_ENVELOPE',
          contractCode: `LedgerBaseline + Constraints(MarginFloor, FX, SoD) -> WaterfallSolver(<5ms) -> JevRiskGate(band_a=0.85, band_b=0.60) -> ImmutableAuditPayload`,
          kpis: [
            ['Ciclo de modelagem financeira', '4h → <90s'],
            ['Automação cega fora de política', '0%'],
            ['Banda de execução autônoma', 'p >= 0.85'],
          ],
          outcomeNote: 'Resultado: precisão contratual e proteção de piso em segundos com trilha imutável.',
        },
        {
          id: 'agentic-velocity',
          index: '03',
          phase: 'ADOPTION VELOCITY',
          shortTitle: 'Velocidade Build-vs-Runtime em 90 Dias',
          kpiBadge: '40–55% menor',
          headline: 'Comprimindo ciclos bancários de 32–64 semanas em lighthouses governados de 90 dias.',
          bottleneckLabel: 'GARGALO INSTITUCIONAL',
          bottleneckBody:
            'Programas FSO tradicionais consomem 8.000–18.000 horas, com 50–65% do esforço travado em mapeamentos manuais, criação de testes e pacotes regulatórios.',
          deterministicLabel: 'ARQUITETURA DETERMINÍSTICA ENTREGUE',
          deterministicBody:
            'Separação estrita em duas vias: agentes Build-time geram mapeamentos FSDM, regras IRM e suítes ATF (>= 85%), enquanto 10 agentes Runtime operam disputas, claims e risco.',
          contractLabel: 'INVARIANTE DE RUNTIME // DUAL_LANE_AGENT_VELOCITY',
          contractCode: `BuildLane(Coders -> FSDM + IRM + ATF_85pct) ==> PromotionGate ==> RuntimeLane(10_FSO_Agents -> Disputes · Claims · Evidence)`,
          kpis: [
            ['Janela de lighthouse regulado', '90 dias'],
            ['Compressão do ciclo de build', '40–55%'],
            ['Cobertura automatizada ATF', '>= 85%'],
          ],
          outcomeNote: 'Resultado: velocidade real de adoção em produção sem abrir mão de conformidade.',
        },
        {
          id: 'value-expansion',
          index: '04',
          phase: 'VALUE EXPANSION',
          shortTitle: 'Economia de Tokens & Escala Multi-Ano',
          kpiBadge: '-60–85% custo',
          headline: 'Convertendo telemetria governada de produção em expansão econômica sustentável.',
          bottleneckLabel: 'GARGALO INSTITUCIONAL',
          bottleneckBody:
            'Cargas enterprise de LLM sem arquitetura de custo sofrem explosão de gasto de tokens e não conseguem provar ROI auditável para expansão.',
          deterministicLabel: 'ARQUITETURA DETERMINÍSTICA ENTREGUE',
          deterministicBody:
            'Prefix prompt caching byte-estável, roteamento híbrido local/frontier e ledger com 100% de rastreabilidade conectando throughput operacional à expansão multi-ano.',
          contractLabel: 'INVARIANTE DE RUNTIME // UNIT_ECONOMICS_LEDGER',
          contractCode: `StablePrefixCache(hit_ratio="60-85%") + HybridTierRouter(Local | Frontier) -> ActionLedger(traceability="100%") -> CompoundingFsiValue`,
          kpis: [
            ['Compressão recorrente de tokens', '60–85%'],
            ['Ações de runtime auditáveis', '100%'],
            ['Agentes especializados governados', '60+'],
          ],
          outcomeNote: 'Resultado: unit-economics previsível que sustenta escala institucional contínua.',
        },
      ],
    } as FsiValueSectionCopy,
    edgeSection: {
      title: 'A assimetria rara que une estratégia executiva, valor comercial, código determinístico e entrega.',
      lead:
        'Líderes enterprise raramente escrevem motores probabilísticos ou runtimes macOS nativos; engenheiros de sistemas raramente estruturam operating models bancários e negócios multi-ano. Integro os 4 pilares na mesma execução:',
      items: [
        {
          index: '01 // ESTRATÉGIA & OPERATING MODEL',
          title: 'Modelos operacionais desenhados para escala regulada Tier-1',
          metric: 'Operating Model → Escala',
          body:
            '15+ anos liderando arquitetura em ambientes regulados (ServiceNow FSI, Oracle EMEA e Novartis GxP). Criador do framework SADA (5 estágios) conectando governança CSDM/FSDM, risco IRM e velocidade de adoção.',
        },
        {
          index: '02 // VISÃO COMERCIAL, GTM & ARQUITETURA DE VALOR',
          title: 'Estruturação econômica multi-ano & solvers programáticos',
          metric: 'US$ 10M+ rec · 4h -> <90s',
          body:
            'US$ 10M+ em receita gerada e £2,2M em custos evitados em histórico registrado/anonimizado, US$ 5M+ em pipeline enterprise influenciado e solvers determinísticos de margem/câmbio em menos de 90 segundos.',
        },
        {
          index: '03 // VISÃO TECH & DECISÃO DETERMINÍSTICA (JEV)',
          title: 'Envelopes de valor esperado ao redor de modelos probabilísticos',
          metric: 'p >= 0.85 / 0.60 · 61K+ nós',
          body:
            'LLMs puros falham nas caudas de variância. Meu motor JEV aplica bandas de confiança posterior, atestação SHA-256, validação de 61K+ nós FSDM e compressão de 60–85% em custo de tokens via prefix cache.',
        },
        {
          index: '04 // ENTREGA EXTREMA EM PRODUÇÃO',
          title: 'Zero slideware — propriedade técnica do backend ao binário',
          metric: '80 sistemas · 20 apps iOS',
          body:
            'Projeto, codifico, testo, notarizo e opero toda a stack: 80 sistemas públicos catalogados, 20 apps na App Store (22 registros Apple), 484 testes CI no runtime macOS Deixa, 500+ workflows e lighthouses de 90 dias.',
        },
      ] as AsymmetricEdgeItem[],
    },
    labsSection: {
      title: 'Teste os mecanismos ao vivo na página.',
      lead:
        'Altere os parâmetros abaixo para estressar dois motores reais da minha arquitetura: o solver determinístico multi-restrição de margem/câmbio e o roteador probabilístico JEV.',
    },
    metrics: [
      ['60+', 'agentes especialistas sob gates criptográficos SHA-256'],
      ['484', 'testes automatizados verdes no runtime macOS Deixa'],
      ['61K+', 'entidades em grafo financeiro avaliadas com confiança >=0.95'],
      ['60–85%', 'compressão de custo LLM via prefix cache estável e tiers'],
    ] as const,
    systemsSection: {
      title: 'Sistemas em produção & blueprints técnicos.',
      lead:
        'Cada sistema abre sua especificação técnica completa na própria página e aponta direto para repositórios abertos, binários notarizados ou motores rodando.',
      items: [
        {
          id: 'deixa',
          tag: 'OPEN SOURCE · APPLE NOTARIZED',
          status: 'macOS 15+ · Apple Silicon · v0.5.0',
          title: 'Deixa — Runtime Local-First de IA em Tempo Real',
          summary:
            'Engine nativa macOS combinando ScreenCaptureKit e transcrição local Whisper Large v3 Turbo com pipeline dual Ollama (local) / DeepSeek sob opt-in.',
          mechanism:
            'Construída para ambientes críticos: modo volátil somente em RAM, egress-guard determinístico para redação de segredos antes da rede e 484 testes no CI.',
          stack: ['Swift', 'ScreenCaptureKit', 'Whisper v3 Turbo', 'Ollama', 'Node.js'],
          blueprintLabel: 'Abrir Blueprint Técnico',
          blueprintInvariants: [
            'ZERO_DISK_LEAK: Modo volátil em RAM não grava artefatos sensíveis em disco.',
            'EGRESS_GUARD_DETERMINISTIC: Redação determinística em memória antes de qualquer chamada externa.',
            'APPLE_NOTARIZED_CI: 484 testes automatizados + DMG assinado e notarizado pela Apple.',
          ],
          blueprintContract: `AudioCapture(ScreenCaptureKit)
  -> OnDeviceASR(WhisperLargeV3Turbo, metal=true)
  -> EgressGuard(redact_secrets_in_ram=true)
  -> Router(local=Ollama_Qwen | opt_in=DeepSeek_PrefixCached)`,
          actions: [
            { label: 'Repositório GitHub', href: 'https://github.com/paulopierrondi/deixa', external: true },
            { label: 'Baixar DMG Notarizado', href: '/downloads/deixa', download: true },
          ],
        },
        {
          id: 'agent-hub',
          tag: 'CONTROL PLANE · MOTOR TIPADO JEV',
          status: 'Em produção · 60+ Agentes · 170+ Repos',
          title: 'Agent Hub + JEV — Sistema Operacional Multi-Agente',
          summary:
            'Plano de controle coordenando 60+ agentes de código, pesquisa e validação com worktrees isoladas, memória estruturada e handoffs auditáveis.',
          mechanism:
            'Envolve modelos probabilísticos no motor JEV (>= 0.85 executa, >= 0.60 retém, abaixo cai em regra determinística) com manifesto SHA-256 host-verified.',
          stack: ['Python', 'TypeScript', 'MCP', 'SHA-256 Gates', 'Eval Harness'],
          blueprintLabel: 'Abrir Blueprint Técnico',
          blueprintInvariants: [
            'HOST_VERIFIED_BOOTSTRAP: Verificação fail-closed por digest SHA-256 antes de escrita em repositório.',
            'SINGLE_WRITER_CONCURRENCY: Trava de writer único + worktree isolada contra colisão.',
            'CACHE_PREFIX_DISCIPLINE: Prefixo estático estável reduz custo recorrente de tokens em 60–85%.',
          ],
          blueprintContract: `CoderBootstrap(sha256_manifest)
  -> JevDecisionEngine(band_a=0.85, band_b=0.60)
  -> IsolatedWorktree(single_writer_lock=true)
  -> ComplexityAndTestGate(hard_violations=0)`,
          actions: [
            { label: 'Perfil GitHub (@paulopierrondi)', href: 'https://github.com/paulopierrondi', external: true },
          ],
        },
        {
          id: 'fsi-pricing-engine',
          tag: 'ENGENHARIA FINANCEIRA · ARQUITETURA ANONIMIZADA',
          status: 'Solver Determinístico + Síntese Agêntica',
          title: 'Motor Multi-Restrição de Precificação & Modelagem FSI',
          summary:
            'Arquitetura de software que substitui cascatas manuais em planilhas complexas na estruturação de contratos institucionais multi-ano.',
          mechanism:
            'Reconcilia baseline histórico, pisos determinísticos de margem, buffers cambiais e dependências de portfólio para emitir estruturas validadas em menos de 90 segundos.',
          stack: ['Python', 'TypeScript', 'Constraint Solver', 'Workflow APIs', 'Audit Ledger'],
          blueprintLabel: 'Abrir Blueprint Técnico',
          blueprintInvariants: [
            'ZERO_SPREADSHEET_DRIFT: Elimina upload manual de planilhas via reconciliação programática tipada.',
            'HARD_FLOOR_ENFORCEMENT: Piso determinístico de margem e preservação de valor validados antes de aprovação.',
            'SUB_90S_TURNAROUND: Comprime 4+ horas de modelagem manual para execução auditável em segundos.',
          ],
          blueprintContract: `HistoricalLedger + ContractConstraints(MarginFloor, FX, Term)
  -> DeterministicWaterfallSolver(latency < 5ms)
  -> PolicyAndApprovalMatrix(tier_check)
  -> ValidatedStructurePayload(audit_trail=immutable)`,
          actions: [
            { label: 'Testar no Solver Acima', href: '#labs' },
          ],
        },
        {
          id: 'fsdm-validator',
          tag: 'GRAFO DECLARATIVO · MULTIPLATAFORMA',
          status: 'Engine Python Live + 20 Apps App Store',
          title: 'Motor FSDM / CSDM 61K & 20 Aplicativos na App Store',
          summary:
            'Engine declarativa em Python/FastAPI avaliando 61.000+ registros de grafo financeiro, sugerindo correções com confiança >= 0.95 e rollback de 24h.',
          mechanism:
            'Acompanhada de produtos autorais como CantuStudio (harmonização coral por IA + MusicXML) e 20 aplicativos nativos iOS/iPadOS na App Store.',
          stack: ['Python', 'FastAPI', 'Pydantic', 'Next.js', 'SwiftUI'],
          blueprintLabel: 'Abrir Blueprint Técnico',
          blueprintInvariants: [
            'CONFIDENCE_THRESHOLD_095: Propostas de correção exigem score determinístico >= 0.95.',
            'SNAPSHOT_ROLLBACK_24H: Snapshot pré-mutação com janela reversível de 24 horas.',
            'SHIPPED_STOREFRONT_PROOF: 20 apps nativos aprovados e publicados na App Store (US/BR).',
          ],
          blueprintContract: `FinancialDataGraph(nodes=61000+)
  -> DeclarativeRuleEngine(FastAPI + Pydantic)
  -> RemediationPlanner(min_confidence=0.95, rollback_ttl="24h")`,
          actions: [
            {
              label: 'Abrir FSDM Engine Live',
              href: 'https://csdm-validator-production.up.railway.app',
              external: true,
            },
            { label: 'Atlas de 80 Sistemas', href: '/portfolio' },
          ],
        },
      ] as ShippedSystemItem[],
    },
    operating: {
      title: 'Disciplina de engenharia para ambientes de alto risco.',
      body:
        'Em operações financeiras e sistemas críticos, modelos generativos puros falham nas caudas. Minha especialidade é construir o envelope determinístico que torna a IA verificável, contida e rápida.',
    },
    capabilities: [
      {
        icon: ShieldCheck,
        title: 'Guardrails determinísticos & limites de risco',
        copy:
          'Bandas de confiança, refusal gates, schemas tipados, atestação SHA-256 de contexto e travas de raio de impacto ao redor de LLMs.',
      },
      {
        icon: Network,
        title: 'Solvers financeiros & grafos de domínio',
        copy:
          'Modelagem contratual multi-variável, conformidade declarativa FSDM/CSDM, reconciliação idempotente e ledgers auditáveis.',
      },
      {
        icon: BrainCircuit,
        title: 'Inferência híbrida & engenharia de custo',
        copy:
          'RAG híbrido (vetor + FTS), prefix prompt caching (60–85% de economia), roteamento Ollama local + frontier e eval harnesses.',
      },
      {
        icon: Cpu,
        title: 'Velocidade full-stack e nativa ponta a ponta',
        copy:
          'De motores Python/FastAPI e sistemas Next.js/TypeScript até binários macOS notarizados pela Apple e 20 apps iOS em Swift.',
      },
    ] as CapabilityItem[],
    architectureTitle: 'Topologias de runtime em sinal vivo.',
    architectureLead:
      'Quatro fluxos em produção mostrando como intenção, dados financeiros, política de risco e inferência local/cloud convergem.',
    architectures: [
      {
        tag: 'Topologia 01',
        title: 'Roteamento probabilístico tipado & gates de risco',
        subtitle:
          'Intento passa por manifesto SHA-256, bandas de confiança posterior, raio de impacto e gate de política antes da execução.',
        outcome: 'Resultado: velocidade multi-agente com zero mutação fora de escopo.',
        systemId: 'agent-hub',
        linkLabel: 'Inspecionar blueprint do JEV',
      },
      {
        tag: 'Topologia 02',
        title: 'Solver financeiro multi-restrição & prefix cache',
        subtitle:
          'Reconciliação determinística de pisos de margem/câmbio combinada a síntese LLM com prefixo estável e telemetria de custo.',
        outcome: 'Resultado: ciclo de 4h em planilha comprimido para <90s com 60–85% menos tokens.',
        systemId: 'fsi-pricing-engine',
        linkLabel: 'Inspecionar blueprint do solver',
      },
      {
        tag: 'Topologia 03',
        title: 'IA local-first no dispositivo & Egress Guard em RAM',
        subtitle:
          'Captura nativa macOS, Whisper v3 Turbo on-device, redação determinística em memória, Ollama local e 484 testes CI.',
        outcome: 'Resultado: baixa latência local com privacidade auditável em código aberto.',
        href: 'https://github.com/paulopierrondi/deixa',
        linkLabel: 'Abrir repositório do Deixa',
        external: true,
      },
      {
        tag: 'Topologia 04',
        title: 'Conformidade de grafo financeiro & rollback 24h',
        subtitle:
          'Validação Python/FastAPI sobre 61K+ entidades com limiar >= 0.95 e snapshots reversíveis.',
        outcome: 'Resultado: integridade auditável em arquiteturas financeiras Tier-1.',
        href: 'https://csdm-validator-production.up.railway.app',
        linkLabel: 'Abrir FSDM Engine ao vivo',
        external: true,
      },
    ] as ArchitectureItem[],
    investor: {
      eyebrow: 'CANAL DIRETO DE ENGENHARIA',
      title: 'Conversas diretas sobre engenharia de sistemas de IA, modelagem financeira e infraestrutura agêntica.',
      body:
        'Dossiê pessoal independente de engenharia — não representa empregadores ou clientes. Contato técnico direto via paulo@pierrondi.dev.',
      bullets: [
        'paulo@pierrondi.dev',
        'Applied AI & Decision Systems',
        'Financial Constraint Engineering',
        'Python · TypeScript · Swift',
      ],
      emailLabel: 'Enviar e-mail (paulo@pierrondi.dev)',
      githubLabel: 'GitHub (@paulopierrondi)',
      linkedinLabel: 'LinkedIn',
      portfolioLabel: 'Atlas de 80 Sistemas',
      portfolioHref: '/portfolio',
      legalNote: 'Portfólio pessoal independente de engenharia. Opiniões e softwares apresentados são autorais e construídos sem dados confidenciais de empregadores ou clientes.',
      privacyLabel: 'Privacidade',
      privacyHref: '/privacidade',
      termsLabel: 'Aviso Legal',
      termsHref: '/termos',
    },
  },
}
