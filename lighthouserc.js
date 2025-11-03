module.exports = {
  ci: {
    collect: {
      url: [
        process.env.LHCI_URL || 'http://localhost:3000',
        `${process.env.LHCI_URL || 'http://localhost:3000'}/about`,
        `${process.env.LHCI_URL || 'http://localhost:3000'}/contact`,
      ],
      startServerCommand: 'pnpm build && pnpm start',
      startServerReadyPattern: 'ready on',
      startServerReadyTimeout: 30000,
      settings: {
        chromeFlags: '--no-sandbox --headless',
        throttling: {
          rttMs: 40,
          throughputKbps: 10240,
          cpuSlowdownMultiplier: 1,
          requestLatencyMs: 0,
          downloadThroughputKbps: 0,
          uploadThroughputKbps: 0,
        },
        budgets: [
          {
            path: '/*.{js,css,html}',
            resourceSizes: [
              {
                resourceType: 'script',
                budget: 250000, // 250KB
              },
              {
                resourceType: 'stylesheet',
                budget: 50000, // 50KB
              },
              {
                resourceType: 'document',
                budget: 15000, // 15KB
              },
              {
                resourceType: 'total',
                budget: 500000, // 500KB
              },
            ],
            timingBudgets: [
              {
                metric: 'interactive',
                budget: 3000, // 3 seconds
              },
              {
                metric: 'first-contentful-paint',
                budget: 1500, // 1.5 seconds
              },
              {
                metric: 'largest-contentful-paint',
                budget: 2500, // 2.5 seconds
              },
            ],
          },
        ],
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: parseFloat(process.env.LHCI_MIN_PERFORMANCE_SCORE || '0.9') }],
        'categories:accessibility': ['error', { minScore: parseFloat(process.env.LHCI_MIN_ACCESSIBILITY_SCORE || '0.95') }],
        'categories:best-practices': ['error', { minScore: parseFloat(process.env.LHCI_MIN_BEST_PRACTICES_SCORE || '0.9') }],
        'categories:seo': ['error', { minScore: parseFloat(process.env.LHCI_MIN_SEO_SCORE || '0.9') }],
        'categories:pwa': 'off',
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};