import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Kaltek - Logiciels sur mesure & Intelligence Artificielle',
    template: '%s | Kaltek',
  },
  description: 'Kaltek développe des logiciels sur mesure et intègre l\'intelligence artificielle pour aider les entreprises à automatiser leurs opérations et accélérer leur croissance.',
  keywords: ['logiciel sur mesure', 'intelligence artificielle', 'automatisation', 'développement logiciel', 'IA', 'Kaltek'],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://kaltek.com',
    siteName: 'Kaltek',
    title: 'Kaltek - Logiciels sur mesure & Intelligence Artificielle',
    description: 'Développement de logiciels sur mesure et intégration d\'IA pour l\'automatisation des processus métiers.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kaltek - Automatiser. Innover. Progresser.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kaltek - Logiciels sur mesure & Intelligence Artificielle',
    description: 'Développement de logiciels sur mesure et intégration d\'IA pour l\'automatisation des processus métiers.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Kaltek',
              url: 'https://kaltek.com',
              logo: 'https://kaltek.com/images/logo.png',
              description: 'Agence technologique spécialisée dans le développement de logiciels sur mesure et l\'intégration d\'intelligence artificielle.',
              sameAs: [
                'https://linkedin.com/company/kaltek',
                'https://facebook.com/kaltek',
                'https://instagram.com/kaltek',
              ],
            }),
          }}
        />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
