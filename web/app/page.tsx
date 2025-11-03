import { Layout } from '@/components/layout'
import Link from 'next/link'

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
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
    </Layout>
  )
}