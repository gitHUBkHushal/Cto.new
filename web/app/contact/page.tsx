import { Layout } from '@/components/layout'
import { ContactForm } from '@/components/contact-form'
import { Card, CardContent } from '@/components/ui/card'
import { Metadata } from 'next'
import { Mail, MessageCircle, Calendar, Clock, Shield, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with CTO.new to transform your engineering leadership. Schedule a consultation or start a conversation with our expert team.',
}

const contactMethods = [
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Email',
    description: 'hello@cto.new',
    subtext: 'We\'ll respond within 24 hours',
    action: 'Send Email',
    href: 'mailto:hello@cto.new'
  },
  {
    icon: <MessageCircle className="w-6 h-6" />,
    title: 'Live Chat',
    description: 'Available Monday-Friday, 9am-5pm EST',
    subtext: 'Get instant answers to your questions',
    action: 'Start Chat',
    href: '#chat'
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: 'Schedule a Demo',
    description: 'Book a 30-minute personalized walkthrough',
    subtext: 'See CTO.new in action with your team',
    action: 'Book Demo',
    href: '#demo'
  }
]

const benefits = [
  {
    icon: <Clock className="w-5 h-5" />,
    title: 'Quick Response',
    description: 'Guaranteed response within 24 hours, with most inquiries answered within 4 business hours.'
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Expert Guidance',
    description: 'Work with experienced engineering leaders who understand your challenges and goals.'
  },
  {
    icon: <CheckCircle className="w-5 h-5" />,
    title: 'Customized Solutions',
    description: 'Receive personalized recommendations tailored to your specific organizational needs.'
  }
]

export default function ContactPage() {
  return (
    <Layout>
      <main id="main-content">
        {/* Hero Section */}
        <section className="section bg-gradient-to-br from-primary-50 to-white">
          <div className="container-narrow">
            <div className="text-center space-y-6">
              <h1 className="heading-1 text-balance">
                Get in Touch
              </h1>
              <p className="text-large text-gray-600 text-pretty max-w-3xl mx-auto">
                Ready to transform your engineering leadership? Let&apos;s discuss how CTO.new can help 
                you build better teams and drive technical excellence.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form and Info */}
        <section className="section">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <div>
                <ContactForm />
              </div>
              
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="heading-4 mb-8">
                    Other Ways to Reach Us
                  </h2>
                  
                  <div className="space-y-6">
                    {contactMethods.map((method, index) => (
                      <Card key={index} className="border-0 shadow-lg card-hover">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0 text-primary-600">
                              {method.icon}
                            </div>
                            <div className="flex-1">
                              <h3 className="heading-6 mb-2">{method.title}</h3>
                              <p className="text-gray-900 font-medium mb-1">
                                {method.description}
                              </p>
                              <p className="text-gray-600 text-sm mb-4">
                                {method.subtext}
                              </p>
                              <a 
                                href={method.href}
                                className="link text-sm font-medium inline-flex items-center"
                              >
                                {method.action}
                                <span className="ml-1">→</span>
                              </a>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
                
                {/* Benefits Card */}
                <Card className="border-0 shadow-lg bg-primary-50">
                  <CardContent className="p-8">
                    <h3 className="heading-5 mb-6 text-primary-900">
                      Why Choose CTO.new?
                    </h3>
                    <div className="space-y-4">
                      {benefits.map((benefit, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0 text-white">
                            {benefit.icon}
                          </div>
                          <div>
                            <h4 className="font-semibold text-primary-900 mb-1">
                              {benefit.title}
                            </h4>
                            <p className="text-primary-700 text-sm leading-relaxed">
                              {benefit.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section bg-gray-50">
          <div className="container-narrow">
            <div className="text-center mb-16">
              <h2 className="heading-3 mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-large text-gray-600">
                Get answers to common questions about our services and platform
              </p>
            </div>
            
            <div className="space-y-6 max-w-3xl mx-auto">
              {[
                {
                  question: 'How quickly can I expect a response?',
                  answer: 'We guarantee a response within 24 hours for all inquiries. Most emails are answered within 4 business hours during weekdays.'
                },
                {
                  question: 'Do you offer customized solutions?',
                  answer: 'Yes, all our services are tailored to your specific organizational context, challenges, and goals. We start with a discovery phase to understand your unique needs.'
                },
                {
                  question: 'What industries do you work with?',
                  answer: 'We work with engineering organizations across all industries, from startups to Fortune 500 companies. Our expertise is in engineering leadership and technical strategy, which applies universally.'
                },
                {
                  question: 'How do I get started?',
                  answer: 'The best way to get started is to fill out the contact form or schedule a free consultation. We\'ll discuss your needs and recommend the best approach.'
                }
              ].map((faq, index) => (
                <Card key={index} className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <h3 className="heading-6 mb-3 text-primary-900">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  )
}