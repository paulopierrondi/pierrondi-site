import { SITE_URL } from '@/lib/site'
import type { HomeLang } from '@/lib/i18n/site-language'
import { TREINAMENTOS_COPY } from './treinamentos-content'

const localeByLang: Record<HomeLang, string> = { pt: 'pt-BR', en: 'en-US' }
const pathByLang: Record<HomeLang, string> = { pt: '/treinamentos', en: '/en/treinamentos' }

/**
 * Courses are published without `offers`: pricing is negotiated per engagement,
 * and the site contract forbids inventing a price (including a fake zero) just
 * to unlock a rich result.
 */
export function buildTrainingSchema(lang: HomeLang) {
  const copy = TREINAMENTOS_COPY[lang]
  const path = pathByLang[lang]

  const courses = copy.tracks.items.map((track) => ({
    '@type': 'Course',
    '@id': `${SITE_URL}${path}#${track.id}`,
    name: track.category,
    description: track.desc,
    url: `${SITE_URL}${path}#${track.id}`,
    inLanguage: localeByLang[lang],
    educationalLevel: track.level,
    teaches: track.modules,
    audience: { '@type': 'Audience', audienceType: track.audience },
    provider: { '@id': `${SITE_URL}/#organization` },
  }))

  // Same strings the page renders. No Offer: price stays off this page.
  const faq = {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${path}#faq`,
    url: `${SITE_URL}${path}`,
    inLanguage: localeByLang[lang],
    mainEntity: copy.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [...courses, faq],
  }
}
