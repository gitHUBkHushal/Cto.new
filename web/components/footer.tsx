import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="border-t border-border-primary bg-background-secondary">
      <div className="container">
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex items-center space-x-3 mb-4">
                <Image 
                  src="/brand/logos/logo.svg" 
                  alt="CTO.new Logo" 
                  width={120} 
                  height={32}
                  className="h-8 w-auto"
                />
              </Link>
              <p className="text-text-secondary max-w-md leading-relaxed">
                Modern platform for engineering leadership, team management, and technical strategy.
                Empowering CTOs and engineering leaders to build better teams and products.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-4">Product</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/features" className="text-text-secondary hover:text-primary-600 transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-text-secondary hover:text-primary-600 transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/integrations" className="text-text-secondary hover:text-primary-600 transition-colors">
                    Integrations
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-text-secondary hover:text-primary-600 transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-text-secondary hover:text-primary-600 transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-text-secondary hover:text-primary-600 transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-text-secondary hover:text-primary-600 transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-border-primary">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-text-tertiary text-sm">
                © 2024 CTO.new. All rights reserved.
              </p>
              <div className="flex items-center space-x-6 mt-4 md:mt-0">
                <Link href="/privacy" className="text-text-tertiary hover:text-primary-600 text-sm transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-text-tertiary hover:text-primary-600 text-sm transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}