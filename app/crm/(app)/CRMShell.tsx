'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Home,
  Activity,
  CircleDot,
  ArrowDownLeft,
  Clock3,
  AlertCircle,
  FileText,
  Users,
  FolderKanban,
  Wallet,
  CheckSquare,
  LogOut,
  Menu,
  X,
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  ChevronRight,
  Briefcase,
  PieChart,
} from 'lucide-react'
import '../crm.css'

export interface CRMSidebarCounts {
  receivedCount: number
  pendingCount: number
  overdueCount: number
  openActivitiesCount: number
}

const ROUTE_META: Array<{ href: string; label: string; exact?: boolean }> = [
  { href: '/crm', label: 'Visão geral', exact: true },
  { href: '/crm/discussoes', label: 'Discussões' },
  { href: '/crm/pagamentos', label: 'Pagamentos' },
  { href: '/crm/contratos', label: 'Contratos' },
  { href: '/crm/clientes', label: 'Clientes' },
  { href: '/crm/projetos', label: 'Projetos' },
  { href: '/crm/atividades', label: 'Atividades' },
]

function SunburstMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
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

export default function CRMShell({
  children,
  counts = { receivedCount: 0, pendingCount: 0, overdueCount: 0, openActivitiesCount: 0 },
}: {
  children: React.ReactNode
  counts?: CRMSidebarCounts
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [financeOpen, setFinanceOpen] = useState(true)
  const [accountsOpen, setAccountsOpen] = useState(true)

  async function handleLogout() {
    await fetch('/api/crm/auth', { method: 'DELETE' })
    router.push('/crm/login')
    router.refresh()
  }

  const currentPage = ROUTE_META.find((n) =>
    n.exact ? pathname === n.href : pathname.startsWith(n.href)
  )

  const isActive = (href: string, exact = false) =>
    exact ? pathname === href : pathname.startsWith(href)

  const hasAlerts = counts.overdueCount > 0 || counts.openActivitiesCount > 0

  return (
    <div className="crm-root">
      {mobileOpen && <div className="crm-overlay" onClick={() => setMobileOpen(false)} />}

      <div className="crm-window">
        <aside className={`crm-sidebar${mobileOpen ? ' open' : ''}${collapsed ? ' collapsed' : ''}`}>
          <div className="crm-sidebar-header">
            <Link href="/crm" className="crm-brand" onClick={() => setMobileOpen(false)}>
              <span className="crm-brand-mark">
                <SunburstMark />
              </span>
              {!collapsed && <span className="crm-brand-name">pierrondi</span>}
            </Link>
            <button
              type="button"
              className="crm-collapse-btn"
              onClick={() => setCollapsed((v) => !v)}
              aria-label={collapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
              title={collapsed ? 'Expandir' : 'Recolher'}
            >
              {collapsed ? <ChevronsRight size={14} /> : <ChevronsLeft size={14} />}
            </button>
          </div>

          <nav className="crm-nav" aria-label="CRM navigation">
            <Link
              href="/crm"
              onClick={() => setMobileOpen(false)}
              className={`crm-nav-link${isActive('/crm', true) ? ' active' : ''}`}
              aria-current={isActive('/crm', true) ? 'page' : undefined}
              title="Dashboard"
            >
              <Home size={15} strokeWidth={1.85} className="crm-nav-icon" aria-hidden />
              {!collapsed && <span>Dashboard</span>}
            </Link>

            <Link
              href="/crm/discussoes"
              onClick={() => setMobileOpen(false)}
              className={`crm-nav-link${isActive('/crm/discussoes') ? ' active' : ''}`}
              aria-current={isActive('/crm/discussoes') ? 'page' : undefined}
              title="Discussões"
            >
              <Activity size={15} strokeWidth={1.85} className="crm-nav-icon" aria-hidden />
              {!collapsed && <span>Discussões</span>}
            </Link>

            {/* Financeiro group with 1px L-shaped tree connectors */}
            <div className="crm-nav-group">
              {!collapsed && (
                <button
                  type="button"
                  className="crm-nav-group-trigger"
                  onClick={() => setFinanceOpen((v) => !v)}
                  aria-expanded={financeOpen}
                >
                  <span>Financeiro</span>
                  {financeOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
              )}

              {(financeOpen || collapsed) && (
                <>
                  <Link
                    href="/crm/pagamentos"
                    onClick={() => setMobileOpen(false)}
                    className={`crm-nav-link${isActive('/crm/pagamentos') ? ' active' : ''}`}
                    title="Todos os pagamentos"
                  >
                    <CircleDot size={15} strokeWidth={1.85} className="crm-nav-icon" aria-hidden />
                    {!collapsed && <span>Todos os lançamentos</span>}
                  </Link>

                  {!collapsed && (
                    <div className="crm-tree">
                      <Link
                        href="/crm/pagamentos"
                        onClick={() => setMobileOpen(false)}
                        className="crm-tree-item"
                      >
                        <span className="crm-tree-item-left">
                          <ArrowDownLeft size={13.5} strokeWidth={1.8} color="#6b7280" aria-hidden />
                          <span>Recebidos</span>
                        </span>
                        <span className="crm-tree-count">{counts.receivedCount}</span>
                      </Link>
                      <Link
                        href="/crm/pagamentos"
                        onClick={() => setMobileOpen(false)}
                        className="crm-tree-item"
                      >
                        <span className="crm-tree-item-left">
                          <Clock3 size={13.5} strokeWidth={1.8} color="#6b7280" aria-hidden />
                          <span>A receber</span>
                        </span>
                        <span className="crm-tree-count">{counts.pendingCount}</span>
                      </Link>
                      <Link
                        href="/crm/pagamentos"
                        onClick={() => setMobileOpen(false)}
                        className="crm-tree-item"
                      >
                        <span className="crm-tree-item-left">
                          <AlertCircle size={13.5} strokeWidth={1.8} color="#6b7280" aria-hidden />
                          <span>Vencidos</span>
                        </span>
                        <span className="crm-tree-count">{counts.overdueCount}</span>
                      </Link>
                    </div>
                  )}

                  <Link
                    href="/crm/contratos"
                    onClick={() => setMobileOpen(false)}
                    className={`crm-nav-link${isActive('/crm/contratos') ? ' active' : ''}`}
                    title="Contratos"
                  >
                    <FileText size={15} strokeWidth={1.85} className="crm-nav-icon" aria-hidden />
                    {!collapsed && <span>Contratos</span>}
                  </Link>
                </>
              )}
            </div>

            {/* Contas & Operação group with color-coded rounded-square icon tiles */}
            <div className="crm-nav-group">
              {!collapsed && (
                <button
                  type="button"
                  className="crm-nav-group-trigger"
                  onClick={() => setAccountsOpen((v) => !v)}
                  aria-expanded={accountsOpen}
                >
                  <span>Operação</span>
                  {accountsOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
              )}

              {(accountsOpen || collapsed) && (
                <>
                  <Link
                    href="/crm/clientes"
                    onClick={() => setMobileOpen(false)}
                    className={`crm-nav-link${isActive('/crm/clientes') ? ' active' : ''}`}
                    title="Clientes"
                  >
                    <span className="crm-account-tile crm-tile-charcoal" aria-hidden>
                      <Users size={12.5} strokeWidth={2.1} />
                    </span>
                    {!collapsed && (
                      <>
                        <span>Clientes</span>
                        {hasAlerts && <span className="crm-nav-dot" aria-label="Itens pendentes" />}
                      </>
                    )}
                  </Link>

                  <Link
                    href="/crm/projetos"
                    onClick={() => setMobileOpen(false)}
                    className={`crm-nav-link${isActive('/crm/projetos') ? ' active' : ''}`}
                    title="Projetos"
                  >
                    <span className="crm-account-tile crm-tile-blue" aria-hidden>
                      <FolderKanban size={12.5} strokeWidth={2.1} />
                    </span>
                    {!collapsed && <span>Projetos</span>}
                  </Link>

                  <Link
                    href="/crm/pagamentos"
                    onClick={() => setMobileOpen(false)}
                    className={`crm-nav-link${isActive('/crm/pagamentos') ? ' active' : ''}`}
                    title="Pagamentos"
                  >
                    <span className="crm-account-tile crm-tile-orange" aria-hidden>
                      <Wallet size={12.5} strokeWidth={2.1} />
                    </span>
                    {!collapsed && <span>Receita</span>}
                  </Link>

                  <Link
                    href="/crm/atividades"
                    onClick={() => setMobileOpen(false)}
                    className={`crm-nav-link${isActive('/crm/atividades') ? ' active' : ''}`}
                    title="Atividades"
                  >
                    <span className="crm-account-tile crm-tile-emerald" aria-hidden>
                      <CheckSquare size={12.5} strokeWidth={2.1} />
                    </span>
                    {!collapsed && <span>Atividades</span>}
                  </Link>
                </>
              )}
            </div>
          </nav>

          <div className="crm-sidebar-footer">
            <button type="button" className="crm-logout-btn" onClick={handleLogout} aria-label="Sair" title="Sair">
              <LogOut size={15} strokeWidth={1.85} aria-hidden />
              {!collapsed && <span>Sair</span>}
            </button>
          </div>
        </aside>

        <div className="crm-main">
          <header className="crm-topbar">
            <div className="crm-topbar-left">
              <button
                type="button"
                className="crm-topbar-btn crm-topbar-menu"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>

              <nav className="crm-breadcrumb" aria-label="Breadcrumb">
                <span className="crm-breadcrumb-segment">
                  <Briefcase size={13.5} strokeWidth={1.8} color="#9ca3af" aria-hidden />
                  <span>Studio</span>
                </span>
                <ChevronRight size={13} className="crm-breadcrumb-sep" aria-hidden />
                <span className="crm-breadcrumb-segment crm-breadcrumb-current">
                  <PieChart size={13.5} strokeWidth={1.8} color="#6b7280" aria-hidden />
                  <span>{currentPage?.label ?? 'Visão geral'}</span>
                </span>
              </nav>
            </div>
          </header>

          <main className="crm-content">{children}</main>
        </div>
      </div>
    </div>
  )
}
