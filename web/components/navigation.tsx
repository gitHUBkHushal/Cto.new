'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
]

interface NavigationProps {
  mobile?: boolean
  onClose?: () => void
}

export function Navigation({ mobile = false, onClose }: NavigationProps) {
  const pathname = usePathname()

  const handleLinkClick = () => {
    if (mobile && onClose) {
      onClose()
    }
  }

  const linkClasses = (isActive: boolean) =>
    cn(
      'font-medium transition-colors duration-200 relative group',
      mobile
        ? 'block w-full text-left px-4 py-3 text-base rounded-lg hover:bg-gray-50'
        : 'text-sm',
      isActive
        ? mobile
          ? 'text-primary-600 bg-primary-50'
          : 'text-primary-600'
        : 'text-gray-600 hover:text-primary-600'
    )

  return (
    <nav 
      className={cn(
        mobile ? 'space-y-1' : 'flex items-center space-x-8'
      )}
      aria-label={mobile ? 'Mobile navigation' : 'Main navigation'}
    >
      {navItems.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={handleLinkClick}
            className={linkClasses(isActive)}
            aria-current={isActive ? 'page' : undefined}
          >
            {item.label}
            {!mobile && (
              <span className={cn(
                'absolute bottom-0 left-0 w-full h-0.5 bg-primary-600 transform transition-transform duration-200',
                isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              )} />
            )}
          </Link>
        )
      })}
    </nav>
  )
}