type FeitoSchemaInput = {
  slug: string
  title: string
  lead: string
  dateModified: string
  kicker: string
  methods: string[]
}

export function buildFeitoSchemas(feito: FeitoSchemaInput, siteUrl: string) {
  const workUrl = `${siteUrl}/feitos/${feito.slug}`
  const workSchema = {
    '@context': 'https://schema.org',
    '@type': ['CreativeWork', 'Article'],
    '@id': `${workUrl}#work`,
    headline: feito.title,
    name: feito.title,
    description: feito.lead,
    image: [`${siteUrl}/og`],
    dateModified: feito.dateModified,
    author: { '@id': `${siteUrl}/#person` },
    publisher: { '@id': `${siteUrl}/#organization` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': workUrl },
    articleSection: 'Feitos',
    about: [feito.kicker, ...feito.methods],
    inLanguage: 'pt-BR',
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Feitos',
        item: `${siteUrl}/feitos`,
      },
      { '@type': 'ListItem', position: 3, name: feito.title, item: workUrl },
    ],
  }

  return { workSchema, breadcrumbSchema }
}
