import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { OptimizedImage } from '@/components/ui/image'
import { Metadata } from 'next'
import { Target, Users, Lightbulb, BookOpen, ArrowRight, Award, TrendingUp } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about CTO.new and our mission to empower engineering leaders worldwide with data-driven insights and modern leadership tools.',
}

const values = [
  {
    icon: <Award className="w-8 h-8" />,
    title: 'Technical Excellence',
    description: 'We believe in the power of great engineering and the importance of maintaining high technical standards in everything we build.'
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'People-First Leadership',
    description: 'Great technology is built by great people. We prioritize team health, growth, and satisfaction above all else.'
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: 'Data-Driven Decisions',
    description: 'We provide the insights and metrics needed to make informed leadership decisions that drive real results.'
  },
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: 'Continuous Learning',
    description: 'Technology and leadership evolve constantly. We\'re committed to continuous improvement and adaptation.'
  }
]

const stats = [
  { label: 'Engineering Teams', value: '500+', icon: <Users className="w-6 h-6" /> },
  { label: 'Countries', value: '45+', icon: <TrendingUp className="w-6 h-6" /> },
  { label: 'Customer Satisfaction', value: '99%', icon: <Award className="w-6 h-6" /> },
  { label: 'Years Experience', value: '50+', icon: <Lightbulb className="w-6 h-6" /> }
]

export default function AboutPage() {
  return (
    <Layout>
      <main id="main-content">
        {/* Hero Section */}
        <section className="section bg-gradient-to-br from-primary-50 to-white">
          <div className="container-narrow">
            <div className="text-center space-y-6">
              <h1 className="heading-1 text-balance">
                About CTO.new
              </h1>
              <p className="text-large text-gray-600 text-pretty max-w-2xl mx-auto">
                We&apos;re on a mission to empower engineering leaders with the tools, insights, 
                and community they need to build exceptional teams and products.
              </p>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-primary-600">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="section">
          <div className="container-narrow">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="heading-3">Our Story</h2>
                <div className="space-y-4 text-gray-600">
                  <p className="text-body">
                    Founded in 2024 by experienced engineering leaders, CTO.new was born from the 
                    challenges we faced managing growing technical teams. We understood the complexity 
                    of balancing technical excellence with team management, strategic planning with 
                    day-to-day operations.
                  </p>
                  <p className="text-body">
                    After decades of combined experience leading engineering organizations at 
                    companies ranging from startups to Fortune 500s, we decided to build the platform 
                    we wished we had throughout our careers.
                  </p>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl flex items-center justify-center">
                  <div className="text-6xl text-primary-600">
                    <Lightbulb className="w-24 h-24" />
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-200 rounded-full opacity-20 blur-xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-300 rounded-full opacity-20 blur-xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="section bg-gray-50">
          <div className="container-narrow text-center">
            <h2 className="heading-3 mb-8">Our Mission</h2>
            <p className="text-large text-gray-600 max-w-3xl mx-auto mb-12">
              To democratize engineering leadership excellence by providing accessible,
              powerful tools that help CTOs and engineering leaders make data-driven decisions,
              build high-performing teams, and drive technical innovation.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center border-0 shadow-lg card-hover">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary-600">
                    <Target className="w-8 h-8" />
                  </div>
                  <h3 className="heading-6 mb-3">Empower Leaders</h3>
                  <p className="text-gray-600">
                    Give engineering leaders the confidence and tools to make strategic decisions
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center border-0 shadow-lg card-hover">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-success-600">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <h3 className="heading-6 mb-3">Drive Growth</h3>
                  <p className="text-gray-600">
                    Help teams scale efficiently while maintaining quality and innovation
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center border-0 shadow-lg card-hover">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-warning-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-warning-600">
                    <Users className="w-8 h-8" />
                  </div>
                  <h3 className="heading-6 mb-3">Build Community</h3>
                  <p className="text-gray-600">
                    Create a network of engineering leaders supporting each other&apos;s success
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="heading-3 mb-6">Our Values</h2>
              <p className="text-large text-gray-600">
                The principles that guide everything we do and every decision we make
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {values.map((value, index) => (
                <Card key={index} className="border-0 shadow-lg card-hover">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6 text-primary-600">
                      {value.icon}
                    </div>
                    <h3 className="heading-5 mb-4">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section bg-primary-600">
          <div className="container-narrow text-center">
            <h2 className="heading-3 text-white mb-6">
              Join Our Community
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              We&apos;re building more than just a platform—we&apos;re creating a community of engineering
              leaders who support, learn from, and inspire each other. Whether you&apos;re a first-time
              CTO or a seasoned engineering leader, you&apos;ll find valuable resources and connections here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <a href="/contact">
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                <a href="/blog">
                  Read Our Blog
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  )
}