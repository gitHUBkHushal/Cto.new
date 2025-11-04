# CTO.new - Next.js Application

Modern engineering leadership platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Performance Optimized

This application is optimized for Core Web Vitals with:
- **LCP** ≤ 2.5s (Largest Contentful Paint)
- **CLS** < 0.1 (Cumulative Layout Shift)  
- **INP** < 200ms (Interaction to Next Paint)

## Quick Start

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## Performance Monitoring

```bash
# Run performance audit
pnpm audit

# Build with bundle analysis
pnpm build:analyze

# Generate performance report
pnpm perf:report
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Package Manager**: pnpm
- **Testing**: Jest + React Testing Library
- **Performance**: Lighthouse CI, Core Web Vitals monitoring

## Project Structure

```
├── web/                    # Next.js application
│   ├── app/               # App Router pages
│   ├── components/        # Reusable components
│   ├── lib/              # Utility functions
│   ├── types/            # TypeScript definitions
│   └── public/           # Static assets
├── docs/                  # Documentation
│   └── PERFORMANCE_OPTIMIZATIONS.md
├── audits/               # Performance audit results
├── scripts/              # Build and utility scripts
└── package.json          # Workspace configuration
```

## Available Scripts

### Development
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm test` - Run tests

### Performance
- `pnpm audit` - Run Lighthouse CI audit
- `pnpm build:analyze` - Build with bundle analyzer
- `pnpm perf:report` - Generate performance report
- `pnpm lighthouse:collect` - Collect Lighthouse metrics
- `pnpm lighthouse:assert` - Assert performance budgets

## Performance Features

### Image Optimization
- Next.js Image component with AVIF/WebP support
- Responsive images with proper sizing
- Priority loading for hero images
- Lazy loading for below-the-fold content

### Font Optimization
- Next/font with display: swap
- Limited font weights (400, 500, 600, 700)
- Preconnect and DNS prefetch for Google Fonts
- Comprehensive fallback font stacks

### Code Splitting
- Lazy hydration for below-the-fold components
- Dynamic imports for non-critical code
- Optimized webpack chunk splitting
- Bundle analysis and monitoring

### Caching Strategy
- Long-term caching for static assets (1 year)
- Immutable caching for build assets
- Optimized service worker strategy
- Resource hint optimization

## Performance Budgets

- **Total bundle size**: ≤ 500KB gzipped
- **JavaScript**: ≤ 150KB gzipped
- **Images**: ≤ 200KB optimized
- **Fonts**: ≤ 100KB gzipped
- **CSS**: ≤ 50KB gzipped

## Monitoring

- **Real User Metrics**: Core Web Vitals tracking
- **Lab Testing**: Lighthouse CI automation
- **Bundle Analysis**: Regular size monitoring
- **Performance Alerts**: Automated regression detection

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Core Web Vitals](https://web.dev/vitals/)
- [Performance Optimizations](./docs/PERFORMANCE_OPTIMIZATIONS.md)