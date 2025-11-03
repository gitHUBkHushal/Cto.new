import { Metadata } from 'next';

export interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  openGraph?: {
    title?: string;
    description?: string;
    images?: Array<{
      url: string;
      width?: number;
      height?: number;
      alt?: string;
    }>;
    type?: string;
    locale?: string;
  };
  twitter?: {
    card?: string;
    title?: string;
    description?: string;
    images?: string[];
  };
  robots?: string;
  alternates?: {
    canonical?: string;
    languages?: Record<string, string>;
  };
}

const defaultSiteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'SEO Optimized App',
  description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION || 'A Next.js application with SEO optimization and performance monitoring',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  orgName: process.env.NEXT_PUBLIC_ORG_NAME || 'Your Organization',
  orgUrl: process.env.NEXT_PUBLIC_ORG_URL || 'https://yourorganization.com',
  orgLogo: process.env.NEXT_PUBLIC_ORG_LOGO || '/logo.png',
};

export function generateMetadata(props: SEOProps = {}): Metadata {
  const {
    title,
    description,
    canonical,
    openGraph,
    twitter,
    robots = 'index,follow',
    alternates,
  } = props;

  const siteTitle = title ? `${title} | ${defaultSiteConfig.name}` : defaultSiteConfig.name;
  const siteDescription = description || defaultSiteConfig.description;
  const siteUrl = canonical || defaultSiteConfig.url;

  return {
    title: siteTitle,
    description: siteDescription,
    metadataBase: new URL(defaultSiteConfig.url),
    alternates: {
      canonical: alternates?.canonical || siteUrl,
      languages: alternates?.languages,
    },
    robots: {
      index: robots.includes('index'),
      follow: robots.includes('follow'),
      googleBot: {
        index: robots.includes('index'),
        follow: robots.includes('follow'),
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: openGraph?.title || siteTitle,
      description: openGraph?.description || siteDescription,
      url: siteUrl,
      siteName: defaultSiteConfig.name,
      images: openGraph?.images || [
        {
          url: defaultSiteConfig.orgLogo,
          width: 1200,
          height: 630,
          alt: defaultSiteConfig.name,
        },
      ],
      locale: openGraph?.locale || 'en_US',
      type: (openGraph?.type || 'website') as 'website',
    },
    twitter: {
      card: (twitter?.card || 'summary_large_image') as 'summary_large_image',
      title: twitter?.title || siteTitle,
      description: twitter?.description || siteDescription,
      images: twitter?.images || [defaultSiteConfig.orgLogo],
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      yandex: process.env.YANDEX_VERIFICATION,
      yahoo: process.env.YAHOO_SITE_VERIFICATION,
    },
  };
}

export function generateStructuredData(type: 'organization' | 'person' | 'website' = 'website') {
  const baseData = {
    '@context': 'https://schema.org',
  };

  switch (type) {
    case 'organization':
      return {
        ...baseData,
        '@type': 'Organization',
        name: defaultSiteConfig.orgName,
        url: defaultSiteConfig.orgUrl,
        logo: defaultSiteConfig.orgLogo,
        sameAs: [], // Add social media URLs here
      };
    
    case 'person':
      return {
        ...baseData,
        '@type': 'Person',
        name: defaultSiteConfig.orgName,
        url: defaultSiteConfig.orgUrl,
        sameAs: [], // Add social media URLs here
      };
    
    case 'website':
    default:
      return {
        ...baseData,
        '@type': 'WebSite',
        name: defaultSiteConfig.name,
        description: defaultSiteConfig.description,
        url: defaultSiteConfig.url,
        publisher: {
          '@type': 'Organization',
          name: defaultSiteConfig.orgName,
          url: defaultSiteConfig.orgUrl,
          logo: defaultSiteConfig.orgLogo,
        },
      };
  }
}