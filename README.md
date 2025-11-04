# Deployment Configured Next.js App

This Next.js application is pre-configured for both Vercel and static export deployments, providing flexibility for your hosting needs.

## Features

- ✅ Vercel deployment configuration with preview/production environments
- ✅ Static export fallback for generic static hosting
- ✅ Environment variable configuration
- ✅ Branch protection setup
- ✅ Comprehensive deployment documentation
- ✅ TypeScript support
- ✅ ESLint configuration

## Quick Start

### Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Deployment Options

#### Option 1: Vercel (Recommended)

1. Link your repository to Vercel
2. Configure environment variables
3. Deploy automatically on merge to protected branches

See [docs/deployment.md](./docs/deployment.md) for detailed setup instructions.

#### Option 2: Static Export

```bash
# Generate static files
pnpm export

# Upload the 'out' directory to any static host
```

## Project Structure

```
├── docs/
│   └── deployment.md           # Comprehensive deployment guide
├── pages/
│   ├── _app.tsx              # Next.js app configuration
│   └── index.tsx              # Home page
├── styles/
│   ├── globals.css            # Global styles
│   └── Home.module.css        # Component styles
├── .gitignore                 # Git ignore file
├── next.config.js            # Next.js configuration (static export enabled)
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── vercel.json               # Vercel deployment configuration
└── README.md                 # This file
```

## Configuration

### Vercel Configuration

The `vercel.json` file contains:
- Build and output settings
- Environment-specific configurations
- Security headers
- Region settings
- Branch protection rules

### Next.js Configuration

The `next.config.js` file is configured for:
- Static export capability
- Optimized asset handling
- Compatibility with static hosting

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm export` - Generate static export
- `pnpm lint` - Run ESLint

## Environment Variables

### Required for Production
- `NEXT_PUBLIC_APP_ENV` - Application environment (auto-configured by Vercel)

### Optional
- Add any additional environment variables via Vercel dashboard or CLI

## Deployment Validation

### Quick Configuration Check
```bash
# Run the verification script
node scripts/verify-deployment-config.js
```

### Manual Validation Steps

**Vercel Configuration:**
```bash
# Test build locally
vercel build

# Test the build process
pnpm build
```

**Static Export:**
```bash
# Generate static files
pnpm export

# Verify output
ls -la out/
```

## Documentation

For complete deployment instructions, including:
- Vercel setup and configuration
- Static hosting options
- Environment variable management
- Rollback strategies
- Troubleshooting guides

See [docs/deployment.md](./docs/deployment.md)

## Support

For deployment issues:
1. Check the troubleshooting section in the deployment guide
2. Review Vercel deployment logs
3. Validate configuration files using the dry-run commands