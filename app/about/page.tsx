import { Metadata } from 'next';
import { generateMetadata } from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'About',
  description: 'Learn more about our SEO-optimized Next.js application and our commitment to performance and accessibility',
  openGraph: {
    title: 'About Us - SEO Optimized App',
    description: 'Discover our mission to create fast, accessible, and SEO-friendly web applications',
    type: 'website',
  },
});

function AboutPageClient() {

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About Our Platform</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-600 mb-8">
              We are dedicated to creating web applications that excel in performance, accessibility, and search engine optimization.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              To build web experiences that are not only beautiful and functional but also fast, accessible, and discoverable by search engines.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Technology Stack</h2>
            <ul className="space-y-2 text-gray-600 mb-6">
              <li>• Next.js 16 for optimal performance and SEO</li>
              <li>• TypeScript for type safety and better developer experience</li>
              <li>• Tailwind CSS for responsive design</li>
              <li>• PostHog and Plausible for privacy-focused analytics</li>
              <li>• Lighthouse CI for continuous performance monitoring</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Our Commitment</h2>
            <p className="text-gray-600 mb-6">
              Every line of code is written with performance and SEO in mind. From optimized images and fonts to 
              automated performance budgets, we ensure your application delivers the best possible user experience.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Performance First</h3>
              <p className="text-gray-600">Optimized for speed with Lighthouse scores above 95</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">SEO Ready</h3>
              <p className="text-gray-600">Built with search engine optimization as a core feature</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Accessible</h3>
              <p className="text-gray-600">WCAG compliant and keyboard navigable</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function AboutPage() {
  return <AboutPageClient />;
}