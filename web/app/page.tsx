import { Layout } from '@/components/layout'
import { OptimizedImage } from '@/components/optimized-image'
import { LazyHydration } from '@/components/lazy-hydration'
import Link from 'next/link'

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-50 to-white overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src="/images/hero-bg.jpg"
            alt="Hero background"
            fill
            className="object-cover opacity-10"
            priority
            sizes="100vw"
          />
        </div>
        <div className="relative container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <OptimizedImage
                src="/images/hero-illustration.svg"
                alt="Engineering Leadership Illustration"
                width={400}
                height={300}
                className="mx-auto"
                priority
                sizes="(max-width: 640px) 300px, 400px"
              />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Engineering Leadership
              <span className="text-primary-600"> Reimagined</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Modern platform for CTOs and engineering leaders to build better teams, 
              optimize processes, and drive technical excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn btn-primary text-lg px-8 py-3">
                Get Started
              </Link>
              <Link href="/about" className="btn btn-outline text-lg px-8 py-3">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <LazyHydration fallback={
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-16">
              <div className="h-12 bg-gray-200 rounded-lg w-64 mx-auto mb-4 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded-lg w-96 mx-auto animate-pulse" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card p-8 text-center">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg mx-auto mb-4 animate-pulse" />
                  <div className="h-6 bg-gray-200 rounded-lg w-32 mx-auto mb-3 animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded-lg w-full mb-2 animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded-lg w-3/4 mx-auto animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </section>
      }>
        {/* Features Section */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Built for Modern Engineering Teams
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive tools and insights to accelerate your engineering leadership journey.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card p-8 text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 text-xl">📊</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Team Analytics
                </h3>
                <p className="text-gray-600">
                  Real-time insights into team performance, velocity, and productivity metrics.
                </p>
              </div>
              
              <div className="card p-8 text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 text-xl">🚀</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Technical Strategy
                </h3>
                <p className="text-gray-600">
                  Frameworks and tools for strategic technology planning and architecture decisions.
                </p>
              </div>
              
              <div className="card p-8 text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 text-xl">👥</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Talent Management
                </h3>
                <p className="text-gray-600">
                  Streamline hiring, onboarding, and career development for your technical team.
                </p>
              </div>
            </div>
          </div>
        </section>
      </LazyHydration>

      <LazyHydration fallback={
        <section className="py-20 bg-primary-600">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <div className="h-10 bg-white/20 rounded-lg w-3/4 mx-auto mb-4 animate-pulse" />
              <div className="h-6 bg-white/20 rounded-lg w-2/3 mx-auto mb-8 animate-pulse" />
              <div className="h-12 bg-white/20 rounded-lg w-48 mx-auto animate-pulse" />
            </div>
          </div>
        </section>
      }>
        {/* CTA Section */}
        <section className="py-20 bg-primary-600">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Engineering Leadership?
              </h2>
              <p className="text-xl text-primary-100 mb-8">
                Join hundreds of CTOs and engineering leaders already using CTO.new.
              </p>
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center rounded-md bg-white text-primary-600 px-8 py-3 text-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </section>
      </LazyHydration>
    </Layout>
  )
}