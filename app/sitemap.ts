import type { MetadataRoute } from 'next'
import { APPS } from './apps/[slug]/_apps'
import { posts } from './blog/posts'
import { feitos } from './feitos/feitos-data'
import { SITE_URL as BASE_URL } from '@/lib/site'

const staticRoutes: Array<{
  path: string
  priority: number
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
  lastModified?: string
}> = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.96, changeFrequency: 'monthly' },
  { path: '/atuacao', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/feitos', priority: 0.86, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.88, changeFrequency: 'weekly' },
  { path: '/contato', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/portfolio', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/geo.md', priority: 0.45, changeFrequency: 'weekly' },
  { path: '/ai-search', priority: 0.78, changeFrequency: 'weekly' },
  { path: '/citations', priority: 0.76, changeFrequency: 'weekly' },
  { path: '/answers.json', priority: 0.5, changeFrequency: 'weekly' },
  { path: '/llms.txt', priority: 0.5, changeFrequency: 'weekly' },
  { path: '/llms-full.txt', priority: 0.48, changeFrequency: 'weekly' },
  { path: '/answers/o-que-e-agentops', priority: 0.74, changeFrequency: 'monthly' },
  { path: '/answers/quem-e-paulo-pierrondi', priority: 0.74, changeFrequency: 'monthly' },
  { path: '/answers/llm-cost-cut-audit', priority: 0.74, changeFrequency: 'monthly' },
  { path: '/en', priority: 0.82, changeFrequency: 'monthly' },
  { path: '/en/about', priority: 0.81, changeFrequency: 'monthly' },
  { path: '/en/atuacao', priority: 0.78, changeFrequency: 'monthly' },
  { path: '/en/feitos', priority: 0.76, changeFrequency: 'monthly' },
  { path: '/en/blog', priority: 0.74, changeFrequency: 'monthly' },
  { path: '/en/contato', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/en/portfolio', priority: 0.84, changeFrequency: 'weekly' },
  { path: '/paulo', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/design', priority: 0.72, changeFrequency: 'monthly' },
  { path: '/design/library', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.1, changeFrequency: 'yearly' },
  { path: '/privacidade', priority: 0.1, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.1, changeFrequency: 'yearly' },
  { path: '/termos', priority: 0.1, changeFrequency: 'yearly' },
]

const appDocs = ['support', 'privacy', 'terms'] as const

function routeUrl(path: string) {
  if (path === '/') return BASE_URL
  return `${BASE_URL}${path}`
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Freshness rule: never hardcode lastmod. Static routes use the build/deploy
  // date (this file is prerendered at build time), blog posts use their real
  // content date. Anything else falls back to the build date so lastmod can
  // never go stale between deploys.
  const buildDate = new Date()

  return [
    ...staticRoutes.map((route) => ({
      url: routeUrl(route.path),
      lastModified: route.lastModified ? new Date(route.lastModified) : buildDate,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...posts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: new Date(`${post.date}T00:00:00.000Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...feitos.map((feito) => ({
      url: `${BASE_URL}/feitos/${feito.slug}`,
      lastModified: buildDate,
      changeFrequency: 'monthly' as const,
      priority: 0.82,
    })),
    ...Object.keys(APPS).map((slug) => ({
      url: `${BASE_URL}/apps/${slug}`,
      lastModified: buildDate,
      changeFrequency: 'monthly' as const,
      priority: 0.64,
    })),
    ...Object.keys(APPS).flatMap((slug) =>
      appDocs.map((doc) => ({
        url: `${BASE_URL}/apps/${slug}/${doc}`,
        lastModified: buildDate,
        changeFrequency: 'yearly' as const,
        priority: 0.28,
      })),
    ),
  ]
}
