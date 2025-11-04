import { Layout } from '@/components/layout'
import { HeroSection } from '@/components/hero-section'
import { FeatureGrid } from '@/components/feature-grid'
import { Testimonials } from '@/components/testimonials'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { BarChart3, Rocket, Users, ArrowRight, CheckCircle, Star } from 'lucide-react'

const features = [
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: 'Team Analytics',
    description: 'Real-time insights into team performance, velocity, and productivity metrics with advanced visualization and reporting.'
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: 'Technical Strategy',
    description: 'Frameworks and tools for strategic technology planning, architecture decisions, and roadmap development.'
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Talent Management',
    description: 'Streamline hiring, onboarding, and career development for your technical team with data-driven insights.'
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    title: 'Quality Assurance',
    description: 'Comprehensive testing frameworks and quality metrics to ensure code excellence and reliability.'
  },
  {
    icon: <Star className="w-8 h-8" />,
    title: 'Performance Monitoring',
    description: 'Advanced monitoring and alerting systems to keep your applications running at peak performance.'
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: 'Resource Planning',
    description: 'Optimize resource allocation and budget planning with intelligent forecasting and capacity management.'
  }
]

const testimonials = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'TechCorp',
    avatar: '/avatars/sarah-chen.jpg',
    content: 'CTO.new transformed how we manage our engineering organization. The insights and analytics have been invaluable for scaling our team effectively.',
    rating: 5
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    role: 'VP of Engineering',
    company: 'StartupXYZ',
    avatar: '/avatars/michael-rodriguez.jpg',
    content: 'The platform helped us implement data-driven decisions across our entire engineering department. Highly recommended for any growing tech company.',
    rating: 5
  },
  {
    id: '3',
    name: 'Emily Johnson',
    role: 'Engineering Director',
    company: 'Enterprise Inc',
    avatar: '/avatars/emily-johnson.jpg',
    content: 'Finally, a tool that understands the challenges of engineering leadership. The strategic planning features alone are worth the investment.',
    rating: 5
  }
]

export default function HomePage() {
  return (
    <Layout>
      <main id="main-content">
        {/* Hero Section */}
        <HeroSection
          title="Engineering Leadership Reimagined"
          subtitle="Trusted by 500+ Engineering Teams"
          description="Modern platform for CTOs and engineering leaders to build better teams, optimize processes, and drive technical excellence through data-driven insights."
          primaryCta={{
            text: 'Start Free Trial',
            href: '/contact'
          }}
          secondaryCta={{
            text: 'Watch Demo',
            href: '#demo'
          }}
          showStats={true}
        />

        {/* Features Section */}
        <section className="section bg-gray-50">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="heading-2 mb-6">
                Built for Modern Engineering Teams
              </h2>
              <p className="text-large text-gray-600">
                Comprehensive tools and insights to accelerate your engineering leadership journey 
                and scale your organization with confidence.
              </p>
            </div>
            
            <FeatureGrid 
              features={features} 
              columns={3}
              className="mb-16"
            />

            {/* Additional Features Highlight */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="heading-4 mb-6">
                  Everything you need to lead with confidence
                </h3>
                <div className="space-y-4">
                  {[
                    'Real-time team performance metrics and insights',
                    'Advanced technical roadmap planning tools',
                    'AI-powered resource optimization recommendations',
                    'Comprehensive talent development frameworks',
                    'Integration with all major development tools',
                    '24/7 expert support and coaching'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-success-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Button asChild size="lg">
                    <a href="/services">
                      Explore All Features
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
              
              <Card className="border-0 shadow-xl">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary-600 mb-2">4.9/5</div>
                      <div className="flex justify-center mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600">Based on 500+ reviews</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900">500+</div>
                        <div className="text-sm text-gray-600">Engineering Teams</div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900">99.9%</div>
                        <div className="text-sm text-gray-600">Uptime SLA</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="section">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="heading-2 mb-6">
                Trusted by Engineering Leaders Worldwide
              </h2>
              <p className="text-large text-gray-600">
                See what CTOs and engineering leaders are saying about their experience with CTO.new
              </p>
            </div>
            
            <Testimonials testimonials={testimonials} />
          </div>
        </section>

        {/* CTA Section */}
        <section className="section bg-primary-600">
          <div className="container-narrow text-center">
            <h2 className="heading-2 text-white mb-6">
              Ready to Transform Your Engineering Leadership?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of CTOs and engineering leaders already using CTO.new to build 
              high-performing teams and drive technical innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="xl" variant="secondary">
                <a href="/contact">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button asChild size="xl" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                <a href="/about">
                  Learn More
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  )
}