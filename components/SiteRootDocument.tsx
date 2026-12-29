import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import dynamic from 'next/dynamic'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import SiteJsonLdWrapper from '@/components/SiteJsonLdWrapper'
import DocumentLangSync from '@/components/DocumentLangSync'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import Ga4ConversionListener from '@/components/Ga4ConversionListener'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import HomeBackground from '@/components/HomeBackground'
import { SITE_URL } from '@/lib/site'
import '@/app/globals.css'
import '@/app/animations.css'

// Guardadas no projeto: baixar do Google a cada build derrubava o CI e a publicação (AGE-5938).
const display = localFont({
  src: '../app/fonts/space-grotesk-latin.woff2',
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: '400 700',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
})

const body = localFont({
  src: '../app/fonts/inter-latin.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '400 700',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
})

const mono = localFont({
  src: '../app/fonts/jetbrains-mono-latin.woff2',
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: '400 800',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
})

const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
const GA4_MEASUREMENT_ID = 'G-1CL8PFYY7T'

const CookieBanner = dynamic(() => import('@/components/CookieBanner'))

export const rootMetadata: Metadata = {
  title: {
    default: 'Paulo Pierrondi — Onde IA vira operação com evidência',
    template: '%s | pierrondi.dev',
  },
  description:
    'Sistema operacional da IA: operating model, AgentOps, governança e evidência. Enterprise FSI na ServiceNow e sistemas públicos publicados.',
  keywords: [
    'Paulo Pierrondi',
    'ServiceNow',
    'Enterprise AI Operator',
    'AI Operating Model',
    'adoption velocity',
    'revenue expansion',
    'IA governada',
    'SADA ServiceNow',
    'ServiceNow AI-Driven Architecture',
    'AI Delivery Acceleration',
    'Commercial Value Architecture',
    'Deterministic AI Systems',
    'Applied AI Architect',
    'AI Control Tower',
    'Action Fabric',
    'Now Assist',
    'AI Agents',
    'AgentOps',
    'LLM inference',
    'LLMOps',
    'Workflow Data Fabric',
    'Service Graph',
    'CSDM',
    'CMDB',
    'enterprise AI governance',
    'enterprise workflows',
    'workflow automation',
    'pierrondi.dev',
  ],
  authors: [{ name: 'Paulo Pierrondi', url: SITE_URL }],
  creator: 'Paulo Pierrondi',
  publisher: 'Paulo Pierrondi',
  category: 'Technology',
  applicationName: 'pierrondi.dev',
  metadataBase: new URL(SITE_URL),
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Paulo Pierrondi — Onde IA vira operação com evidência',
    description:
      'Operating model de IA, AgentOps e sistemas com trilha de evidência — enterprise FSI na ServiceNow e produtos públicos.',
    url: '/',
    siteName: 'pierrondi.dev',
    type: 'website',
    locale: 'pt_BR',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'Paulo Pierrondi - ServiceNow e IA governada' }],
  },
  twitter: {
    // No static title here: Next derives twitter:title per route from each
    // page's resolved title, so product/portfolio shares get page-specific
    // cards instead of leaking the homepage's generic enterprise title.
    card: 'summary_large_image',
    description: 'Sistemas multi-agente, AgentOps, automação, apps e frameworks — com liderança de contas enterprise na ServiceNow.',
    images: ['/og'],
  },
  alternates: {
    canonical: '/',
    languages: {
      'pt-BR': '/',
      'en-US': '/en',
      'x-default': '/',
    },
    types: {
      'application/rss+xml': `${SITE_URL}/feed.xml`,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const rootViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function SiteRootDocument({ children, lang }: { children: React.ReactNode; lang: 'pt-BR' | 'en-US' }) {
  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      {/* Both App Router root layouts render this shared server document. */}
      {/* eslint-disable-next-line @next/next/no-head-element -- This is the App Router root document, not a Pages Router component. */}
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
        />
        <script
          id="ga4-init"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('consent', 'default', {
                ad_storage: 'denied',
                analytics_storage: 'denied',
                wait_for_update: 500
              });
              gtag('js', new Date());
              gtag('config', '${GA4_MEASUREMENT_ID}', { anonymize_ip: true, send_page_view: false });
            `,
          }}
        />
        {plausibleDomain && (
          <>
            <Script
              strategy="afterInteractive"
              defer
              data-domain={plausibleDomain}
              src="https://plausible.io/js/script.tagged-events.outbound-links.js"
            />
            <Script id="plausible-init" strategy="afterInteractive">
              {`window.plausible = window.plausible || function() { (window.plausible.q = window.plausible.q || []).push(arguments) }`}
            </Script>
          </>
        )}
      </head>
      <body className={`${body.className} antialiased`}>
        <DocumentLangSync />
        <SiteJsonLdWrapper />
        <HomeBackground />
        <SiteNav />
        <LanguageSwitcher />
        <GoogleAnalytics measurementId={GA4_MEASUREMENT_ID} />
        <Ga4ConversionListener />
        {children}
        <SiteFooter />
        <CookieBanner />
      </body>
    </html>
  )
}
