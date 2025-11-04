'use client'

import { Layout } from '@/components/layout'
import { Button } from '@/components/button'
import { useState } from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the CTO.new team to discuss your engineering leadership needs.',
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setSubmitted(true)
    setIsSubmitting(false)
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
              Get in Touch
            </h1>
            
            <p className="text-xl text-text-secondary mb-12">
              Ready to transform your engineering leadership? Let&apos;s discuss how CTO.new can help 
              you build better teams and drive technical excellence.
            </p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                {submitted ? (
                  <div className="card p-8 text-center">
                    <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-brand text-2xl">✓</span>
                    </div>
                    <h2 className="text-2xl font-semibold text-text-primary mb-4">
                      Thank You!
                    </h2>
                    <p className="text-text-secondary mb-6">
                      We&apos;ve received your message and will get back to you within 24 hours.
                    </p>
                    <Button onClick={() => setSubmitted(false)}>
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="card p-8">
                    <div className="space-y-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="input"
                          placeholder="Your full name"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="input"
                          placeholder="your@email.com"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-text-primary mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="input"
                          placeholder="Your company name"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={handleChange}
                          className="input resize-none"
                          placeholder="Tell us about your challenges and goals..."
                        />
                      </div>
                      
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        variant="brand"
                        className="w-full"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
              
              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-semibold text-text-primary mb-6">
                    Other Ways to Reach Us
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-brand-light rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-brand">📧</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary mb-1">Email</h3>
                        <p className="text-text-secondary">hello@cto.new</p>
                        <p className="text-sm text-text-tertiary">We&apos;ll respond within 24 hours</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-brand-light rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-brand">💬</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary mb-1">Live Chat</h3>
                        <p className="text-text-secondary">Available Monday-Friday, 9am-5pm EST</p>
                        <Button variant="link" className="text-sm font-medium">
                          Start Chat →
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-brand-light rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-brand">📅</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-primary mb-1">Schedule a Demo</h3>
                        <p className="text-text-secondary">Book a 30-minute personalized walkthrough</p>
                        <Button variant="link" className="text-sm font-medium">
                          Book Demo →
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="card p-6 bg-brand-light border-brand">
                  <h3 className="font-semibold text-text-primary mb-3">
                    Quick Response Guarantee
                  </h3>
                  <p className="text-text-secondary text-sm">
                    We understand that engineering leadership challenges can&apos;t wait. 
                    That&apos;s why we guarantee a response to all inquiries within 24 hours, 
                    with most responses sent within 4 business hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}