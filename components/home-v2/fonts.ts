import localFont from 'next/font/local'

export const hv2Body = localFont({
  src: '../../app/fonts/inter-latin.woff2',
  variable: '--font-hv2-body',
  display: 'swap',
  weight: '400 700',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
})

export const hv2Display = localFont({
  src: '../../app/fonts/space-grotesk-latin.woff2',
  variable: '--font-hv2-display',
  display: 'swap',
  weight: '500 700',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
})
