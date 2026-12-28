'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowRight, KeyRound, ShieldCheck } from 'lucide-react'
import '@/app/crm/crm.css'

const ERROR_MESSAGES: Record<string, string> = {
  unauthorized: 'Acesso negado: apenas a conta admin pierrondi@gmail.com tem permissão.',
  google_not_configured:
    'Google SSO ainda não foi configurado neste ambiente (defina GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET).',
  oauth_cancelled: 'Autenticação Google cancelada.',
  invalid_state: 'Sessão de autenticação expirada ou inválida. Tente novamente.',
  oauth_failed: 'Não foi possível validar sua conta Google. Tente novamente.',
}

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.38-2.29v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l3.99-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.1c.95-2.84 3.6-4.95 6.72-4.95z"
      />
    </svg>
  )
}

function SunburstMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

function CRMLoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const queryError = searchParams.get('error')
  const [token, setToken] = useState('')
  const [showTokenFallback, setShowTokenFallback] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const displayError = error || (queryError ? ERROR_MESSAGES[queryError] ?? 'Falha na autenticação.' : '')

  async function handleTokenSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/crm/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      if (res.ok) {
        router.push('/crm')
        router.refresh()
      } else {
        setError('Token incorreto.')
        setToken('')
      }
    } catch {
      setError('Erro de rede. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="crm-root"
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          background: '#ffffff',
          border: '1px solid rgba(17, 24, 39, 0.08)',
          borderRadius: 18,
          boxShadow: '0 24px 60px -28px rgba(15, 23, 42, 0.16), 0 2px 6px rgba(15, 23, 42, 0.04)',
          padding: '32px 28px 26px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 26 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 44,
              height: 44,
              borderRadius: 12,
              background: '#f9fafb',
              border: '1px solid #eaecef',
              color: '#111827',
              marginBottom: 14,
            }}
          >
            <SunburstMark />
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 650,
              letterSpacing: '-0.025em',
              color: '#111827',
            }}
          >
            pierrondi studio
          </h1>
          <p style={{ margin: '6px 0 0', fontSize: 13.5, color: '#6b7280' }}>
            Acesso administrativo protegido via Google SSO
          </p>
        </div>

        {displayError && (
          <div
            role="alert"
            style={{
              marginBottom: 16,
              padding: '10px 12px',
              borderRadius: 10,
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              fontSize: 12.5,
              lineHeight: 1.45,
            }}
          >
            {displayError}
          </div>
        )}

        <a
          href="/api/crm/auth/google?next=/crm"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            width: '100%',
            padding: '11px 16px',
            borderRadius: 10,
            background: '#111827',
            color: '#ffffff',
            fontSize: 14,
            fontWeight: 600,
            textDecoration: 'none',
            border: '1px solid #111827',
            boxSizing: 'border-box',
            transition: 'background 0.14s',
          }}
        >
          <GoogleMark />
          <span>Continuar com Google</span>
        </a>

        <div
          style={{
            marginTop: 14,
            padding: '9px 12px',
            borderRadius: 9,
            background: '#f9fafb',
            border: '1px solid #eaecef',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
            color: '#6b7280',
          }}
        >
          <ShieldCheck size={14} color="#15803d" style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>
            Dono admin autorizado: <strong style={{ color: '#111827', fontWeight: 600 }}>pierrondi@gmail.com</strong>
          </span>
        </div>

        <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid #f1f2f4' }}>
          <button
            type="button"
            onClick={() => setShowTokenFallback((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'none',
              border: 'none',
              padding: 0,
              color: '#6b7280',
              fontSize: 12,
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            <KeyRound size={12.5} aria-hidden="true" />
            <span>{showTokenFallback ? 'Ocultar acesso por token' : 'Usar token de acesso alternativo'}</span>
          </button>

          {showTokenFallback && (
            <form onSubmit={handleTokenSubmit} style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="crm-field">
                <label htmlFor="crm-admin-token">Token de administrador</label>
                <input
                  id="crm-admin-token"
                  type="password"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                  required
                />
              </div>
              <button type="submit" className="crm-btn-secondary" disabled={loading} style={{ justifyContent: 'center' }}>
                <span>{loading ? 'Validando...' : 'Entrar com token'}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default function CRMLoginPage() {
  return (
    <Suspense fallback={<div className="crm-root" />}>
      <CRMLoginForm />
    </Suspense>
  )
}
