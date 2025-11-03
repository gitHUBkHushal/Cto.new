# SEO Performance Setup Documentation

This Next.js application is configured with comprehensive SEO optimization, performance monitoring, and analytics integration.

## 🚀 Features

### SEO Optimization
- **Dynamic Metadata**: Automatic generation of meta tags using `generateMetadata`
- **Open Graph & Twitter Cards**: Optimized social media sharing
- **Structured Data**: JSON-LD for better search engine understanding
- **Sitemap & Robots.txt**: Automatically generated SEO files
- **Canonical URLs**: Proper canonical link handling

### Performance Monitoring
- **Lighthouse CI**: Automated performance audits
- **Performance Budgets**: Configurable limits for bundle sizes and load times
- **Image Optimization**: WebP/AVIF support with lazy loading
- **Font Optimization**: Strategic font loading with `next/font`
- **Code Splitting**: Route-level and component-level splitting

### Analytics Integration
- **PostHog**: Product analytics with feature flags and A/B testing
- **Plausible**: Privacy-focused analytics
- **Event Tracking**: Custom event hooks for user interactions
- **Privacy Compliant**: GDPR and CCPA ready

## 📋 Configuration

### Environment Variables

Create a `.env.local` file based on `.env.example`:

```bash
# Copy the example file
cp .env.example .env.local
```

#### Analytics Configuration

**PostHog:**
```bash
NEXT_PUBLIC_POSTHOG_API_KEY=your_posthog_api_key
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com  # Optional, defaults to app.posthog.com
```

**Plausible:**
```bash
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com
NEXT_PUBLIC_PLAUSIBLE_API_URL=https://plausible.io  # Optional, defaults to plausible.io
```

#### Site Configuration

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_SITE_NAME=Your Site Name
NEXT_PUBLIC_SITE_DESCRIPTION=Your site description for SEO

# Organization structured data
NEXT_PUBLIC_ORG_NAME=Your Organization
NEXT_PUBLIC_ORG_URL=https://yourorganization.com
NEXT_PUBLIC_ORG_LOGO=https://yourorganization.com/logo.png
```

#### Performance Budgets (Optional)

```bash
LHCI_MIN_PERFORMANCE_SCORE=90
LHCI_MIN_ACCESSIBILITY_SCORE=95
LHCI_MIN_BEST_PRACTICES_SCORE=90
LHCI_MIN_SEO_SCORE=90
```

### Search Engine Verification

Add your verification tokens to `.env.local`:

```bash
GOOGLE_SITE_VERIFICATION=your_google_verification_code
YANDEX_VERIFICATION=your_yandex_verification_code
YAHOO_SITE_VERIFICATION=your_yahoo_verification_code
```

## 🛠️ Development

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

### Available Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm type-check   # Run TypeScript type checking
pnpm lhci         # Run Lighthouse CI
```

### Adding New Pages

When adding new pages, use the SEO utilities:

```typescript
import { generateMetadata } from '@/lib/seo';

export const metadata = generateMetadata({
  title: 'Page Title',
  description: 'Page description for SEO',
  openGraph: {
    title: 'Social Media Title',
    description: 'Social media description',
    images: [{ url: '/image.jpg', width: 1200, height: 630, alt: 'Description' }],
  },
});
```

### Custom Analytics Events

Use the analytics hook in components:

```typescript
'use client';
import { useAnalytics } from '@/hooks/useAnalytics';

function MyComponent() {
  const { trackEvent } = useAnalytics();
  
  const handleClick = () => {
    trackEvent('button_clicked', { button_id: 'cta_button' });
  };
  
  return <button onClick={handleClick}>Click me</button>;
}
```

## 📊 Performance Monitoring

### Lighthouse CI

The project includes automated Lighthouse audits that run on every push and pull request.

#### Local Testing

```bash
# Start production server
pnpm build && pnpm start

# In another terminal, run Lighthouse CI
pnpm lhci
```

#### Performance Budgets

Budgets are configured in `lighthouserc.js`:

- **JavaScript bundles**: Max 250KB
- **CSS bundles**: Max 50KB
- **HTML documents**: Max 15KB
- **Total resources**: Max 500KB
- **Time to Interactive**: Max 3 seconds
- **First Contentful Paint**: Max 1.5 seconds
- **Largest Contentful Paint**: Max 2.5 seconds

### GitHub Actions

The workflow `.github/workflows/seo-performance.yml` includes:

- Type checking and linting
- Build verification
- SEO endpoint validation (robots.txt, sitemap.xml)
- Lighthouse CI audits
- Performance budget checks
- SEO metadata validation

## 🔧 SEO Endpoints

### Sitemap

Access at: `https://yourdomain.com/sitemap.xml`

Automatically includes:
- Homepage (daily updates, priority 1.0)
- About page (monthly updates, priority 0.8)
- Contact page (monthly updates, priority 0.7)

To add more pages, update `app/sitemap.ts`:

```typescript
{
  url: `${baseUrl}/your-page`,
  lastModified: new Date(),
  changeFrequency: 'weekly',
  priority: 0.9,
}
```

### Robots.txt

Access at: `https://yourdomain.com/robots.txt`

Includes:
- Proper user agent directives
- Disallowed admin and API routes
- Sitemap reference

## 📈 Analytics Setup

### PostHog Integration

1. Create a PostHog account at [posthog.com](https://posthog.com)
2. Get your API key from Project Settings
3. Add to `.env.local`: `NEXT_PUBLIC_POSTHOG_API_KEY=your_key`

### Plausible Integration

1. Create a Plausible account at [plausible.io](https://plausible.io)
2. Add your domain to Plausible
3. Add to `.env.local`: `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com`

## 🎯 Best Practices

### Performance

1. **Images**: Use Next.js Image component with proper sizing
2. **Fonts**: Use `next/font` for optimal loading
3. **Code Splitting**: Dynamic imports for large components
4. **Caching**: Proper cache headers in `next.config.js`

### SEO

1. **Meta Tags**: Use the `generateMetadata` utility
2. **Structured Data**: Include relevant JSON-LD
3. **Internal Links**: Use descriptive anchor text
4. **URL Structure**: Keep URLs clean and descriptive

### Analytics

1. **Privacy**: Respect user privacy with consent banners
2. **Events**: Track meaningful user interactions
3. **Performance**: Monitor analytics impact on performance
4. **Compliance**: Follow GDPR/CCPA requirements

## 🚨 Troubleshooting

### Build Issues

1. **TypeScript errors**: Run `pnpm type-check`
2. **Linting errors**: Run `pnpm lint`
3. **Performance budget**: Check bundle analyzer output

### SEO Issues

1. **Missing metadata**: Verify `generateMetadata` usage
2. **Sitemap errors**: Check `app/sitemap.ts` configuration
3. **Robots.txt**: Verify `app/robots.ts` configuration

### Analytics Issues

1. **Events not tracking**: Verify environment variables
2. **Performance impact**: Check analytics bundle size
3. **Privacy compliance**: Review consent mechanisms

## 📚 Additional Resources

- [Next.js SEO Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Lighthouse CI Documentation](https://github.com/GoogleChrome/lighthouse-ci)
- [PostHog Documentation](https://posthog.com/docs)
- [Plausible Documentation](https://plausible.io/docs)
- [Web.dev SEO Guide](https://web.dev/seo/)