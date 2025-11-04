import { Layout } from '@/components/layout'
import { Button } from '@/components/button'
import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-background-primary">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6 leading-tight">
              Engineering Leadership
              <span className="text-primary-600"> Reimagined</span>
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
              Modern platform for CTOs and engineering leaders to build better teams, 
              optimize processes, and drive technical excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-3">
                <Link href="/contact">Get Started</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-3">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Built for Modern Engineering Teams
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Comprehensive tools and insights to accelerate your engineering leadership journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-lg border border-border-primary bg-background-secondary p-8 text-center shadow-sm">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 text-xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                Team Analytics
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Real-time insights into team performance, velocity, and productivity metrics.
              </p>
            </div>
            
            <div className="rounded-lg border border-border-primary bg-background-secondary p-8 text-center shadow-sm">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 text-xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                Technical Strategy
              </h3>
              <p className="text-text-secondary leading-relaxed">
                Frameworks and tools for strategic technology planning and architecture decisions.
              </p>
            </div>
            
            <div className="rounded-lg border border-border-primary bg-background-secondary p-8 text-center shadow-sm">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 text-xl">👥</span>
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                Talent Management
              </h3>
              <p className="text-text-secondary leading-relaxed">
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
            <h2 className="text-3xl md:text-4xl font-bold text-text-inverse mb-4">
              Ready to Transform Your Engineering Leadership?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Join hundreds of CTOs and engineering leaders already using CTO.new.
            </p>
            <Button asChild variant="secondary" size="lg" className="text-lg px-8 py-3">
              <Link href="/contact">Start Free Trial</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  )
}