import { Metadata } from 'next';
import { generateMetadata } from '@/lib/seo';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { useAnalytics } from '@/hooks/useAnalytics';

interface HomePageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const metadata: Metadata = generateMetadata({
  title: 'Home',
  description: 'Welcome to our SEO-optimized Next.js application with performance monitoring and analytics integration',
  openGraph: {
    title: 'Home - SEO Optimized App',
    description: 'Discover our high-performance, SEO-optimized web application built with Next.js',
    type: 'website',
  },
});

function HomePageClient() {
  const { trackEvent } = useAnalytics();

  const handleFeatureClick = (feature: string) => {
    trackEvent('feature_clicked', { feature });
  };

  return (
    <main className="min-h-screen">
      <Hero onFeatureClick={handleFeatureClick} />
      <Features onFeatureClick={handleFeatureClick} />
    </main>
  );
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  return <HomePageClient />;
}