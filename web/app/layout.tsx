import type { Metadata } from 'next'
import './globals.css'
import { inter } from '@/lib/fonts'

export const metadata: Metadata = {
  title: {
    default: 'CTO.new - Engineering Leadership Platform',
    template: '%s | CTO.new'
  },
  description: 'Modern platform for engineering leadership, team management, and technical strategy',
  keywords: ['CTO', 'engineering', 'leadership', 'technology', 'management'],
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
    description: 'Modern platform for engineering leadership, team management, and technical strategy',
    siteName: 'CTO.new',
    images: [
      {
        url: '/brand/imagery/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CTO.new - Engineering Leadership Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CTO.new - Engineering Leadership Platform',
    description: 'Modern platform for engineering leadership, team management, and technical strategy',
    creator: '@ctonew',
    images: ['/brand/imagery/twitter-image.jpg'],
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
    icon: [
      { url: '/brand/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/brand/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/favicons/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/brand/favicons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}