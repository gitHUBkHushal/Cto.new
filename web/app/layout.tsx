import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

export const metadata: Metadata = {
  title: {
    default: 'CTO.new - Engineering Leadership Platform',
    template: '%s | CTO.new'
  },
  description: 'Modern platform for engineering leadership, team management, and technical strategy. Empowering CTOs and engineering leaders to build better teams and drive technical excellence.',
  keywords: ['CTO', 'engineering', 'leadership', 'technology', 'management', 'team management', 'technical strategy'],
  authors: [{ name: 'CTO.new Team' }],
  creator: 'CTO.new',
  publisher: 'CTO.new',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://cto.new'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://cto.new',
    title: 'CTO.new - Engineering Leadership Platform',
    description: 'Modern platform for engineering leadership, team management, and technical strategy. Empowering CTOs and engineering leaders to build better teams and drive technical excellence.',
    siteName: 'CTO.new',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CTO.new - Engineering Leadership Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CTO.new - Engineering Leadership Platform',
    description: 'Modern platform for engineering leadership, team management, and technical strategy.',
    creator: '@ctonew',
    images: ['/og-image.jpg'],
  },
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
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#2563eb',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#2563eb" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        <a href="#main-content" className="skip-to-main">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}