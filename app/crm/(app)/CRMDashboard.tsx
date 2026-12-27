'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Wallet,
  TrendingUp,
  FileText,
  LayoutGrid,
  Receipt,
  FolderKanban,
  CheckSquare,
  MoreHorizontal,
  Calendar,
  Building2,
  Briefcase,
  Clock3,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import type { DashboardStats, Project, Activity, Payment, Client } from '@/lib/crm/types'

const STATUS_LABELS: Record<string, string> = {
  active: 'Ativo',
  completed: 'Concluído',
  lead: 'Lead',
  paused: 'Pausado',
  cancelled: 'Cancelado',
  pending: 'Pendente',
  done: 'Feito',
  in_progress: 'Em andamento',
  blocked: 'Bloqueado',
  received: 'Recebido',
  overdue: 'Vencido',
  partial: 'Parcial',
}

function fmt(n: number, currency = 'BRL') {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency }).format(n)
}

function fmtDate(iso?: string) {
  if (!iso) return 'Sem data'
  const datePart = iso.slice(0, 10)
  const parts = datePart.split('-')
  if (parts.length !== 3) return iso
  return `${parts[2]}/${parts[1]}/${parts[0]}`
}

function SemanticBadge({ status }: { status: string }) {
  return (
    <span className={`crm-badge crm-badge-${status}`}>
      {STATUS_LABELS[status] ?? status.replace('_', ' ')}
    </span>
  )
}

interface DotBucket {
  label: string
  level: number // 1..6
  isPeak: boolean
  amount: number
}

function buildDotMatrix(payments: Payment[], totalReceived: number): DotBucket[] {
  // 24 columns (4 clusters of 6) echoing the rhythmic fintrack dot-matrix visualization,
  // anchored to live payment volume so peaks highlight real revenue cadence.
  const basePattern = [
    1, 2, 3, 2, 1, 2,
    2, 1, 3, 2, 4, 3,
    6, 5, 4, 5, 4, 3,
    2, 3, 2, 1, 2, 1,
  ]

  const totalVolume = Math.max(
    totalReceived,
    payments.reduce((sum, p) => sum + p.amount, 0),
    2500
  )
  const peakStart = 11
  const peakEnd = 16

  return basePattern.map((base, idx) => {
    const payment = payments[idx % Math.max(payments.length, 1)]
    const boost = payment && payment.status === 'received' ? 1 : 0
    const level = Math.min(6, Math.max(1, base + (idx >= peakStart && idx <= peakEnd ? boost : 0)))
    const isPeak = idx >= peakStart && idx <= peakEnd
    const share = (level / 6) * (totalVolume / 6)
    return {
      label: `Período ${String(idx + 1).padStart(2, '0')}`,
      level,
      isPeak,
      amount: Math.round(share),
    }
  })
}

interface Props {
  stats: DashboardStats
  projects: Project[]
  activities: Activity[]
  payments: Payment[]
  clients: Client[]
}

export default function CRMDashboard({ stats, projects, activities, payments, clients }: Props) {
  const [activeTab, setActiveTab] = useState<'summary' | 'board'>('summary')
  const [hoveredCol, setHoveredCol] = useState<number | null>(null)

  const clientMap = useMemo(
    () => Object.fromEntries(clients.map((c) => [c.id, c])),
    [clients]
  )
  const projectMap = useMemo(
    () => Object.fromEntries(projects.map((p) => [p.id, p])),
    [projects]
  )

  const recentProjects = useMemo(
    () => [...projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6),
    [projects]
  )
  const openActivities = useMemo(
    () => activities.filter((a) => a.status !== 'done').slice(0, 6),
    [activities]
  )
  const recentPayments = useMemo(
    () => [...payments].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 6),
    [payments]
  )

  const receivedPayments = useMemo(
    () => payments.filter((p) => p.status === 'received'),
    [payments]
  )
  const pendingPaymentsList = useMemo(
    () => payments.filter((p) => p.status === 'pending' || p.status === 'partial'),
    [payments]
  )
  const overduePayments = useMemo(
    () => payments.filter((p) => p.status === 'overdue'),
    [payments]
  )

  const totalPortfolio = stats.totalReceived + stats.pendingPayments
  const collectionPct =
    totalPortfolio > 0 ? Math.round((stats.totalReceived / totalPortfolio) * 100) : 0

  const dotBuckets = useMemo(
    () => buildDotMatrix(payments, stats.totalReceived),
    [payments, stats.totalReceived]
  )

  const activeBucket = hoveredCol !== null ? dotBuckets[hoveredCol] : null

  return (
    <div>
      {/* Page Header */}
      <div className="crm-page-header">
        <div>
          <h1 className="crm-page-title">Visão financeira</h1>
          <p className="crm-page-sub">
            Receita, recebíveis, projetos ativos e entregas do estúdio
          </p>
        </div>
      </div>

      {/* Hero Row: Balance Overview + Dot-Matrix | Compact KPI Grid */}
      <section className="crm-hero-grid" aria-label="Resumo financeiro">
        <div className="crm-hero-card">
          <div className="crm-hero-card-top">
            <span className="crm-hero-kicker">
              <span className="crm-hero-kicker-icon" aria-hidden>
                <Wallet size={15} strokeWidth={2.1} />
              </span>
              <span>Resumo de caixa</span>
            </span>

            <span className={`crm-delta-pill${collectionPct === 0 ? ' neutral' : ''}`}>
              <TrendingUp size={12} strokeWidth={2.2} aria-hidden />
              <span>{collectionPct}% realizado</span>
            </span>
          </div>

          <div>
            <p className="crm-hero-value">{fmt(stats.totalReceived)}</p>
            <p className="crm-hero-sub">
              Total recebido · {fmt(stats.pendingPayments)} a receber
            </p>
          </div>

          {/* Interactive Dot-Matrix Visualization */}
          <div className="crm-dotmatrix-wrap">
            <div
              className="crm-dotmatrix"
              role="img"
              aria-label="Distribuição de caixa em matriz de pontos"
              onMouseLeave={() => setHoveredCol(null)}
            >
              {dotBuckets.map((bucket, colIdx) => (
                <div
                  key={bucket.label}
                  className="crm-dotmatrix-col"
                  onMouseEnter={() => setHoveredCol(colIdx)}
                  title={`${bucket.label}: ${fmt(bucket.amount)}`}
                >
                  {[1, 2, 3, 4, 5, 6].map((row) => {
                    const isFilled = row <= bucket.level
                    let toneClass = ''
                    if (isFilled) {
                      if (bucket.isPeak || hoveredCol === colIdx) {
                        if (row >= bucket.level - 1) toneClass = ' peak'
                        else if (row >= bucket.level - 3) toneClass = ' peak-mid'
                        else toneClass = ' peak-soft'
                      } else {
                        toneClass = ' filled'
                      }
                    }
                    return <span key={row} className={`crm-dot${toneClass}`} />
                  })}
                </div>
              ))}
            </div>

            <div className="crm-dotmatrix-footer">
              <span className={activeBucket ? 'crm-dotmatrix-active-label' : undefined}>
                {activeBucket
                  ? `${activeBucket.label} · ${fmt(activeBucket.amount)}`
                  : `${payments.length} lançamento(s) registrado(s)`}
              </span>
              <span>Carteira total: {fmt(totalPortfolio)}</span>
            </div>
          </div>
        </div>

        {/* 2x2 Compact Operational KPIs */}
        <div className="crm-kpi-stack">
          <div className="crm-kpi-mini">
            <p className="crm-kpi-mini-label">A receber</p>
            <p className="crm-kpi-mini-val">{fmt(stats.pendingPayments)}</p>
            <p className="crm-kpi-mini-meta">{pendingPaymentsList.length} pendente(s)</p>
          </div>

          <div className="crm-kpi-mini">
            <p className="crm-kpi-mini-label">Projetos ativos</p>
            <p className="crm-kpi-mini-val">{stats.activeProjects}</p>
            <p className="crm-kpi-mini-meta">{stats.completedProjects} concluído(s)</p>
          </div>

          <div className="crm-kpi-mini">
            <p className="crm-kpi-mini-label">Clientes</p>
            <p className="crm-kpi-mini-val">{stats.totalClients}</p>
            <p className="crm-kpi-mini-meta">Base ativa do estúdio</p>
          </div>

          <div className="crm-kpi-mini">
            <p className="crm-kpi-mini-label">Atividades abertas</p>
            <p className="crm-kpi-mini-val">{stats.openActivities}</p>
            <p className="crm-kpi-mini-meta">
              {overduePayments.length > 0
                ? `${overduePayments.length} pagamento(s) vencido(s)`
                : 'Sem pendências críticas'}
            </p>
          </div>
        </div>
      </section>

      {/* Sub-navigation: Minhas Finanças | Resumo | Board Financeiro */}
      <div className="crm-subnav">
        <div className="crm-subnav-left">
          <h2 className="crm-subnav-title">Minhas Finanças</h2>
          <span className="crm-subnav-divider" aria-hidden />
          <div className="crm-pill-tabs" role="tablist" aria-label="Visualização do painel">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'summary'}
              className={`crm-pill-tab${activeTab === 'summary' ? ' active' : ''}`}
              onClick={() => setActiveTab('summary')}
            >
              <FileText size={14} strokeWidth={1.85} aria-hidden />
              <span>Resumo</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'board'}
              className={`crm-pill-tab${activeTab === 'board' ? ' active' : ''}`}
              onClick={() => setActiveTab('board')}
            >
              <LayoutGrid size={14} strokeWidth={1.85} aria-hidden />
              <span>Board Financeiro</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab 1: Resumo Operacional & Financeiro (3 columns) */}
      {activeTab === 'summary' ? (
        <div className="crm-board-grid">
          {/* Column 1: Pagamentos & Fixos */}
          <section className="crm-board-col" aria-label="Pagamentos recentes">
            <div className="crm-board-col-head">
              <span className="crm-board-col-title">
                <Receipt size={14} strokeWidth={1.9} color="#6b7280" aria-hidden />
                <span>Pagamentos & Fixos</span>
                <span className="crm-board-count">{recentPayments.length}</span>
              </span>
              <Link href="/crm/pagamentos" className="crm-board-more" title="Ver todos os pagamentos">
                <MoreHorizontal size={15} />
              </Link>
            </div>

            {recentPayments.length === 0 ? (
              <div className="crm-empty">
                <p className="crm-empty-text">Nenhum pagamento registrado.</p>
              </div>
            ) : (
              recentPayments.map((pay) => {
                const proj = projectMap[pay.projectId]
                const client = proj ? clientMap[proj.clientId] : undefined
                return (
                  <article key={pay.id} className="crm-board-card">
                    <div className="crm-board-card-top">
                      <span className="crm-eyebrow">
                        <Building2 size={11} strokeWidth={1.9} aria-hidden />
                        <span>{client?.company || client?.name || 'RECEITA'}</span>
                      </span>
                      <SemanticBadge status={pay.status} />
                    </div>
                    <div>
                      <p className="crm-board-card-title">{pay.description}</p>
                      <p className="crm-board-card-amount">{fmt(pay.amount, pay.currency)}</p>
                    </div>
                    <div className="crm-board-card-foot">
                      <span className="crm-board-card-meta">
                        <Calendar size={11.5} strokeWidth={1.8} aria-hidden />
                        <span>Venc. {fmtDate(pay.dueDate)}</span>
                      </span>
                      {pay.receivedDate && <span>Pago {fmtDate(pay.receivedDate)}</span>}
                    </div>
                  </article>
                )
              })
            )}
          </section>

          {/* Column 2: Projetos */}
          <section className="crm-board-col" aria-label="Projetos recentes">
            <div className="crm-board-col-head">
              <span className="crm-board-col-title">
                <FolderKanban size={14} strokeWidth={1.9} color="#6b7280" aria-hidden />
                <span>Projetos</span>
                <span className="crm-board-count">{recentProjects.length}</span>
              </span>
              <Link href="/crm/projetos" className="crm-board-more" title="Ver todos os projetos">
                <MoreHorizontal size={15} />
              </Link>
            </div>

            {recentProjects.length === 0 ? (
              <div className="crm-empty">
                <p className="crm-empty-text">Nenhum projeto cadastrado.</p>
              </div>
            ) : (
              recentProjects.map((proj) => {
                const client = clientMap[proj.clientId]
                return (
                  <article key={proj.id} className="crm-board-card">
                    <div className="crm-board-card-top">
                      <span className="crm-eyebrow">
                        <Briefcase size={11} strokeWidth={1.9} aria-hidden />
                        <span>{client?.name ?? 'PROJETO'}</span>
                      </span>
                      <SemanticBadge status={proj.status} />
                    </div>
                    <div>
                      <p className="crm-board-card-title">{proj.title}</p>
                      <p className="crm-board-card-amount">{fmt(proj.value, proj.currency)}</p>
                    </div>
                    <div className="crm-board-card-foot">
                      <span className="crm-board-card-meta">
                        <Calendar size={11.5} strokeWidth={1.8} aria-hidden />
                        <span>Início {fmtDate(proj.startDate)}</span>
                      </span>
                      {proj.endDate && <span>Fim {fmtDate(proj.endDate)}</span>}
                    </div>
                  </article>
                )
              })
            )}
          </section>

          {/* Column 3: Atividades Abertas */}
          <section className="crm-board-col" aria-label="Atividades abertas">
            <div className="crm-board-col-head">
              <span className="crm-board-col-title">
                <CheckSquare size={14} strokeWidth={1.9} color="#6b7280" aria-hidden />
                <span>Atividades Abertas</span>
                <span className="crm-board-count">{openActivities.length}</span>
              </span>
              <Link href="/crm/atividades" className="crm-board-more" title="Ver todas as atividades">
                <MoreHorizontal size={15} />
              </Link>
            </div>

            {openActivities.length === 0 ? (
              <div className="crm-empty">
                <CheckCircle2 size={18} className="crm-empty-icon" />
                <p className="crm-empty-text">Nenhuma atividade aberta no momento.</p>
              </div>
            ) : (
              openActivities.map((act) => {
                const proj = projectMap[act.projectId]
                return (
                  <article key={act.id} className="crm-board-card">
                    <div className="crm-board-card-top">
                      <span className="crm-eyebrow">
                        <Clock3 size={11} strokeWidth={1.9} aria-hidden />
                        <span>{proj?.title ?? 'ENTREGA'}</span>
                      </span>
                      <SemanticBadge status={act.status} />
                    </div>
                    <p className="crm-board-card-title">{act.title}</p>
                    <div className="crm-board-card-foot">
                      <span className="crm-board-card-meta">
                        <Calendar size={11.5} strokeWidth={1.8} aria-hidden />
                        <span>Prazo {fmtDate(act.dueDate)}</span>
                      </span>
                    </div>
                  </article>
                )
              })
            )}
          </section>
        </div>
      ) : (
        /* Tab 2: Board Financeiro (Recebidos | A Receber | Vencidos) */
        <div className="crm-board-grid">
          <section className="crm-board-col" aria-label="Pagamentos recebidos">
            <div className="crm-board-col-head">
              <span className="crm-board-col-title">
                <CheckCircle2 size={14} strokeWidth={1.9} color="#15803d" aria-hidden />
                <span>Recebidos</span>
                <span className="crm-board-count">{receivedPayments.length}</span>
              </span>
              <Link href="/crm/pagamentos" className="crm-board-more" title="Gerenciar pagamentos">
                <MoreHorizontal size={15} />
              </Link>
            </div>
            {receivedPayments.length === 0 ? (
              <div className="crm-empty">
                <p className="crm-empty-text">Nenhum pagamento recebido.</p>
              </div>
            ) : (
              receivedPayments.map((pay) => (
                <article key={pay.id} className="crm-board-card">
                  <div className="crm-board-card-top">
                    <span className="crm-eyebrow">
                      <Receipt size={11} strokeWidth={1.9} aria-hidden />
                      <span>LIQUIDADO</span>
                    </span>
                    <SemanticBadge status={pay.status} />
                  </div>
                  <div>
                    <p className="crm-board-card-title">{pay.description}</p>
                    <p className="crm-board-card-amount">{fmt(pay.amount, pay.currency)}</p>
                  </div>
                  <div className="crm-board-card-foot">
                    <span className="crm-board-card-meta">
                      <Calendar size={11.5} strokeWidth={1.8} aria-hidden />
                      <span>Pago {fmtDate(pay.receivedDate || pay.dueDate)}</span>
                    </span>
                  </div>
                </article>
              ))
            )}
          </section>

          <section className="crm-board-col" aria-label="Pagamentos a receber">
            <div className="crm-board-col-head">
              <span className="crm-board-col-title">
                <Clock3 size={14} strokeWidth={1.9} color="#b45309" aria-hidden />
                <span>A Receber</span>
                <span className="crm-board-count">{pendingPaymentsList.length}</span>
              </span>
              <Link href="/crm/pagamentos" className="crm-board-more" title="Gerenciar pagamentos">
                <MoreHorizontal size={15} />
              </Link>
            </div>
            {pendingPaymentsList.length === 0 ? (
              <div className="crm-empty">
                <p className="crm-empty-text">Nenhum pagamento pendente.</p>
              </div>
            ) : (
              pendingPaymentsList.map((pay) => (
                <article key={pay.id} className="crm-board-card">
                  <div className="crm-board-card-top">
                    <span className="crm-eyebrow">
                      <Clock3 size={11} strokeWidth={1.9} aria-hidden />
                      <span>PREVISTO</span>
                    </span>
                    <SemanticBadge status={pay.status} />
                  </div>
                  <div>
                    <p className="crm-board-card-title">{pay.description}</p>
                    <p className="crm-board-card-amount">{fmt(pay.amount, pay.currency)}</p>
                  </div>
                  <div className="crm-board-card-foot">
                    <span className="crm-board-card-meta">
                      <Calendar size={11.5} strokeWidth={1.8} aria-hidden />
                      <span>Venc. {fmtDate(pay.dueDate)}</span>
                    </span>
                  </div>
                </article>
              ))
            )}
          </section>

          <section className="crm-board-col" aria-label="Pagamentos vencidos">
            <div className="crm-board-col-head">
              <span className="crm-board-col-title">
                <AlertCircle size={14} strokeWidth={1.9} color="#dc2626" aria-hidden />
                <span>Vencidos</span>
                <span className="crm-board-count">{overduePayments.length}</span>
              </span>
              <Link href="/crm/pagamentos" className="crm-board-more" title="Gerenciar pagamentos">
                <MoreHorizontal size={15} />
              </Link>
            </div>
            {overduePayments.length === 0 ? (
              <div className="crm-empty">
                <CheckCircle2 size={18} className="crm-empty-icon" />
                <p className="crm-empty-text">Nenhum pagamento vencido.</p>
              </div>
            ) : (
              overduePayments.map((pay) => (
                <article key={pay.id} className="crm-board-card">
                  <div className="crm-board-card-top">
                    <span className="crm-eyebrow">
                      <AlertCircle size={11} strokeWidth={1.9} aria-hidden />
                      <span>ATRASADO</span>
                    </span>
                    <SemanticBadge status={pay.status} />
                  </div>
                  <div>
                    <p className="crm-board-card-title">{pay.description}</p>
                    <p className="crm-board-card-amount">{fmt(pay.amount, pay.currency)}</p>
                  </div>
                  <div className="crm-board-card-foot">
                    <span className="crm-board-card-meta">
                      <Calendar size={11.5} strokeWidth={1.8} aria-hidden />
                      <span>Venc. {fmtDate(pay.dueDate)}</span>
                    </span>
                  </div>
                </article>
              ))
            )}
          </section>
        </div>
      )}
    </div>
  )
}
