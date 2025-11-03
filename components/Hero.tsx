'use client';

import Image from 'next/image';
import Link from 'next/link';

interface HeroProps {
  onFeatureClick: (feature: string) => void;
}

export function Hero({ onFeatureClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            SEO Optimized
            <span className="text-blue-600"> Next.js App</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
            High-performance web application with advanced SEO optimization, analytics integration, 
            and automated performance monitoring
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="#features"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              onClick={() => onFeatureClick('view_features')}
            >
              Explore Features
            </Link>
            <Link
              href="/sitemap.xml"
              className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              onClick={() => onFeatureClick('view_sitemap')}
            >
              View Sitemap
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">95+</div>
              <div className="text-gray-600">Lighthouse Score</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
              <div className="text-gray-600">SEO Optimized</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-purple-600 mb-2">Real-time</div>
              <div className="text-gray-600">Analytics</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}