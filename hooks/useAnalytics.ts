'use client';

import { useEffect } from 'react';
import posthog from 'posthog-js';
import { analyticsConfig } from '@/lib/analytics';

let posthogInitialized = false;
let plausibleInitialized = false;

export const useAnalytics = () => {
  useEffect(() => {
    // Initialize PostHog
    if (analyticsConfig.posthog && !posthogInitialized) {
      posthog.init(analyticsConfig.posthog.apiKey, {
        api_host: analyticsConfig.posthog.host,
        persistence: 'localStorage',
        autocapture: true,
        capture_pageview: true,
      });
      posthogInitialized = true;
    }

    // Initialize Plausible (script injection)
    if (analyticsConfig.plausible && !plausibleInitialized && typeof window !== 'undefined') {
      const script = document.createElement('script');
      script.defer = true;
      script.dataset.domain = analyticsConfig.plausible.domain;
      script.src = `${analyticsConfig.plausible.apiUrl}/js/plausible.js`;
      document.head.appendChild(script);
      plausibleInitialized = true;
    }
  }, []);

  const trackEvent = (eventName: string, properties?: Record<string, any>) => {
    if (analyticsConfig.posthog && posthogInitialized) {
      posthog.capture(eventName, properties);
    }
    
    if (analyticsConfig.plausible && plausibleInitialized && typeof window !== 'undefined' && (window as any).plausible) {
      (window as any).plausible(eventName, { props: properties });
    }
  };

  const identify = (userId: string, traits?: Record<string, any>) => {
    if (analyticsConfig.posthog && posthogInitialized) {
      posthog.identify(userId, traits);
    }
    // Plausible doesn't have explicit identify method
  };

  const pageView = (url?: string) => {
    if (analyticsConfig.posthog && posthogInitialized) {
      posthog.capture('$pageview', { $current_url: url });
    }
    
    // Plausible automatically tracks pageviews
  };

  return {
    trackEvent,
    identify,
    pageView,
  };
};