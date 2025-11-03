'use client';

interface FeaturesProps {
  onFeatureClick: (feature: string) => void;
}

export function Features({ onFeatureClick }: FeaturesProps) {
  const features = [
    {
      title: 'Dynamic Metadata',
      description: 'Automatic generation of meta tags, Open Graph, and Twitter Card data for optimal social sharing.',
      icon: '🏷️',
      details: ['generateMetadata', 'Open Graph', 'Twitter Cards', 'JSON-LD']
    },
    {
      title: 'Performance Monitoring',
      description: 'Lighthouse CI integration with automated performance budgets and regression detection.',
      icon: '⚡',
      details: ['Lighthouse CI', 'Performance Budgets', 'Automated Checks', 'CI/CD Integration']
    },
    {
      title: 'Analytics Integration',
      description: 'Configurable analytics with PostHog and Plausible support via environment variables.',
      icon: '📊',
      details: ['PostHog', 'Plausible', 'Event Tracking', 'Privacy-focused']
    },
    {
      title: 'SEO Optimization',
      description: 'Sitemap.xml and robots.txt generation with structured data for search engines.',
      icon: '🔍',
      details: ['Sitemap.xml', 'Robots.txt', 'Structured Data', 'Schema.org']
    },
    {
      title: 'Image Optimization',
      description: 'Next.js Image component with WebP/AVIF support and responsive loading.',
      icon: '🖼️',
      details: ['WebP/AVIF', 'Lazy Loading', 'Responsive', 'CDN Ready']
    },
    {
      title: 'Font Optimization',
      description: 'Self-hosted fonts with strategic loading for optimal performance.',
      icon: '🔤',
      details: ['next/font', 'Display Swap', 'Preloading', 'Critical CSS']
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Built for Performance & SEO
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every aspect optimized for search engines, user experience, and development productivity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => onFeatureClick(feature.title)}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {feature.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {feature.details.map((detail, detailIndex) => (
                  <span
                    key={detailIndex}
                    className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                  >
                    {detail}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-white px-6 py-3 rounded-full shadow-lg">
            <span className="text-green-600 font-semibold">✅ Production Ready</span>
            <span className="text-gray-400">•</span>
            <span className="text-blue-600 font-semibold">🚀 High Performance</span>
            <span className="text-gray-400">•</span>
            <span className="text-purple-600 font-semibold">📈 Analytics Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
}