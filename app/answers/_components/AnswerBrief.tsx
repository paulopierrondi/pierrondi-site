import Link from 'next/link'

import JsonLd from '@/components/JsonLd'
import PageHeader from '@/components/PageHeader'
import { SITE_URL } from '@/lib/site'
import styles from '../answers.module.css'

export type AnswerFaqItem = {
  question: string
  answer: string
}

export type AnswerInternalLink = {
  href: string
  label: string
  description: string
}

export type AnswerComparison = {
  heading: string
  caption: string
  columns: string[]
  rows: Array<{ criterion: string; cells: string[] }>
}

export type AnswerBriefProps = {
  /** Route path, e.g. /answers/o-que-e-agentops */
  path: string
  eyebrow: string
  /** Question-form H1. */
  question: string
  /** Concise, citable direct answer rendered as the first paragraph. */
  directAnswer: string
  sections: Array<{
    heading: string
    paragraphs?: string[]
    bullets?: string[]
  }>
  comparison?: AnswerComparison
  faq: AnswerFaqItem[]
  internalLinks: AnswerInternalLink[]
  datePublished: string
  dateModified: string
  inLanguage?: 'pt-BR' | 'en'
  /**
   * The hero lead already renders `directAnswer`. Leave this on for the boxed
   * GEO repeat. Set false when that second paragraph would duplicate the lead.
   */
  showDirectAnswerCard?: boolean
}

function RichText({ text }: { text: string }) {
  const pattern = /\[([^\]]+)\]\((\/[^)\s]+)\)/g
  const nodes: React.ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0
    if (index > last) nodes.push(text.slice(last, index))
    nodes.push(
      <Link key={`${match[2]}-${index}`} href={match[2]}>
        {match[1]}
      </Link>,
    )
    last = index + match[0].length
  }
  if (last === 0) return text
  if (last < text.length) nodes.push(text.slice(last))
  return <>{nodes}</>
}

type BriefSchemaInput = Pick<
  AnswerBriefProps,
  'path' | 'question' | 'directAnswer' | 'faq' | 'datePublished' | 'dateModified'
> & { canonicalUrl: string; inLanguage: NonNullable<AnswerBriefProps['inLanguage']> }

function buildBriefSchema({
  path,
  canonicalUrl,
  question,
  directAnswer,
  faq,
  datePublished,
  dateModified,
  inLanguage,
}: BriefSchemaInput) {
  const englishHub = inLanguage === 'en' && path.startsWith('/en/answers/')
  const breadcrumb = englishHub
    ? [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'English answer briefs',
          item: `${SITE_URL}/en/answers`,
        },
        { '@type': 'ListItem', position: 3, name: question, item: canonicalUrl },
      ]
    : [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'AI Search Portfolio', item: `${SITE_URL}/ai-search` },
        { '@type': 'ListItem', position: 3, name: question, item: canonicalUrl },
      ]

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Question',
      '@id': `${canonicalUrl}#question`,
      name: question,
      inLanguage,
      acceptedAnswer: {
        '@type': 'Answer',
        text: directAnswer,
        author: { '@id': `${SITE_URL}/#person` },
      },
      author: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      url: canonicalUrl,
      inLanguage,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: [
        {
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: directAnswer },
        },
        ...faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: question,
      description: directAnswer,
      inLanguage,
      datePublished,
      dateModified,
      mainEntityOfPage: canonicalUrl,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      author: { '@id': `${SITE_URL}/#person` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumb,
    },
  ]
}

export default function AnswerBrief({
  path,
  eyebrow,
  question,
  directAnswer,
  sections,
  comparison,
  faq,
  internalLinks,
  datePublished,
  dateModified,
  inLanguage = 'pt-BR',
  showDirectAnswerCard = true,
}: AnswerBriefProps) {
  const canonicalUrl = `${SITE_URL}${path}`
  const structuredData = buildBriefSchema({
    path,
    canonicalUrl,
    question,
    directAnswer,
    faq,
    datePublished,
    dateModified,
    inLanguage,
  })
  const isEnglish = inLanguage === 'en'
  const relatedLinks: AnswerInternalLink[] =
    isEnglish && path.startsWith('/en/answers/')
      ? [
          {
            href: '/en/answers',
            label: 'English answer briefs',
            description: 'Index of the English twins on this site.',
          },
          ...internalLinks,
        ]
      : internalLinks
  const faqHeading = isEnglish ? 'Related questions' : 'Perguntas relacionadas'
  const relatedKicker = isEnglish ? 'Keep exploring' : 'Continue explorando'
  const relatedHeading = isEnglish ? 'Related pages' : 'Páginas relacionadas'

  return (
    <>
      <JsonLd data={structuredData} />
      <PageHeader eyebrow={eyebrow} title={question} lead={directAnswer} chips={['Answer brief', 'GEO', inLanguage]} />

      <main className={styles.main}>
        {showDirectAnswerCard ? (
          <div className={styles.directAnswer}>
            <p>{directAnswer}</p>
          </div>
        ) : null}

        {comparison ? (
          <section className={styles.section} aria-labelledby="comparison-heading">
            <h2 id="comparison-heading">{comparison.heading}</h2>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <caption>{comparison.caption}</caption>
                <thead>
                  <tr>
                    {comparison.columns.map((column) => (
                      <th key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.rows.map((row) => (
                    <tr key={row.criterion}>
                      <th scope="row">{row.criterion}</th>
                      {row.cells.map((cell, index) => (
                        <td key={`${row.criterion}-${index}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {sections.map((section) => (
          <section key={section.heading} className={styles.section}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>
                <RichText text={paragraph} />
              </p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 48)}>
                    <RichText text={bullet} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className={styles.section} aria-labelledby="faq-heading">
          <p className={styles.kicker}>FAQ</p>
          <h2 id="faq-heading">{faqHeading}</h2>
          {faq.map((item) => (
            <div key={item.question} className={styles.faqItem}>
              <h3>{item.question}</h3>
              <p>
                <RichText text={item.answer} />
              </p>
            </div>
          ))}
        </section>

        <section className={styles.section} aria-labelledby="related-heading">
          <p className={styles.kicker}>{relatedKicker}</p>
          <h2 id="related-heading">{relatedHeading}</h2>
          <div className={styles.links}>
            {relatedLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={styles.linkLabel}>{link.label}</span>
                <span className={styles.linkDesc}>{link.description}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
