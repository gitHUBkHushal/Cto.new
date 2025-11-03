import { Metadata } from 'next';
import { generateMetadata } from '@/lib/seo';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = generateMetadata({
  title: 'Contact',
  description: 'Get in touch with us to learn more about our SEO-optimized web development services',
  openGraph: {
    title: 'Contact Us - SEO Optimized App',
    description: 'Reach out to discuss your web development needs',
    type: 'website',
  },
});

export default function ContactPage() {
  return <ContactForm />;
}