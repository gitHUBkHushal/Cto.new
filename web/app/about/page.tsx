import { Layout } from '@/components/layout'
import { Button } from '@/components/button'
import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about CTO.new and our mission to empower engineering leaders worldwide.',
}

export default function AboutPage() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
              About CTO.new
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-text-secondary mb-8 leading-relaxed">
                We&apos;re on a mission to empower engineering leaders with the tools, insights, 
                and community they need to build exceptional teams and products.
              </p>
              
              <h2 className="text-2xl font-semibold text-text-primary mt-12 mb-6">
                Our Story
              </h2>
              <p className="text-text-secondary mb-6 leading-relaxed">
                Founded in 2024 by experienced engineering leaders, CTO.new was born from the 
                challenges we faced managing growing technical teams. We understood the complexity 
                of balancing technical excellence with team management, strategic planning with 
                day-to-day operations.
              </p>
              <p className="text-text-secondary mb-8 leading-relaxed">
                After decades of combined experience leading engineering organizations at 
                companies ranging from startups to Fortune 500s, we decided to build the platform 
                we wished we had throughout our careers.
              </p>
              
              <h2 className="text-2xl font-semibold text-text-primary mt-12 mb-6">
                Our Mission
              </h2>
              <p className="text-text-secondary mb-8 leading-relaxed">
                To democratize engineering leadership excellence by providing accessible,
                powerful tools that help CTOs and engineering leaders make data-driven decisions,
                build high-performing teams, and drive technical innovation.
              </p>
              
              <h2 className="text-2xl font-semibold text-text-primary mt-12 mb-6">
                Our Values
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="card p-6">
                  <h3 className="text-xl font-semibold text-text-primary mb-3">
                    Technical Excellence
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    We believe in the power of great engineering and the importance of 
                    maintaining high technical standards.
                  </p>
                </div>
                
                <div className="card p-6">
                  <h3 className="text-xl font-semibold text-text-primary mb-3">
                    People-First Leadership
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    Great technology is built by great people. We prioritize team health, 
                    growth, and satisfaction.
                  </p>
                </div>
                
                <div className="card p-6">
                  <h3 className="text-xl font-semibold text-text-primary mb-3">
                    Data-Driven Decisions
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    We provide the insights and metrics needed to make informed leadership decisions.
                  </p>
                </div>
                
                <div className="card p-6">
                  <h3 className="text-xl font-semibold text-text-primary mb-3">
                    Continuous Learning
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    Technology and leadership evolve constantly. We&apos;re committed to continuous improvement.
                  </p>
                </div>
              </div>
              
              <h2 className="text-2xl font-semibold text-text-primary mt-12 mb-6">
                Join Our Community
              </h2>
              <p className="text-text-secondary mb-8 leading-relaxed">
                We&apos;re building more than just a platform—we&apos;re creating a community of engineering
                leaders who support, learn from, and inspire each other. Whether you&apos;re a first-time
                CTO or a seasoned engineering leader, you&apos;ll find valuable resources and connections here.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-12">
                <Button asChild variant="brand">
                  <Link href="/contact">Get Started</Link>
                </Button>
                <Button asChild variant="brand-outline">
                  <Link href="/blog">Read Our Blog</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}