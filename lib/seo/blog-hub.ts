import { SITE_URL } from '@/lib/site'

type BlogHubPost = {
  slug: string
  title: string
  date: string
}

type BlogHubSchemaInput = {
  name: string
  description: string
  posts: readonly BlogHubPost[]
}

/**
 * PT `/blog` hub. Posts stay in the order of `posts` (featured first).
 * Person, Organization and WebSite nodes live on the site-wide graph.
 */
export function buildBlogHubSchema({
  name,
  description,
  posts,
}: BlogHubSchemaInput): Record<string, unknown> {
  const url = `${SITE_URL}/blog`
  const blogPost = posts.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    url: `${SITE_URL}/blog/${post.slug}`,
    inLanguage: 'pt-BR',
    author: { '@id': `${SITE_URL}/#person` },
  }))

  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${url}#blog`,
    url,
    name,
    description,
    inLanguage: 'pt-BR',
    author: { '@id': `${SITE_URL}/#person` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    blogPost,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: blogPost.length,
      itemListElement: blogPost.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: post,
      })),
    },
  }
}
