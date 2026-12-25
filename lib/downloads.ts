// Deixa: app macOS de reuniões, sucessor do IAgo e do Meetly (mesmo app, mesma identidade técnica).
// O destino é fixo e versionado: a rota nunca usa um alvo vindo da requisição.
export const DEIXA_RELEASE_URL =
  'https://github.com/paulopierrondi/deixa/releases/download/v0.9.0/Deixa-0.9.0-arm64.dmg'

export function redirectToDeixaRelease(): Response {
  return new Response(null, {
    status: 307,
    headers: {
      location: DEIXA_RELEASE_URL,
      'cache-control': 'private, no-store, max-age=0',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'no-referrer',
    },
  })
}
