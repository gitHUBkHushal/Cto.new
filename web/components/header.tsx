import Link from 'next/link'
import Image from 'next/image'
import { Navigation } from './navigation'

export function Header() {
  return (
    <header className="border-b border-border-primary bg-background-primary">
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <Image 
              src="/brand/logos/logo.svg" 
              alt="CTO.new Logo" 
              width={120} 
              height={32}
              className="h-8 w-auto"
            />
          </Link>
          
          <Navigation />
          
          <div className="flex items-center space-x-4">
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand shadow-sm transition-colors hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}