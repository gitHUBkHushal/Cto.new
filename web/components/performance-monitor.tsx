'use client'

import { useEffect } from 'react'

export function PerformanceMonitor() {
  useEffect(() => {
    // Only run in production and if browser supports PerformanceObserver
    if (typeof window === 'undefined' || process.env.NODE_ENV !== 'production') {
      return
    }

    // Core Web Vitals monitoring
    const reportWebVitals = (metric: any) => {
      // Send to analytics service
      if (window.gtag) {
        window.gtag('event', metric.name, {
          event_category: 'Web Vitals',
          event_label: metric.id,
          value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
          non_interaction: true,
        })
      }

      // Log to console in development
      console.log(`[Web Vitals] ${metric.name}:`, metric.value, metric)
    }

    // Performance Observer for LCP
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const lastEntry = entries[entries.length - 1]
        
        if (lastEntry) {
          reportWebVitals({
            name: 'LCP',
            value: lastEntry.startTime,
            id: `lcp-${Date.now()}`,
          })
        }
      })
      
      observer.observe({ entryTypes: ['largest-contentful-paint'] })
    }

    // Performance Observer for CLS
    if ('PerformanceObserver' in window) {
      let clsValue = 0
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const layoutShiftEntry = entry as any
          if (!layoutShiftEntry.hadRecentInput) {
            clsValue += layoutShiftEntry.value
          }
        }
        
        reportWebVitals({
          name: 'CLS',
          value: clsValue,
          id: `cls-${Date.now()}`,
        })
      })
      
      observer.observe({ entryTypes: ['layout-shift'] })
    }

    // Performance Observer for FID
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const performanceEntry = entry as any
          reportWebVitals({
            name: 'FID',
            value: performanceEntry.processingStart - performanceEntry.startTime,
            id: `fid-${Date.now()}`,
          })
        }
      })
      
      observer.observe({ entryTypes: ['first-input'] })
    }

    // Performance Observer for INP (if supported)
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const performanceEntry = entry as any
          reportWebVitals({
            name: 'INP',
            value: performanceEntry.duration,
            id: `inp-${Date.now()}`,
          })
        }
      })
      
      try {
        observer.observe({ entryTypes: ['interaction-to-next-paint'] })
      } catch (e) {
        // INP not supported in this browser
      }
    }

    // Cleanup
    return () => {
      // Disconnect observers if needed
    }
  }, [])

  return null
}

// Extend Window interface for gtag
declare global {
  interface Window {
    gtag?: (...args: any[]) => void
  }
}