# CTO.new Web Application

A modern, responsive, and accessible web application for engineering leadership built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern Design System**: Comprehensive design tokens and component library
- 📱 **Responsive Design**: Optimized for mobile, tablet, and desktop
- ♿ **Accessibility First**: WCAG AA+ compliant with semantic HTML and ARIA labels
- ⚡ **Performance**: Next.js Image optimization, lazy loading, and code splitting
- 🎯 **SEO Optimized**: Meta tags, structured data, and semantic markup
- 🔧 **Developer Experience**: TypeScript, ESLint, and modern tooling

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Components**: Radix UI + custom components
- **Icons**: Lucide React
- **Build Tool**: Next.js with Turbopack
- **Linting**: ESLint + TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# or with pnpm
pnpm install
```

### Development

```bash
# Start development server
npm run dev

# or with pnpm
pnpm dev
```

### Building

```bash
# Build for production
npm run build

# or with pnpm
pnpm build
```

### Linting & Type Checking

```bash
# Run linter
npm run lint

# Type check
npm run type-check
```

### Testing

```bash
# Run tests
npm run test
```

## Project Structure

```
web/
├── app/                    # Next.js app router pages
│   ├── about/            # About page
│   ├── contact/           # Contact page
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── ui/               # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── image.tsx
│   ├── contact-form.tsx  # Contact form component
│   ├── feature-grid.tsx  # Feature grid component
│   ├── footer.tsx        # Footer component
│   ├── header.tsx        # Header component
│   ├── hero-section.tsx # Hero section component
│   ├── layout.tsx        # Layout wrapper
│   ├── navigation.tsx    # Navigation component
│   └── testimonials.tsx  # Testimonials component
├── lib/
│   └── utils.ts          # Utility functions
└── types/
    └── index.ts          # TypeScript type definitions
```

## Design System

### Colors

- **Primary**: Blue palette for CTAs and primary actions
- **Gray**: Neutral scale for text and backgrounds
- **Success**: Green for positive states
- **Warning**: Amber for warnings
- **Error**: Red for errors

### Typography

- **Font**: Inter (system-ui fallback)
- **Scale**: Responsive sizing from xs to 9xl
- **Weights**: Consistent font weights for hierarchy

### Spacing

- **Base**: 4px unit system
- **Scale**: Consistent margin/padding utilities
- **Responsive**: Mobile-first approach

## Accessibility Features

- ✅ Semantic HTML5 structure
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support
- ✅ Screen reader compatibility
- ✅ High contrast mode support
- ✅ Focus management
- ✅ Skip to main content link
- ✅ Reduced motion support

## Performance Optimizations

- ⚡ Next.js Image component with WebP/AVIF
- 🗜️ Lazy loading for images
- 📦 Code splitting and tree shaking
- 🎯 Optimized bundle sizes
- 📊 Performance monitoring ready
- 🗂️ Efficient caching strategy

## SEO Features

- 🏷️ Dynamic meta tags
- 🗺️ Structured data
- 🔗 Canonical URLs
- 📱 Mobile-friendly
- ⚡ Fast loading
- 🗺️ Sitemap ready

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ iOS Safari 14+
- ✅ Android Chrome 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Run linting and type checking
6. Submit a pull request

## License

MIT License - see LICENSE file for details.