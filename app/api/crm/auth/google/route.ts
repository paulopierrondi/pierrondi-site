import { NextRequest, NextResponse } from 'next/server'
import {
  GOOGLE_OAUTH_STATE_COOKIE,
  buildGoogleAuthorizeUrl,
  encodeSignedOAuthState,
  generateOAuthState,
  generatePkcePair,
  getGoogleOAuthConfig,
  isGoogleOAuthConfigured,
  resolveGoogleRedirectUri,
  resolveRequestOrigin,
  sanitizeNextPath,
} from '@/lib/crm/google-oauth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const origin = resolveRequestOrigin(req.headers, req.url)

  if (!isGoogleOAuthConfigured()) {
    return NextResponse.redirect(new URL('/crm/login?error=google_not_configured', origin))
  }

  const { clientId } = getGoogleOAuthConfig()
  const redirectUri = resolveGoogleRedirectUri(req.headers, req.url)
  const state = generateOAuthState()
  const { verifier, challenge } = generatePkcePair()
  const next = sanitizeNextPath(req.nextUrl.searchParams.get('next'), '/crm')

  const authorizeUrl = buildGoogleAuthorizeUrl({
    clientId,
    redirectUri,
    state,
    codeChallenge: challenge,
  })

  const res = NextResponse.redirect(authorizeUrl)
  res.cookies.set(
    GOOGLE_OAUTH_STATE_COOKIE,
    encodeSignedOAuthState({ state, verifier, next, iat: Date.now() }),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 10,
    }
  )
  return res
}
