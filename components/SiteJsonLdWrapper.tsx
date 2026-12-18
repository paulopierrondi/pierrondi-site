'use client'

import { usePathname } from 'next/navigation'
import { getCurrentLanguage } from '@/lib/i18n/site-language'
import SiteJsonLd from './SiteJsonLd'

export default function SiteJsonLdWrapper() {
  const pathname = usePathname()

  if (pathname?.startsWith('/bradesco-26')) {
    return null
  }

  return <SiteJsonLd lang={getCurrentLanguage(pathname || '/')} />
}
