# CTO.new - Next.js Application

Modern engineering leadership platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Live Preview

**Static Preview**: [https://<username>.github.io/<repo>/](https://<username>.github.io/<repo>/)

*The application automatically deploys a static preview to GitHub Pages on every push to main branch.*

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

# Export static site (for GitHub Pages)
cd web && pnpm export
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Package Manager**: pnpm
- **Testing**: Jest + React Testing Library

## Project Structure

```
├── web/                    # Next.js application
│   ├── app/               # App Router pages
│   ├── components/        # Reusable components
│   ├── lib/              # Utility functions
│   ├── types/            # TypeScript definitions
│   └── public/           # Static assets
├── docs/                  # Documentation
└── package.json          # Workspace configuration
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm export` - Export static site (GitHub Pages)
- `pnpm lint` - Run ESLint
- `pnpm test` - Run tests

## 📋 Static Preview (GitHub Pages)

This application includes automatic static preview deployment to GitHub Pages:

### Features
- ✅ Automatic deployment on push to main branch
- ✅ Static export of all pages (Home, About, Services, Contact)
- ✅ Responsive design and SEO metadata
- ✅ Preview URL posted in pull request comments
- ✅ No external hosting required

### Configuration
- **Export Mode**: Next.js static export (`output: 'export'`)
- **Base Path**: Automatically configured for GitHub Pages
- **Build Output**: `web/out/` directory
- **Deployment Target**: `gh-pages` branch

### Documentation
See [docs/preview.md](docs/preview.md) for detailed information about:
- How the static preview works
- Managing GitHub Pages settings
- Switching to Vercel for production
- Troubleshooting common issues

### Future Production Deployment
While GitHub Pages provides excellent preview capabilities, consider Vercel for production deployment to enable:
- Server-side rendering (SSR)
- API routes and server-side functionality
- Real form submissions and backend integration
- Advanced performance optimizations

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Static Preview Documentation](docs/preview.md)