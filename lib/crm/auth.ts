import crypto from 'node:crypto'

export const CRM_SESSION_COOKIE = 'paulo_crm_session'
export const DEFAULT_CRM_ADMIN_EMAIL = 'pierrondi@gmail.com'

const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30

export interface CRMSessionUser {
  email: string
  role: 'admin'
  provider: 'google' | 'token'
  iat: number
}

export function getAdminEmail(): string {
  const configured = process.env.CRM_ADMIN_EMAIL?.trim().toLowerCase()
  return configured || DEFAULT_CRM_ADMIN_EMAIL
}

export function isAllowedAdminEmail(
  email: string | null | undefined,
  emailVerified: boolean | null | undefined
): boolean {
  if (!email || emailVerified !== true) return false
  return email.trim().toLowerCase() === getAdminEmail()
}

function adminToken(): string {
  return process.env.CRM_ADMIN_TOKEN ?? ''
}

export function sessionSigningSecret(): string {
  return (
    process.env.CRM_SESSION_SECRET ||
    process.env.CRM_ADMIN_TOKEN ||
    process.env.GOOGLE_CLIENT_SECRET ||
    ''
  )
}

export function safeEqual(left: string, right: string): boolean {
  if (!left || !right) return false
  const lb = Buffer.from(left)
  const rb = Buffer.from(right)
  if (lb.length !== rb.length) return false
  return crypto.timingSafeEqual(lb, rb)
}

export function isValidAdminToken(candidate: string | null | undefined): boolean {
  return safeEqual(candidate ?? '', adminToken())
}

function sign(value: string, secret = sessionSigningSecret()): string {
  return crypto.createHmac('sha256', secret).update(value).digest('base64url')
}

export function createSessionCookieValue(
  options: { email?: string; provider?: 'google' | 'token' } = {}
): string {
  const secret = sessionSigningSecret()
  if (!secret) {
    throw new Error('CRM session signing secret is not configured')
  }
  const payload: CRMSessionUser = {
    email: (options.email ?? getAdminEmail()).trim().toLowerCase(),
    role: 'admin',
    provider: options.provider ?? 'token',
    iat: Date.now(),
  }
  const encoded = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url')
  return `${encoded}.${sign(encoded, secret)}`
}

export function parseSessionCookie(value: string | undefined): CRMSessionUser | null {
  const secret = sessionSigningSecret()
  if (!value || !secret) return null

  const parts = value.split('.')
  if (parts.length !== 2) return null
  const [rawPayload, signature] = parts
  if (!rawPayload || !signature) return null

  // Verify signature against active signing secret (and fallback to CRM_ADMIN_TOKEN for legacy cookies)
  const validPrimary = safeEqual(signature, sign(rawPayload, secret))
  const fallbackToken = adminToken()
  const validLegacySecret =
    !validPrimary && fallbackToken && fallbackToken !== secret
      ? safeEqual(signature, sign(rawPayload, fallbackToken))
      : false

  if (!validPrimary && !validLegacySecret) return null

  // Legacy numeric timestamp format: "<issuedAtMs>.<sig>"
  if (/^\d+$/.test(rawPayload)) {
    const issuedAtMs = Number(rawPayload)
    if (!Number.isFinite(issuedAtMs)) return null
    if (Date.now() - issuedAtMs > SESSION_TTL_MS) return null
    return {
      email: getAdminEmail(),
      role: 'admin',
      provider: 'token',
      iat: issuedAtMs,
    }
  }

  // Structured base64url JSON payload format
  try {
    const decoded = JSON.parse(
      Buffer.from(rawPayload, 'base64url').toString('utf-8')
    ) as Partial<CRMSessionUser>
    if (
      typeof decoded.email !== 'string' ||
      decoded.role !== 'admin' ||
      (decoded.provider !== 'google' && decoded.provider !== 'token') ||
      typeof decoded.iat !== 'number' ||
      !Number.isFinite(decoded.iat)
    ) {
      return null
    }
    if (Date.now() - decoded.iat > SESSION_TTL_MS) return null
    if (decoded.email.trim().toLowerCase() !== getAdminEmail()) return null
    return {
      email: decoded.email.trim().toLowerCase(),
      role: 'admin',
      provider: decoded.provider,
      iat: decoded.iat,
    }
  } catch {
    return null
  }
}

export function verifySessionCookie(value: string | undefined): boolean {
  return parseSessionCookie(value) !== null
}
