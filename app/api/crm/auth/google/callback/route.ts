import { NextRequest, NextResponse } from 'next/server'
import {
  CRM_SESSION_COOKIE,
  createSessionCookieValue,
  isAllowedAdminEmail,
  safeEqual,
} from '@/lib/crm/auth'
import {
  GOOGLE_OAUTH_STATE_COOKIE,
  decodeSignedOAuthState,
  exchangeGoogleCodeForUser,
  isGoogleOAuthConfigured,
  resolveGoogleRedirectUri,
  resolveRequestOrigin,
} from '@/lib/crm/google-oauth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function redirectWithClear(origin: string, path: string) {
  const res = NextResponse.redirect(new URL(path, origin))
  res.cookies.delete(GOOGLE_OAUTH_STATE_COOKIE)
  return res
}

export async function GET(req: NextRequest) {
  const origin = resolveRequestOrigin(req.headers, req.url)

  if (!isGoogleOAuthConfigured()) {
    return redirectWithClear(origin, '/crm/login?error=google_not_configured')
  }

  const oauthError = req.nextUrl.searchParams.get('error')
  if (oauthError) {
    return redirectWithClear(origin, '/crm/login?error=oauth_cancelled')
  }

  const code = req.nextUrl.searchParams.get('code')
  const returnedState = req.nextUrl.searchParams.get('state')
  const storedState = decodeSignedOAuthState(
    req.cookies.get(GOOGLE_OAUTH_STATE_COOKIE)?.value
  )

  if (!code || !returnedState || !storedState || !safeEqual(returnedState, storedState.state)) {
    return redirectWithClear(origin, '/crm/login?error=invalid_state')
  }

  const redirectUri = resolveGoogleRedirectUri(req.headers, req.url)
  const profile = await exchangeGoogleCodeForUser({
    code,
    codeVerifier: storedState.verifier,
    redirectUri,
  })

  if (!profile?.email) {
    return redirectWithClear(origin, '/crm/login?error=oauth_failed')
  }

  if (!isAllowedAdminEmail(profile.email, profile.email_verified)) {
    return redirectWithClear(origin, '/crm/login?error=unauthorized')
  }

  const res = NextResponse.redirect(new URL(storedState.next, origin))
  res.cookies.delete(GOOGLE_OAUTH_STATE_COOKIE)
  res.cookies.set(
    CRM_SESSION_COOKIE,
    createSessionCookieValue({ email: profile.email, provider: 'google' }),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30,
    }
  )
  return res
}
