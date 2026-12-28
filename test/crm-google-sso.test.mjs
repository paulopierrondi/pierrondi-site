import assert from 'node:assert/strict'
import test from 'node:test'

import {
  DEFAULT_CRM_ADMIN_EMAIL,
  createSessionCookieValue,
  getAdminEmail,
  isAllowedAdminEmail,
  parseSessionCookie,
  verifySessionCookie,
} from '../lib/crm/auth.ts'
import {
  buildGoogleAuthorizeUrl,
  decodeSignedOAuthState,
  encodeSignedOAuthState,
  generateOAuthState,
  generatePkcePair,
  sanitizeNextPath,
} from '../lib/crm/google-oauth.ts'

test('admin allowlist defaults to pierrondi@gmail.com and requires verified email', () => {
  const prev = process.env.CRM_ADMIN_EMAIL
  delete process.env.CRM_ADMIN_EMAIL
  try {
    assert.equal(getAdminEmail(), DEFAULT_CRM_ADMIN_EMAIL)
    assert.equal(getAdminEmail(), 'pierrondi@gmail.com')
    assert.equal(isAllowedAdminEmail('pierrondi@gmail.com', true), true)
    assert.equal(isAllowedAdminEmail('PIERRONDI@GMAIL.COM', true), true)
    assert.equal(isAllowedAdminEmail('pierrondi@gmail.com', false), false)
    assert.equal(isAllowedAdminEmail('pierrondi@gmail.com', undefined), false)
    assert.equal(isAllowedAdminEmail('intruder@gmail.com', true), false)
    assert.equal(isAllowedAdminEmail('', true), false)
  } finally {
    if (prev !== undefined) process.env.CRM_ADMIN_EMAIL = prev
  }
})

test('signed CRM session cookie round-trips Google SSO admin user and rejects tampering', () => {
  const prevSecret = process.env.CRM_SESSION_SECRET
  process.env.CRM_SESSION_SECRET = 'test-signing-secret-0123456789'
  try {
    const cookie = createSessionCookieValue({
      email: 'pierrondi@gmail.com',
      provider: 'google',
    })
    assert.equal(verifySessionCookie(cookie), true)
    const parsed = parseSessionCookie(cookie)
    assert.ok(parsed)
    assert.equal(parsed.email, 'pierrondi@gmail.com')
    assert.equal(parsed.role, 'admin')
    assert.equal(parsed.provider, 'google')

    // Tampered signature fails closed
    assert.equal(verifySessionCookie(`${cookie}x`), false)
    assert.equal(parseSessionCookie('not-a-valid-cookie'), null)
  } finally {
    if (prevSecret === undefined) delete process.env.CRM_SESSION_SECRET
    else process.env.CRM_SESSION_SECRET = prevSecret
  }
})

test('Google OAuth state signing, PKCE challenge and open-redirect sanitization work cleanly', () => {
  const prevSecret = process.env.CRM_SESSION_SECRET
  process.env.CRM_SESSION_SECRET = 'test-oauth-secret-9876543210'
  try {
    const state = generateOAuthState()
    const { verifier, challenge } = generatePkcePair()
    assert.ok(state.length >= 24)
    assert.ok(verifier.length >= 32)
    assert.ok(challenge.length >= 32)

    const signed = encodeSignedOAuthState({
      state,
      verifier,
      next: '/crm/pagamentos',
      iat: Date.now(),
    })
    const decoded = decodeSignedOAuthState(signed)
    assert.ok(decoded)
    assert.equal(decoded.state, state)
    assert.equal(decoded.verifier, verifier)
    assert.equal(decoded.next, '/crm/pagamentos')
    assert.equal(decodeSignedOAuthState(`${signed}tampered`), null)

    // Open-redirect protection
    assert.equal(sanitizeNextPath('/crm/projetos'), '/crm/projetos')
    assert.equal(sanitizeNextPath('https://evil.example/phish'), '/crm')
    assert.equal(sanitizeNextPath('//evil.example/phish'), '/crm')
    assert.equal(sanitizeNextPath('/\\evil.example'), '/crm')

    const authUrl = new URL(
      buildGoogleAuthorizeUrl({
        clientId: 'client-123.apps.googleusercontent.com',
        redirectUri: 'https://www.pierrondi.dev/api/crm/auth/google/callback',
        state,
        codeChallenge: challenge,
      })
    )
    assert.equal(authUrl.origin, 'https://accounts.google.com')
    assert.equal(authUrl.searchParams.get('client_id'), 'client-123.apps.googleusercontent.com')
    assert.equal(authUrl.searchParams.get('code_challenge_method'), 'S256')
    assert.equal(authUrl.searchParams.get('login_hint'), 'pierrondi@gmail.com')
  } finally {
    if (prevSecret === undefined) delete process.env.CRM_SESSION_SECRET
    else process.env.CRM_SESSION_SECRET = prevSecret
  }
})
