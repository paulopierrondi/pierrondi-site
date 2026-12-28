import crypto from 'node:crypto'
import { getAdminEmail, safeEqual, sessionSigningSecret } from './auth'

export const GOOGLE_OAUTH_STATE_COOKIE = 'paulo_crm_google_oauth'

const STATE_TTL_MS = 1000 * 60 * 10
const GOOGLE_AUTH_ENDPOINT = 'https://accounts.google.com/o/oauth2/v2/auth'
const GOOGLE_TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token'
const GOOGLE_USERINFO_ENDPOINT = 'https://openidconnect.googleapis.com/v1/userinfo'

export interface GoogleOAuthStatePayload {
  state: string
  verifier: string
  next: string
  iat: number
}

export interface GoogleUserInfo {
  sub?: string
  email?: string
  email_verified?: boolean
  name?: string
  picture?: string
}

export function getGoogleOAuthConfig() {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim() ?? ''
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim() ?? ''
  const redirectUriOverride = process.env.GOOGLE_OAUTH_REDIRECT_URI?.trim() ?? ''
  return { clientId, clientSecret, redirectUriOverride }
}

export function isGoogleOAuthConfigured(): boolean {
  const { clientId, clientSecret } = getGoogleOAuthConfig()
  return Boolean(clientId && clientSecret)
}

export function sanitizeNextPath(raw: string | null | undefined, fallback = '/crm'): string {
  if (!raw) return fallback
  const trimmed = raw.trim()
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback
  }
  return trimmed
}

export function resolveRequestOrigin(headers: Headers, requestUrl: string): string {
  const forwardedHost = headers.get('x-forwarded-host')?.split(',')[0]?.trim()
  const host = forwardedHost || headers.get('host')?.trim()
  const forwardedProto = headers.get('x-forwarded-proto')?.split(',')[0]?.trim()
  if (host) {
    const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1')
    const proto = forwardedProto || (isLocal ? 'http' : 'https')
    return `${proto}://${host}`
  }
  return new URL(requestUrl).origin
}

export function resolveGoogleRedirectUri(headers: Headers, requestUrl: string): string {
  const { redirectUriOverride } = getGoogleOAuthConfig()
  if (redirectUriOverride) return redirectUriOverride
  return `${resolveRequestOrigin(headers, requestUrl)}/api/crm/auth/google/callback`
}

export function generatePkcePair() {
  const verifier = crypto.randomBytes(32).toString('base64url')
  const challenge = crypto.createHash('sha256').update(verifier).digest('base64url')
  return { verifier, challenge }
}

export function generateOAuthState(): string {
  return crypto.randomBytes(24).toString('base64url')
}

function signState(encoded: string): string {
  const secret = sessionSigningSecret()
  if (!secret) throw new Error('OAuth state signing secret is not configured')
  return crypto.createHmac('sha256', secret).update(`google-oauth:${encoded}`).digest('base64url')
}

export function encodeSignedOAuthState(payload: GoogleOAuthStatePayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url')
  return `${encoded}.${signState(encoded)}`
}

export function decodeSignedOAuthState(cookieValue: string | undefined): GoogleOAuthStatePayload | null {
  if (!cookieValue || !sessionSigningSecret()) return null
  const parts = cookieValue.split('.')
  if (parts.length !== 2) return null
  const [encoded, signature] = parts
  if (!encoded || !signature) return null
  if (!safeEqual(signature, signState(encoded))) return null

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf-8')
    ) as Partial<GoogleOAuthStatePayload>
    if (
      typeof parsed.state !== 'string' ||
      typeof parsed.verifier !== 'string' ||
      typeof parsed.next !== 'string' ||
      typeof parsed.iat !== 'number' ||
      !Number.isFinite(parsed.iat)
    ) {
      return null
    }
    if (Date.now() - parsed.iat > STATE_TTL_MS) return null
    return {
      state: parsed.state,
      verifier: parsed.verifier,
      next: sanitizeNextPath(parsed.next),
      iat: parsed.iat,
    }
  } catch {
    return null
  }
}

export function buildGoogleAuthorizeUrl(params: {
  clientId: string
  redirectUri: string
  state: string
  codeChallenge: string
}): string {
  const url = new URL(GOOGLE_AUTH_ENDPOINT)
  url.searchParams.set('client_id', params.clientId)
  url.searchParams.set('redirect_uri', params.redirectUri)
  url.searchParams.set('response_type', 'code')
  url.searchParams.set('scope', 'openid email profile')
  url.searchParams.set('state', params.state)
  url.searchParams.set('code_challenge', params.codeChallenge)
  url.searchParams.set('code_challenge_method', 'S256')
  url.searchParams.set('prompt', 'select_account')
  url.searchParams.set('login_hint', getAdminEmail())
  return url.toString()
}

export async function exchangeGoogleCodeForUser(params: {
  code: string
  codeVerifier: string
  redirectUri: string
}): Promise<GoogleUserInfo | null> {
  const { clientId, clientSecret } = getGoogleOAuthConfig()
  if (!clientId || !clientSecret) return null

  const tokenRes = await fetch(GOOGLE_TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code: params.code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: params.redirectUri,
      grant_type: 'authorization_code',
      code_verifier: params.codeVerifier,
    }),
    cache: 'no-store',
  })

  if (!tokenRes.ok) return null
  const tokenData = (await tokenRes.json().catch(() => null)) as {
    access_token?: string
  } | null
  if (!tokenData?.access_token) return null

  const userRes = await fetch(GOOGLE_USERINFO_ENDPOINT, {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
    cache: 'no-store',
  })
  if (!userRes.ok) return null
  return (await userRes.json().catch(() => null)) as GoogleUserInfo | null
}
