import { Inter, JetBrains_Mono } from 'next/font/google'
import localFont from 'next/font/local'

// Try to load local fonts first, fallback to Google Fonts
const interLocal = localFont({
  src: [
    {
      path: './fonts/inter/inter-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/inter/inter-medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/inter/inter-semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: './fonts/inter/inter-bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
  preload: true,
})

const interGoogle = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

const jetBrainsMonoLocal = localFont({
  src: [
    {
      path: './fonts/jetbrains-mono/jetbrains-mono-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/jetbrains-mono/jetbrains-mono-medium.woff2',
      weight: '500',
      style: 'normal',
    },
  ],
  variable: '--font-mono',
  display: 'swap',
  fallback: ['monospace'],
  preload: false, // Mono fonts are less critical
})

const jetBrainsMonoGoogle = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  fallback: ['monospace'],
})

// Use local fonts if available, otherwise fallback to Google Fonts
export const inter = interLocal.src ? interLocal : interGoogle
export const jetBrainsMono = jetBrainsMonoLocal.src ? jetBrainsMonoLocal : jetBrainsMonoGoogle