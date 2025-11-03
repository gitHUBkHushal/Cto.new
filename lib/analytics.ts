interface AnalyticsConfig {
  posthog?: {
    apiKey: string;
    host: string;
  };
  plausible?: {
    domain: string;
    apiUrl: string;
  };
}

export const analyticsConfig: AnalyticsConfig = {
  posthog: process.env.NEXT_PUBLIC_POSTHOG_API_KEY
    ? {
        apiKey: process.env.NEXT_PUBLIC_POSTHOG_API_KEY,
        host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://app.posthog.com',
      }
    : undefined,
  plausible: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
    ? {
        domain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN,
        apiUrl: process.env.NEXT_PUBLIC_PLAUSIBLE_API_URL || 'https://plausible.io',
      }
    : undefined,
};

export const isAnalyticsEnabled = (): boolean => {
  return !!(analyticsConfig.posthog || analyticsConfig.plausible);
};