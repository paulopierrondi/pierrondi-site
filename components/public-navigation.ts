import type { HomeLang } from '@/lib/i18n/site-language'
import type { SectionId } from '@/components/home-v2/types'

export type PublicNavKey =
  | 'portfolio'
  | 'proof'
  | 'card'
  | 'bio'
  | 'contact'

export interface PublicNavLink {
  key: PublicNavKey
  label: string
  href: string
  homeSection?: SectionId
}

interface PublicNavCopy {
  aria: string
  logoAria: string
  homeHref: string
  menuOpen: string
  menuClose: string
  links: PublicNavLink[]
}

export const PUBLIC_NAV_COPY: Record<HomeLang, PublicNavCopy> = {
  pt: {
    aria: 'Navegação principal',
    logoAria: 'Pierrondi.dev — página inicial',
    homeHref: '/',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
    links: [
      { key: 'portfolio', label: 'Sistemas', href: '/portfolio', homeSection: 'projects' },
      { key: 'proof', label: 'Arquitetura', href: '/feitos' },
      { key: 'card', label: 'Dossiê', href: '/paulo' },
      { key: 'bio', label: 'Sobre', href: '/about', homeSection: 'about' },
      { key: 'contact', label: 'Contato', href: '/contato', homeSection: 'contact' },
    ],
  },
  en: {
    aria: 'Main navigation',
    logoAria: 'Pierrondi.dev — home',
    homeHref: '/en',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    links: [
      { key: 'portfolio', label: 'Systems', href: '/en/portfolio', homeSection: 'projects' },
      { key: 'proof', label: 'Architecture', href: '/en/feitos' },
      { key: 'card', label: 'Executive Card', href: '/en/paulo' },
      { key: 'bio', label: 'About', href: '/en/about', homeSection: 'about' },
      { key: 'contact', label: 'Contact', href: '/en/contato', homeSection: 'contact' },
    ],
  },
}
