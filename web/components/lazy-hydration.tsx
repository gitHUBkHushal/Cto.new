'use client'

import { useEffect, useState } from 'react'

interface LazyHydrationProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  rootMargin?: string
}

export function LazyHydration({ 
  children, 
  fallback = null,
  rootMargin = '200px'
}: LazyHydrationProps) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasHydrated, setHasHydrated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasHydrated) {
          setIsIntersecting(true)
          setHasHydrated(true)
        }
      },
      { rootMargin }
    )

    const element = document.getElementById('lazy-hydration-trigger')
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [hasHydrated, rootMargin])

  return (
    <>
      <div id="lazy-hydration-trigger" className="absolute -top-10 left-0 right-0 h-0" />
      {isIntersecting ? children : fallback}
    </>
  )
}