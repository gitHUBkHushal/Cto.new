import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { PerformanceMonitor } from '@/components/performance-monitor'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  preload: true,
})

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
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CTO.new - Engineering Leadership Platform',
    description: 'Modern platform for engineering leadership, team management, and technical strategy',
    creator: '@ctonew',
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body className={`${inter.className} font-sans antialiased`}>
        <PerformanceMonitor />
        {children}
      </body>
    </html>
  )
}