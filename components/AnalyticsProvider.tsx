'use client';

import { useEffect } from 'react';
import { useAnalytics } from '@/hooks/useAnalytics';

interface AnalyticsProviderProps {
  children: React.ReactNode;
}

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  const { pageView } = useAnalytics();

  useEffect(() => {
    // Track page view on mount and route changes
    pageView(window.location.pathname + window.location.search);
  }, [pageView]);

  return <>{children}</>;
}