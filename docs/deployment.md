# Deployment Guide

This guide covers both deployment options for this application: Vercel hosting and static export for generic static hosts.

## Table of Contents

- [Vercel Deployment](#vercel-deployment)
  - [Setup](#setup)
  - [Environment Variables](#environment-variables)
  - [Branch Protection](#branch-protection)
  - [Preview Deployments](#preview-deployments)
  - [Production Deployments](#production-deployments)
  - [Validation](#validation)
- [Static Export Deployment](#static-export-deployment)
  - [Generating Static Files](#generating-static-files)
  - [Hosting on Static Servers](#hosting-on-static-servers)
- [Environment Configuration](#environment-configuration)
- [Rollback Strategy](#rollback-strategy)
- [Troubleshooting](#troubleshooting)

## Vercel Deployment

### Setup

1. **Link Repository to Vercel**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Link your repository
   vercel link
   ```

2. **Configure Project Settings**
   - **Framework Preset**: Next.js
   - **Build Command**: `pnpm build`
   - **Output Directory**: `.next`
   - **Install Command**: `pnpm install`
   - **Node.js Version**: 18.x or later

3. **Import Configuration**
   The `vercel.json` file contains all necessary configurations. Vercel will automatically detect and use these settings.

### Environment Variables

#### Required Environment Variables

| Variable | Description | Environment |
|----------|-------------|-------------|
| `NEXT_PUBLIC_APP_ENV` | Application environment (production/preview) | Auto-configured |
| `VERCEL_ENV` | Vercel environment (production/preview/development) | Auto-provided |
| `VERCEL_URL` | Deployment URL | Auto-provided |

#### Adding Environment Variables

1. Via Vercel Dashboard:
   - Go to Project Settings → Environment Variables
   - Add variables with appropriate scopes (Production, Preview, Development)

2. Via Vercel CLI:
   ```bash
   vercel env add VARIABLE_NAME
   ```

### Branch Protection

Configure protected branches in your Git provider:

#### GitHub
1. Go to Repository Settings → Branches
2. Add branch protection rules for `main` and `prod`
3. Require:
   - Pull request reviews
   - Status checks to pass
   - Up-to-date branches before merging

#### GitLab
1. Go to Repository Settings → Protected Branches
2. Protect `main` and `prod` branches
3. Configure access levels and merge requirements

### Preview Deployments

Preview deployments are automatically created for:
- Pull requests
- Pushes to non-production branches

**Features:**
- Unique URLs for each preview
- Automatic environment variable injection
- Comment integration with PR/MR

### Production Deployments

Production deployments occur when:
- Code is merged to protected branches (`main`, `prod`)
- Manual deployment via Vercel CLI: `vercel --prod`

**Production Configuration:**
```json
{
  "build": {
    "env": {
      "NEXT_PUBLIC_APP_ENV": "production"
    }
  }
}
```

### Validation

Validate your Vercel configuration before deployment:

```bash
# Build locally to validate configuration
vercel build

# Test the build process
pnpm build
```

**Expected Output:**
- ✅ Build completes successfully
- ✅ Framework detection successful (Next.js)
- ✅ Build command and output directory detected
- ✅ No configuration errors in `vercel.json`

**Configuration Validation Checklist:**
- [ ] `vercel.json` exists in project root
- [ ] Build command: `pnpm build`
- [ ] Output directory: `.next`
- [ ] Framework: `nextjs`
- [ ] Environment variables configured for production/preview

## Static Export Deployment

This fallback option allows hosting on any static file server (Netlify, S3, GitHub Pages, etc.).

### Generating Static Files

1. **Install Dependencies**
   ```bash
   pnpm install
   ```

2. **Generate Static Export**
   ```bash
   pnpm export
   ```
   
   Note: In Next.js 14+, the static export is handled automatically by the `output: 'export'` configuration in `next.config.js`. The `pnpm export` command runs `next build` which generates the static files.

3. **Output Location**
   - Static files will be generated in the `out/` directory
   - The directory contains: HTML files, CSS, JavaScript, and static assets
   - Main files: `index.html`, `404.html`, and `_next/` directory with assets

### Hosting on Static Servers

#### Netlify
1. Connect your Git repository
2. Build command: `pnpm export`
3. Publish directory: `out`

#### AWS S3 + CloudFront
1. Upload `out/` directory to S3 bucket
2. Configure CloudFront distribution
3. Set index document and error pages

#### GitHub Pages
1. Create `gh-pages` branch
2. Use GitHub Actions to deploy:
   ```yaml
   - name: Deploy to GitHub Pages
     uses: peaceiris/actions-gh-pages@v3
     with:
       github_token: ${{ secrets.GITHUB_TOKEN }}
       publish_dir: ./out
   ```

#### Generic Static Host
1. Build static files: `pnpm export`
2. Create ZIP archive of `out/` directory
3. Upload via hosting provider's interface
4. Configure server to serve `index.html` for directory requests

## Environment Configuration

### Development
```bash
pnpm dev
```
- Hot reload enabled
- Development server on `localhost:3000`

### Production Build
```bash
pnpm build
```
- Optimized production build
- Static analysis and minification

### Static Export
```bash
pnpm export
```
- Generates static HTML/CSS/JS files
- No server-side rendering capabilities

## Rollback Strategy

### Vercel Rollback

#### Automatic Rollbacks
- Vercel automatically monitors deployments
- Failed deployments trigger automatic rollback to previous stable version

#### Manual Rollback via Dashboard
1. Go to Deployments tab
2. Find the previous stable deployment
3. Click "..." → "Promote to Production"

#### Manual Rollback via CLI
```bash
# List recent deployments
vercel list

# Rollback to specific deployment
vercel promote [deployment-url] --scope [team/account]
```

### Static Export Rollback

#### Quick Rollback
1. Keep previous `out/` directory backup
2. Replace current files with backup
3. Re-upload to static host

#### Versioned Rollback
1. Maintain versioned directories: `out-v1/`, `out-v2/`
2. Update hosting configuration to point to previous version
3. Test rollback process regularly

### Minimizing Downtime

#### Vercel
- Use instant rollbacks (no rebuild required)
- Deploy during low-traffic periods
- Monitor deployment health metrics

#### Static Hosting
- Use blue-green deployment strategy
- Maintain two identical environments
- Switch traffic instantly via DNS/load balancer

## Troubleshooting

### Vercel Issues

#### Build Failures
```bash
# Check build logs
vercel logs [deployment-url]

# Local debugging
vercel build --debug
```

#### Environment Variable Issues
- Verify variable names match exactly
- Check scope (Production/Preview/Development)
- Use `vercel env ls` to list all variables

#### Framework Detection
- Ensure `vercel.json` is in root directory
- Verify `framework` field matches your setup

### Static Export Issues

#### Build Errors
```bash
# Clean build
rm -rf .next out
pnpm export
```

#### Missing Assets
- Check `next.config.js` image optimization settings
- Verify all assets are in `public/` directory
- Ensure relative paths work with your hosting setup

#### Routing Issues
- Verify `trailingSlash` configuration
- Check hosting provider's rewrite rules
- Test 404 error handling

### Common Solutions

#### Memory Issues
- Increase Node.js memory limit: `NODE_OPTIONS="--max-old-space-size=4096"`
- Use `vercel.json` function timeout settings

#### Performance Optimization
- Enable Next.js Image optimization (when not using static export)
- Configure proper caching headers in `vercel.json`
- Use CDN for static assets

#### SSL/Certificate Issues
- Vercel: Automatic SSL provisioning
- Static hosts: Configure via hosting provider
- Use Let's Encrypt for custom domains

---

## Quick Reference

### Vercel Commands
```bash
vercel link              # Link repository
vercel --prod           # Deploy to production
vercel build            # Build locally for validation
vercel env add VAR      # Add environment variable
vercel logs             # View deployment logs
vercel ls               # List deployments
```

### Build Commands
```bash
pnpm install            # Install dependencies
pnpm dev               # Development server
pnpm build             # Production build
pnpm export            # Static export
```

### File Locations
- Vercel config: `vercel.json`
- Next.js config: `next.config.js`
- Static export output: `out/`
- Documentation: `docs/deployment.md`