import { Layout } from '@/components/layout'
import { OptimizedImage } from '@/components/optimized-image'
import { LazyHydration } from '@/components/lazy-hydration'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Comprehensive services for engineering leadership, team optimization, and technical strategy.',
}

export default function ServicesPage() {
  return (
    <Layout>
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src="/images/hero-bg.jpg"
            alt="Services background"
            fill
            className="object-cover opacity-5"
            priority
            sizes="100vw"
          />
        </div>
        <div className="relative container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <OptimizedImage
                src="/images/hero-illustration.svg"
                alt="Services Illustration"
                width={300}
                height={200}
                className="mx-auto mb-8"
                priority
                sizes="(max-width: 640px) 250px, 300px"
              />
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Services
              </h1>
              
              <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
                Comprehensive solutions designed to address the unique challenges of engineering leadership 
                and technical team management.
              </p>
            </div>
            
            <LazyHydration fallback={
              <div className="space-y-12">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="card p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse flex-shrink-0" />
                      <div className="flex-1">
                        <div className="h-6 bg-gray-200 rounded-lg w-3/4 mb-4 animate-pulse" />
                        <div className="h-4 bg-gray-200 rounded-lg w-full mb-2 animate-pulse" />
                        <div className="h-4 bg-gray-200 rounded-lg w-5/6 mb-4 animate-pulse" />
                        <div className="space-y-2">
                          {[1, 2, 3, 4].map((j) => (
                            <div key={j} className="h-4 bg-gray-200 rounded-lg w-full animate-pulse" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            }>
              <div className="space-y-12">
              {/* Consulting Services */}
              <div className="card p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 text-xl">🎯</span>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                      Engineering Leadership Consulting
                    </h2>
                    <p className="text-gray-600 mb-4">
                      Strategic guidance for CTOs and VPs of Engineering navigating complex organizational challenges, 
                      team scaling, and technical transformation initiatives.
                    </p>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Organizational design and team structure optimization</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Engineering culture transformation</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Technical strategy and roadmap development</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Leadership team coaching and development</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Team Optimization */}
              <div className="card p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 text-xl">⚡</span>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                      Team Performance Optimization
                    </h2>
                    <p className="text-gray-600 mb-4">
                      Data-driven approach to improving team velocity, quality, and satisfaction through 
                      process optimization and tool implementation.
                    </p>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Workflow analysis and process improvement</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>DevOps and CI/CD pipeline optimization</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Performance metrics and analytics implementation</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Team productivity tool selection and setup</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Technical Strategy */}
              <div className="card p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 text-xl">🏗️</span>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                      Technical Strategy & Architecture
                    </h2>
                    <p className="text-gray-600 mb-4">
                      Comprehensive technical planning and architecture design to support business growth 
                      and scalability requirements.
                    </p>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>System architecture design and review</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Technology stack evaluation and selection</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Scalability and performance planning</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Technical debt assessment and remediation</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Talent Development */}
              <div className="card p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-600 text-xl">🎓</span>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                      Talent Development & Training
                    </h2>
                    <p className="text-gray-600 mb-4">
                      Customized training programs and career development frameworks to build and retain 
                      high-performing engineering teams.
                    </p>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Technical skills assessment and development plans</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Leadership training for engineering managers</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Mentorship program design and implementation</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="text-primary-600">•</span>
                        <span>Career pathing and progression frameworks</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            </LazyHydration>
            
            <div className="mt-16 text-center">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Ready to Transform Your Engineering Organization?
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Let&apos;s discuss your specific challenges and goals. We&apos;ll create a customized plan 
                to help you build a more effective, efficient, and engaged engineering team.
              </p>
              <a href="/contact" className="btn btn-primary text-lg px-8 py-3">
                Schedule a Consultation
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}