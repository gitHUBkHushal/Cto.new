import Link from 'next/link'
import { Zap, Twitter, Linkedin, Github } from 'lucide-react'

const footerLinks = {
  product: [
    { href: '/features', label: 'Features' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/integrations', label: 'Integrations' },
    { href: '/security', label: 'Security' },
  ],
  company: [
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/careers', label: 'Careers' },
    { href: '/contact', label: 'Contact' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/cookies', label: 'Cookie Policy' },
  ]
}

const socialLinks = [
  { href: 'https://twitter.com/ctonew', label: 'Twitter', icon: Twitter },
  { href: 'https://linkedin.com/company/ctonew', label: 'LinkedIn', icon: Linkedin },
  { href: 'https://github.com/ctonew', label: 'GitHub', icon: Github },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="container">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <Link 
                href="/" 
                className="flex items-center space-x-3 mb-6 transition-opacity hover:opacity-80"
                aria-label="CTO.new - Home"
              >
                <div className="relative h-10 w-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center shadow-lg">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">CTO.new</span>
              </Link>
              <p className="text-gray-600 leading-relaxed mb-6 max-w-sm">
                Modern platform for engineering leadership, team management, and technical strategy.
                Empowering CTOs and engineering leaders to build better teams and products.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-white border border-gray-300 flex items-center justify-center text-gray-600 hover:text-primary-600 hover:border-primary-300 transition-all duration-200"
                    aria-label={`Follow CTO.new on ${social.label}`}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            {/* Product Links */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
              <nav aria-label="Product navigation">
                <ul className="space-y-3">
                  {footerLinks.product.map((link) => (
                    <li key={link.href}>
                      <Link 
                        href={link.href}
                        className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            
            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
              <nav aria-label="Company navigation">
                <ul className="space-y-3">
                  {footerLinks.company.map((link) => (
                    <li key={link.href}>
                      <Link 
                        href={link.href}
                        className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            
            {/* Legal Links */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Legal</h3>
              <nav aria-label="Legal navigation">
                <ul className="space-y-3">
                  {footerLinks.legal.map((link) => (
                    <li key={link.href}>
                      <Link 
                        href={link.href}
                        className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-600 text-sm">
                © {currentYear} CTO.new. All rights reserved.
              </p>
              <div className="flex items-center space-x-6 text-sm">
                <span className="text-gray-500">Built with ❤️ for engineering leaders</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}