'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Home,
  Activity,
  CircleDot,
  GitBranch,
  ShieldCheck,
  Workflow,
  FileCode2,
  Cpu,
  Layers,
  Radar,
  CheckCircle2,
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  ChevronRight,
  Briefcase,
  PieChart,
  TrendingUp,
  FileText,
  LayoutGrid,
  MoreHorizontal,
  Calendar,
  Terminal,
} from 'lucide-react'
import { useHydratedReducedMotion } from '@/lib/use-hydrated-reduced-motion'
import type { Lang } from '../types'
import styles from './OperatingDashboardShowcase.module.css'

type TrackKey = 'overview' | 'agentops' | 'governance' | 'delivery'

interface CardItem {
  eyebrow: string
  status: string
  tone: 'green' | 'blue' | 'orange'
  title: string
  value: string
  leftMeta: string
  rightMeta: string
}

interface BoardColumn {
  title: string
  count: number
  cards: CardItem[]
}

const DOT_PATTERN = [
  1, 2, 3, 2, 1, 2,
  2, 1, 3, 2, 4, 3,
  6, 5, 4, 6, 5, 3,
  2, 3, 2, 1, 2, 1,
]

const SHOWCASE_COPY: Record<
  Lang,
  {
    eyebrowPrefix: string
    eyebrowRest: string
    heading: string
    lead: string
    livePill: string
    breadcrumbRoot: string
    dashTitle: string
    dashSub: string
    heroKicker: string
    heroDelta: string
    heroMetric: string
    heroMeta: string
    dotDefaultLeft: string
    dotDefaultRight: string
    subnavTitle: string
    tabSummary: string
    tabBoard: string
    navDashboard: string
    navTelemetry: string
    groupOps: string
    navAllRuns: string
    treeItems: Array<{ label: string; count: number; track: TrackKey }>
    navRunbooks: string
    groupTracks: string
    trackTiles: Array<{ label: string; key: TrackKey; color: 'charcoal' | 'blue' | 'orange' | 'emerald'; dot?: boolean }>
    summaryColumns: BoardColumn[]
    boardColumns: BoardColumn[]
  }
> = {
  pt: {
    eyebrowPrefix: '01.5',
    eyebrowRest: 'CONTROL PLANE · INTERFACE DE OPERAÇÃO',
    heading: 'Como o operating model ganha superfície executiva.',
    lead: 'Menos ruído visual, mais legibilidade operacional: telemetria determinística, gates humanos e trilha de evidência em uma interface limpa.',
    livePill: 'Runtime auditável',
    breadcrumbRoot: 'Operating Model',
    dashTitle: 'Visão operacional',
    dashSub: 'Roteamento multi-agente, gates de governança, velocidade de adoção e entregas',
    heroKicker: 'Telemetria de operação',
    heroDelta: '↑ 100% rastreável',
    heroMetric: '4 camadas',
    heroMeta: 'Contexto · Governança · AgentOps · Evidência',
    dotDefaultLeft: '24 janelas de execução · toque ou passe o cursor',
    dotDefaultRight: 'Zero caixa-preta',
    subnavTitle: 'Painel Ativo',
    tabSummary: 'Resumo',
    tabBoard: 'Board de Execução',
    navDashboard: 'Dashboard',
    navTelemetry: 'Telemetria',
    groupOps: 'Operação',
    navAllRuns: 'Todos os fluxos',
    treeItems: [
      { label: 'AgentOps', count: 12, track: 'agentops' },
      { label: 'Workflows', count: 8, track: 'delivery' },
      { label: 'Human Gates', count: 5, track: 'governance' },
    ],
    navRunbooks: 'Runbooks',
    groupTracks: 'Frentes',
    trackTiles: [
      { label: 'Control Tower', key: 'overview', color: 'charcoal', dot: true },
      { label: 'ServiceNow FSI', key: 'governance', color: 'blue' },
      { label: 'Roteamento LLM', key: 'agentops', color: 'orange' },
      { label: 'Produtos & Apps', key: 'delivery', color: 'emerald' },
    ],
    summaryColumns: [
      {
        title: 'Governança & Gates',
        count: 2,
        cards: [
          {
            eyebrow: 'HUMAN GATE',
            status: 'Ativo',
            tone: 'green',
            title: 'Aprovação explícita em produção',
            value: 'Fail-closed',
            leftMeta: 'Preflight obrigatório',
            rightMeta: 'Auditado',
          },
          {
            eyebrow: 'SECRETS',
            status: 'Protegido',
            tone: 'blue',
            title: 'Redação automática de logs e env',
            value: 'Zero vazamento',
            leftMeta: 'Cofre central',
            rightMeta: 'Verificado',
          },
        ],
      },
      {
        title: 'AgentOps & Roteamento',
        count: 2,
        cards: [
          {
            eyebrow: 'INFERÊNCIA',
            status: 'Otimizado',
            tone: 'orange',
            title: 'Roteamento por complexidade e custo',
            value: 'Multi-modelo',
            leftMeta: 'Local + Cloud',
            rightMeta: 'Determinístico',
          },
          {
            eyebrow: 'EVIDÊNCIA',
            status: 'Validado',
            tone: 'green',
            title: 'Testes, build e QA visual no navegador',
            value: 'Prova real',
            leftMeta: 'CI + Screenshots',
            rightMeta: 'Sem achismo',
          },
        ],
      },
      {
        title: 'Adoção & Entrega',
        count: 2,
        cards: [
          {
            eyebrow: 'ENTERPRISE FSI',
            status: 'Escalável',
            tone: 'green',
            title: 'Operating model → adoção → expansão',
            value: 'Cadência',
            leftMeta: 'CMDB / CSDM',
            rightMeta: 'Now Assist',
          },
          {
            eyebrow: 'SOFTWARE PÚBLICO',
            status: 'Publicado',
            tone: 'blue',
            title: 'Web, macOS e iOS em produção',
            value: 'Full-stack',
            leftMeta: 'TS · Python · Swift',
            rightMeta: 'Contínuo',
          },
        ],
      },
    ],
    boardColumns: [
      {
        title: 'Desenho & Contexto',
        count: 1,
        cards: [
          {
            eyebrow: 'ARQUITETURA',
            status: 'Definido',
            tone: 'blue',
            title: 'Contratos explícitos e escopo fechado',
            value: 'Spec-first',
            leftMeta: 'Sem escopo solto',
            rightMeta: 'Pronto',
          },
        ],
      },
      {
        title: 'Execução Assistida',
        count: 1,
        cards: [
          {
            eyebrow: 'AGENTES',
            status: 'Em linha',
            tone: 'orange',
            title: 'Orquestração com checkpoints e rollback',
            value: 'Reversível',
            leftMeta: 'Diff auditável',
            rightMeta: 'Trace ativo',
          },
        ],
      },
      {
        title: 'Produção Validada',
        count: 1,
        cards: [
          {
            eyebrow: 'RELEASE',
            status: 'Verificado',
            tone: 'green',
            title: 'Smoke check pós-deploy e observabilidade',
            value: 'HTTP 200',
            leftMeta: 'Railway + Vercel',
            rightMeta: 'No ar',
          },
        ],
      },
    ],
  },
  en: {
    eyebrowPrefix: '01.5',
    eyebrowRest: 'CONTROL PLANE · OPERATING SURFACE',
    heading: 'How the operating model becomes an executive surface.',
    lead: 'Less visual noise, higher operational legibility: deterministic telemetry, human gates, and evidence trails inside a crisp Swiss/Linear interface.',
    livePill: 'Auditable runtime',
    breadcrumbRoot: 'Operating Model',
    dashTitle: 'Operational overview',
    dashSub: 'Multi-agent routing, governance gates, adoption velocity, and shipped software',
    heroKicker: 'Execution telemetry',
    heroDelta: '↑ 100% traceable',
    heroMetric: '4 layers',
    heroMeta: 'Context · Governance · AgentOps · Evidence',
    dotDefaultLeft: '24 execution windows · tap or hover to inspect',
    dotDefaultRight: 'Zero black-box',
    subnavTitle: 'Active Board',
    tabSummary: 'Summary',
    tabBoard: 'Execution Board',
    navDashboard: 'Dashboard',
    navTelemetry: 'Telemetry',
    groupOps: 'Operations',
    navAllRuns: 'All workflows',
    treeItems: [
      { label: 'AgentOps', count: 12, track: 'agentops' },
      { label: 'Workflows', count: 8, track: 'delivery' },
      { label: 'Human Gates', count: 5, track: 'governance' },
    ],
    navRunbooks: 'Runbooks',
    groupTracks: 'Tracks',
    trackTiles: [
      { label: 'Control Tower', key: 'overview', color: 'charcoal', dot: true },
      { label: 'ServiceNow FSI', key: 'governance', color: 'blue' },
      { label: 'LLM Routing', key: 'agentops', color: 'orange' },
      { label: 'Products & Apps', key: 'delivery', color: 'emerald' },
    ],
    summaryColumns: [
      {
        title: 'Governance & Gates',
        count: 2,
        cards: [
          {
            eyebrow: 'HUMAN GATE',
            status: 'Active',
            tone: 'green',
            title: 'Explicit approval on production mutations',
            value: 'Fail-closed',
            leftMeta: 'Mandatory preflight',
            rightMeta: 'Audited',
          },
          {
            eyebrow: 'SECRETS',
            status: 'Protected',
            tone: 'blue',
            title: 'Automatic redaction across logs and env',
            value: 'Zero leaks',
            leftMeta: 'Central vault',
            rightMeta: 'Verified',
          },
        ],
      },
      {
        title: 'AgentOps & Routing',
        count: 2,
        cards: [
          {
            eyebrow: 'INFERENCE',
            status: 'Tuned',
            tone: 'orange',
            title: 'Complexity and cost-aware model routing',
            value: 'Multi-model',
            leftMeta: 'Local + Cloud',
            rightMeta: 'Deterministic',
          },
          {
            eyebrow: 'EVIDENCE',
            status: 'Verified',
            tone: 'green',
            title: 'Automated tests, builds, and browser QA',
            value: 'Real proof',
            leftMeta: 'CI + Screenshots',
            rightMeta: 'No guesswork',
          },
        ],
      },
      {
        title: 'Adoption & Delivery',
        count: 2,
        cards: [
          {
            eyebrow: 'ENTERPRISE FSI',
            status: 'Scalable',
            tone: 'green',
            title: 'Operating model → adoption → expansion',
            value: 'Velocity',
            leftMeta: 'CMDB / CSDM',
            rightMeta: 'Now Assist',
          },
          {
            eyebrow: 'SHIPPED APPS',
            status: 'Live',
            tone: 'blue',
            title: 'Web, macOS, and iOS in production',
            value: 'Full-stack',
            leftMeta: 'TS · Python · Swift',
            rightMeta: 'Continuous',
          },
        ],
      },
    ],
    boardColumns: [
      {
        title: 'Design & Context',
        count: 1,
        cards: [
          {
            eyebrow: 'ARCHITECTURE',
            status: 'Locked',
            tone: 'blue',
            title: 'Explicit contracts and bounded scope',
            value: 'Spec-first',
            leftMeta: 'Zero drift',
            rightMeta: 'Ready',
          },
        ],
      },
      {
        title: 'Assisted Execution',
        count: 1,
        cards: [
          {
            eyebrow: 'AGENTS',
            status: 'Running',
            tone: 'orange',
            title: 'Orchestration with checkpoints & rollback',
            value: 'Reversible',
            leftMeta: 'Auditable diff',
            rightMeta: 'Traced',
          },
        ],
      },
      {
        title: 'Verified Production',
        count: 1,
        cards: [
          {
            eyebrow: 'RELEASE',
            status: 'Verified',
            tone: 'green',
            title: 'Post-deploy smoke checks & observability',
            value: 'HTTP 200',
            leftMeta: 'Railway + Vercel',
            rightMeta: 'Live',
          },
        ],
      },
    ],
  },
}

function SunburstMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
        <line x1="12" y1="2.5" x2="12" y2="6.2" />
        <line x1="12" y1="17.8" x2="12" y2="21.5" />
        <line x1="2.5" y1="12" x2="6.2" y2="12" />
        <line x1="17.8" y1="12" x2="21.5" y2="12" />
        <line x1="5.28" y1="5.28" x2="7.9" y2="7.9" />
        <line x1="16.1" y1="16.1" x2="18.72" y2="18.72" />
        <line x1="18.72" y1="5.28" x2="16.1" y2="7.9" />
        <line x1="7.9" y1="16.1" x2="5.28" y2="18.72" />
      </g>
    </svg>
  )
}

export default function OperatingDashboardShowcase({ lang }: { lang: Lang }) {
  const c = SHOWCASE_COPY[lang]
  const reducedMotion = useHydratedReducedMotion()
  const [collapsed, setCollapsed] = useState(false)
  const [activeTrack, setActiveTrack] = useState<TrackKey>('overview')
  const [activeTab, setActiveTab] = useState<'summary' | 'board'>('summary')
  const [hoveredCol, setHoveredCol] = useState<number | null>(null)

  const columns = activeTab === 'summary' ? c.summaryColumns : c.boardColumns
  const trackLabel =
    c.trackTiles.find((t) => t.key === activeTrack)?.label ?? c.navDashboard

  const tileColorClass = {
    charcoal: styles.tileCharcoal,
    blue: styles.tileBlue,
    orange: styles.tileOrange,
    emerald: styles.tileEmerald,
  }

  const tileIcon = {
    overview: <Radar size={12} strokeWidth={2.1} />,
    governance: <ShieldCheck size={12} strokeWidth={2.1} />,
    agentops: <Cpu size={12} strokeWidth={2.1} />,
    delivery: <Layers size={12} strokeWidth={2.1} />,
  }

  const pillClass = {
    green: styles.pillGreen,
    blue: styles.pillBlue,
    orange: styles.pillOrange,
  }

  return (
    <aside
      id="operating-surface"
      className={styles.section}
      aria-labelledby="operating-surface-heading"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowAccent}>{c.eyebrowPrefix}</span>
            <span aria-hidden="true"> · </span>
            {c.eyebrowRest}
          </p>
          <div className={styles.titleRow}>
            <h2 id="operating-surface-heading" className={styles.heading}>
              {c.heading}
            </h2>
            <p className={styles.lead}>{c.lead}</p>
          </div>
        </header>

        <motion.div
          className={styles.stageOuter}
          initial={false}
          whileInView={reducedMotion ? undefined : { y: [14, 0] }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.canvasMat}>
            <div className={styles.window}>
              {/* Left Collapsible Sidebar */}
              <div className={`${styles.sidebar}${collapsed ? ` ${styles.sidebarCollapsed}` : ''}`}>
                <div className={styles.sidebarHead}>
                  <span className={styles.brand}>
                    <SunburstMark />
                    {!collapsed && <span className={styles.brandName}>pierrondi</span>}
                  </span>
                  <button
                    type="button"
                    className={styles.collapseBtn}
                    onClick={() => setCollapsed((v) => !v)}
                    aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  >
                    {collapsed ? <ChevronsRight size={13} /> : <ChevronsLeft size={13} />}
                  </button>
                </div>

                <div className={styles.nav}>
                  <button
                    type="button"
                    className={`${styles.navBtn}${activeTrack === 'overview' ? ` ${styles.navBtnActive}` : ''}`}
                    onClick={() => setActiveTrack('overview')}
                  >
                    <Home size={14} strokeWidth={1.85} aria-hidden="true" />
                    {!collapsed && <span>{c.navDashboard}</span>}
                  </button>

                  <button
                    type="button"
                    className={`${styles.navBtn}${activeTrack === 'agentops' ? ` ${styles.navBtnActive}` : ''}`}
                    onClick={() => setActiveTrack('agentops')}
                  >
                    <Activity size={14} strokeWidth={1.85} aria-hidden="true" />
                    {!collapsed && <span>{c.navTelemetry}</span>}
                  </button>

                  {/* Operations tree with 1px L-shaped connectors */}
                  <div className={styles.group}>
                    {!collapsed && (
                      <span className={styles.groupLabel}>
                        <span>{c.groupOps}</span>
                        <ChevronDown size={12} aria-hidden="true" />
                      </span>
                    )}

                    <button
                      type="button"
                      className={styles.navBtn}
                      onClick={() => setActiveTab('summary')}
                    >
                      <CircleDot size={14} strokeWidth={1.85} aria-hidden="true" />
                      {!collapsed && <span>{c.navAllRuns}</span>}
                    </button>

                    {!collapsed && (
                      <div className={styles.tree}>
                        {c.treeItems.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            className={styles.treeRow}
                            onClick={() => setActiveTrack(item.track)}
                          >
                            <span className={styles.treeLeft}>
                              {item.track === 'agentops' ? (
                                <GitBranch size={12.5} color="#6b7280" aria-hidden="true" />
                              ) : item.track === 'governance' ? (
                                <ShieldCheck size={12.5} color="#6b7280" aria-hidden="true" />
                              ) : (
                                <Workflow size={12.5} color="#6b7280" aria-hidden="true" />
                              )}
                              <span>{item.label}</span>
                            </span>
                            <span className={styles.treeCount}>{item.count}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      className={styles.navBtn}
                      onClick={() => setActiveTab('board')}
                    >
                      <FileCode2 size={14} strokeWidth={1.85} aria-hidden="true" />
                      {!collapsed && <span>{c.navRunbooks}</span>}
                    </button>
                  </div>

                  {/* Tracks with color-coded rounded-square tiles */}
                  <div className={styles.group}>
                    {!collapsed && (
                      <span className={styles.groupLabel}>
                        <span>{c.groupTracks}</span>
                        <ChevronDown size={12} aria-hidden="true" />
                      </span>
                    )}

                    {c.trackTiles.map((tile) => (
                      <button
                        key={tile.key}
                        type="button"
                        className={`${styles.navBtn}${activeTrack === tile.key ? ` ${styles.navBtnActive}` : ''}`}
                        onClick={() => setActiveTrack(tile.key)}
                      >
                        <span className={`${styles.tile} ${tileColorClass[tile.color]}`} aria-hidden="true">
                          {tileIcon[tile.key]}
                        </span>
                        {!collapsed && (
                          <>
                            <span>{tile.label}</span>
                            {tile.dot && <span className={styles.liveDot} aria-hidden="true" />}
                          </>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Main Panel */}
              <div className={styles.main}>
                <div className={styles.topbar}>
                  <div className={styles.breadcrumb}>
                    <span className={styles.breadcrumbRoot}>
                      <span className={styles.breadcrumbSeg}>
                        <Briefcase size={13} color="#9ca3af" aria-hidden="true" />
                        <span>{c.breadcrumbRoot}</span>
                      </span>
                      <ChevronRight size={12} color="#d1d5db" aria-hidden="true" />
                    </span>
                    <span className={`${styles.breadcrumbSeg} ${styles.breadcrumbCurrent}`}>
                      <PieChart size={13} color="#6b7280" aria-hidden="true" />
                      <span>{trackLabel}</span>
                    </span>
                  </div>

                  <span className={styles.liveBadge}>
                    <span className={styles.liveBadgeDot} aria-hidden="true" />
                    <span>{c.livePill}</span>
                  </span>
                </div>

                <div className={styles.body}>
                  <div>
                    <h3 className={styles.dashTitle}>{c.dashTitle}</h3>
                    <p className={styles.dashSub}>{c.dashSub}</p>
                  </div>

                  {/* Hero Balance/Telemetry Card with 24x6 Dot-Matrix */}
                  <div className={styles.heroCard}>
                    <div className={styles.heroTop}>
                      <span className={styles.heroKicker}>
                        <span className={styles.heroOrangeIcon} aria-hidden="true">
                          <Terminal size={14} strokeWidth={2.1} />
                        </span>
                        <span>{c.heroKicker}</span>
                      </span>
                      <span className={styles.deltaPill}>
                        <TrendingUp size={11.5} strokeWidth={2.2} aria-hidden="true" />
                        <span>{c.heroDelta}</span>
                      </span>
                    </div>

                    <div>
                      <p className={styles.heroMetric}>{c.heroMetric}</p>
                      <p className={styles.heroMeta}>{c.heroMeta}</p>
                    </div>

                    <div className={styles.dotWrap}>
                      <div
                        className={styles.dotGrid}
                        role="img"
                        aria-label={c.heroKicker}
                        onMouseLeave={() => setHoveredCol(null)}
                      >
                        {DOT_PATTERN.map((level, colIdx) => {
                          const isPeak = colIdx >= 11 && colIdx <= 16
                          const isHovered = hoveredCol === colIdx
                          return (
                            <div
                              key={colIdx}
                              className={styles.dotCol}
                              onMouseEnter={() => setHoveredCol(colIdx)}
                            >
                              {[1, 2, 3, 4, 5, 6].map((row) => {
                                const filled = row <= level
                                let cls = styles.dot
                                if (filled) {
                                  if (isPeak || isHovered) {
                                    if (row >= level - 1) cls = `${styles.dot} ${styles.dotPeak}`
                                    else if (row >= level - 3) cls = `${styles.dot} ${styles.dotPeakMid}`
                                    else cls = `${styles.dot} ${styles.dotPeakSoft}`
                                  } else {
                                    cls = `${styles.dot} ${styles.dotFilled}`
                                  }
                                }
                                return <span key={row} className={cls} />
                              })}
                            </div>
                          )
                        })}
                      </div>
                      <div className={styles.dotFoot}>
                        <span className={hoveredCol !== null ? styles.dotFootStrong : undefined}>
                          {hoveredCol !== null
                            ? `${lang === 'pt' ? 'Janela' : 'Window'} #${String(hoveredCol + 1).padStart(2, '0')} · ${DOT_PATTERN[hoveredCol]}/6 ${lang === 'pt' ? 'sinais ativos' : 'active signals'}`
                            : c.dotDefaultLeft}
                        </span>
                        <span>{c.dotDefaultRight}</span>
                      </div>
                    </div>
                  </div>

                  {/* Sub-navigation with Framer Motion pill */}
                  <div className={styles.subnav}>
                    <span className={styles.subnavTitle}>{c.subnavTitle}</span>
                    <span className={styles.subnavDivider} aria-hidden="true" />
                    <div className={styles.tabs} role="tablist" aria-label={c.subnavTitle}>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'summary'}
                        className={`${styles.tabBtn}${activeTab === 'summary' ? ` ${styles.tabBtnActive}` : ''}`}
                        onClick={() => setActiveTab('summary')}
                      >
                        {activeTab === 'summary' && (
                          <motion.span
                            layoutId="hv2-dashboard-tab-pill"
                            className={styles.tabPillBg}
                            transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className={styles.tabLabel}>
                          <FileText size={13} aria-hidden="true" />
                          <span>{c.tabSummary}</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'board'}
                        className={`${styles.tabBtn}${activeTab === 'board' ? ` ${styles.tabBtnActive}` : ''}`}
                        onClick={() => setActiveTab('board')}
                      >
                        {activeTab === 'board' && (
                          <motion.span
                            layoutId="hv2-dashboard-tab-pill"
                            className={styles.tabPillBg}
                            transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className={styles.tabLabel}>
                          <LayoutGrid size={13} aria-hidden="true" />
                          <span>{c.tabBoard}</span>
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Soft-grey Board Columns with Crisp White Cards */}
                  <div className={styles.board}>
                    {columns.map((col) => (
                      <div key={col.title} className={styles.col}>
                        <div className={styles.colHead}>
                          <span className={styles.colTitle}>
                            <CheckCircle2 size={13} color="#6b7280" aria-hidden="true" />
                            <span>{col.title}</span>
                            <span className={styles.colCount}>{col.count}</span>
                          </span>
                          <MoreHorizontal size={14} color="#9ca3af" aria-hidden="true" />
                        </div>

                        {col.cards.map((card) => (
                          <article key={card.title} className={styles.card}>
                            <div className={styles.cardTop}>
                              <span className={styles.cardEyebrow}>{card.eyebrow}</span>
                              <span className={pillClass[card.tone]}>{card.status}</span>
                            </div>
                            <div>
                              <p className={styles.cardTitle}>{card.title}</p>
                              <p className={styles.cardValue}>{card.value}</p>
                            </div>
                            <div className={styles.cardFoot}>
                              <span className={styles.cardMeta}>
                                <Calendar size={11} aria-hidden="true" />
                                <span>{card.leftMeta}</span>
                              </span>
                              <span>{card.rightMeta}</span>
                            </div>
                          </article>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </aside>
  )
}
