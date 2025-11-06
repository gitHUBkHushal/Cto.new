import { Metadata } from 'next'
import ContactClient from './contact-client'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with CTO.new to discuss how we can help transform your engineering leadership.',
}

export default function ContactPage() {
  return <ContactClient />
}