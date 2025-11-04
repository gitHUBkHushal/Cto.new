'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

const navItems = [
  { href: '/', label: 'Home', icon: '/brand/icons/home.svg' },
  { href: '/about', label: 'About', icon: '/brand/icons/about.svg' },
  { href: '/services', label: 'Services', icon: '/brand/icons/services.svg' },
  { href: '/contact', label: 'Contact', icon: '/brand/icons/contact.svg' },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-primary-600 ${
            pathname === item.href
              ? 'text-primary-600'
              : 'text-text-secondary'
          }`}
        >
          <Image 
            src={item.icon} 
            alt={item.label} 
            width={16} 
            height={16}
            className="h-4 w-4"
          />
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  )
}