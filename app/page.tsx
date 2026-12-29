import type { Metadata } from 'next'
import HomePage from '@/components/HomePage'

export const metadata: Metadata = {
  title: 'TSdruk — Serwis Drukarek | Naprawa HP, Canon, Brother, Epson',
  description:
    'Profesjonalny serwis drukarek na Podkarpaciu. Naprawa drukarek atramentowych i laserowych HP, Canon, Brother, Epson i innych. Bezpłatna diagnostyka, wycena przed naprawą, gwarancja. Krzemienicy koło Łańcuta.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'TSdruk — Serwis Drukarek | Naprawa HP, Canon, Brother, Epson',
    description:
      'Naprawa i serwis drukarek atramentowych, laserowych i wielofunkcyjnych. Diagnostyka, czyszczenie głowic, wymiana bębna i tonera. Szybko i solidnie.',
    url: '/',
    siteName: 'TSdruk',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'TSdruk — Serwis Drukarek',
      },
    ],
    locale: 'pl_PL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TSdruk — Serwis Drukarek',
    description:
      'Naprawa drukarek HP, Canon, Brother, Epson i innych. Diagnostyka, czyszczenie głowic, wymiana bębna i tonera.',
    images: ['/og-image.jpg'],
  },
}

export default function Page() {
  return <HomePage />
}
