import { Layout } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Metadata } from 'next'
import { Target, Zap, Building, GraduationCap, ArrowRight, CheckCircle, Users, TrendingUp } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Comprehensive services for engineering leadership, team optimization, and technical strategy. Transform your engineering organization with expert guidance.',
}

const services = [
  {
    icon: <Target className="w-8 h-8" />,
    title: 'Engineering Leadership Consulting',
    description: 'Strategic guidance for CTOs and VPs of Engineering navigating complex organizational challenges, team scaling, and technical transformation initiatives.',
    features: [
      'Organizational design and team structure optimization',
      'Engineering culture transformation',
      'Technical strategy and roadmap development',
      'Leadership team coaching and development'
    ],
    color: 'primary'
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Team Performance Optimization',
    description: 'Data-driven approach to improving team velocity, quality, and satisfaction through process optimization and tool implementation.',
    features: [
      'Workflow analysis and process improvement',
      'DevOps and CI/CD pipeline optimization',
      'Performance metrics and analytics implementation',
      'Team productivity tool selection and setup'
    ],
    color: 'success'
  },
  {
    icon: <Building className="w-8 h-8" />,
    title: 'Technical Strategy & Architecture',
    description: 'Comprehensive technical planning and architecture design to support business growth and scalability requirements.',
    features: [
      'System architecture design and review',
      'Technology stack evaluation and selection',
      'Scalability and performance planning',
      'Technical debt assessment and remediation'
    ],
    color: 'warning'
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: 'Talent Development & Training',
    description: 'Customized training programs and career development frameworks to build and retain high-performing engineering teams.',
    features: [
      'Technical skills assessment and development plans',
      'Leadership training for engineering managers',
      'Mentorship program design and implementation',
      'Career pathing and progression frameworks'
    ],
    color: 'error'
  }
]

const benefits = [
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Expert Team',
    description: 'Work with seasoned engineering leaders who\'ve built and scaled teams at top companies'
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Customized Approach',
    description: 'Tailored solutions that address your specific challenges and organizational context'
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: 'Proven Results',
    description: 'Track record of helping engineering teams improve velocity, quality, and satisfaction'
  },
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: 'Ongoing Support',
    description: 'Continuous guidance and support to ensure long-term success and adoption'
  }
]

function getColorClasses(color: string) {
  const colorMap = {
    primary: {
      bg: 'bg-primary-100',
      text: 'text-primary-600',
      border: 'border-primary-200'
    },
    success: {
      bg: 'bg-success-100',
      text: 'text-success-600',
      border: 'border-success-200'
    },
    warning: {
      bg: 'bg-warning-100',
      text: 'text-warning-600',
      border: 'border-warning-200'
    },
    error: {
      bg: 'bg-error-100',
      text: 'text-error-600',
      border: 'border-error-200'
    }
  }
  return colorMap[color as keyof typeof colorMap] || colorMap.primary
}

export default function ServicesPage() {
  return (
    <Layout>
      <main id="main-content">
        {/* Hero Section */}
        <section className="section bg-gradient-to-br from-primary-50 to-white">
          <div className="container-narrow">
            <div className="text-center space-y-6">
              <h1 className="heading-1 text-balance">
                Our Services
              </h1>
              <p className="text-large text-gray-600 text-pretty max-w-3xl mx-auto">
                Comprehensive solutions designed to address the unique challenges of engineering leadership 
                and technical team management.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const colors = getColorClasses(service.color)
                return (
                  <Card key={index} className="border-0 shadow-lg card-hover">
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center ${colors.text}`}>
                          {service.icon}
                        </div>
                        <CardTitle className="heading-5">{service.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <p className="text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                      
                      <div className="space-y-3">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start space-x-3">
                            <CheckCircle className={`w-5 h-5 ${colors.text} mt-0.5 flex-shrink-0`} />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="section bg-gray-50">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="heading-3 mb-6">
                Why Choose CTO.new
              </h2>
              <p className="text-large text-gray-600">
                We combine deep technical expertise with proven leadership experience to deliver exceptional results
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center border-0 shadow-lg card-hover">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary-600">
                      {benefit.icon}
                    </div>
                    <h3 className="heading-6 mb-3">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="section">
          <div className="container-narrow">
            <div className="text-center mb-16">
              <h2 className="heading-3 mb-6">
                Our Process
              </h2>
              <p className="text-large text-gray-600">
                A structured approach to ensure successful outcomes and lasting impact
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Discovery', description: 'We start by understanding your current challenges, goals, and organizational context through in-depth assessments.' },
                { step: '02', title: 'Strategy', description: 'Based on our findings, we develop a customized strategy with clear objectives and success metrics.' },
                { step: '03', title: 'Implementation', description: 'We work alongside your team to implement solutions, providing hands-on guidance and support.' },
                { step: '04', title: 'Optimization', description: 'We continuously monitor progress and refine our approach to ensure sustained improvement.' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    {item.step}
                  </div>
                  <h3 className="heading-6 mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section bg-primary-600">
          <div className="container-narrow text-center">
            <h2 className="heading-3 text-white mb-6">
              Ready to Transform Your Engineering Organization?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your specific challenges and goals. We&apos;ll create a customized plan 
              to help you build a more effective, efficient, and engaged engineering team.
            </p>
            <Button asChild size="xl" variant="secondary">
              <a href="/contact">
                Schedule a Consultation
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </section>
      </main>
    </Layout>
  )
}