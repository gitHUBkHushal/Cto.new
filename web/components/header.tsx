import Link from 'next/link'
import { Navigation } from './navigation'

export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">CTO.new</span>
          </Link>
          
          <Navigation />
          
          <div className="flex items-center space-x-4">
            <Link 
              href="/contact" 
              className="btn btn-primary"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}