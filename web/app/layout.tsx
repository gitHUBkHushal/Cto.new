import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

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
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}