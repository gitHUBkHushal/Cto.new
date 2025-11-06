# Static Preview with GitHub Pages

This document explains how the static preview functionality works and how to manage it.

## Overview

The CTO.new application supports automatic static preview deployment to GitHub Pages. This allows stakeholders to view a live preview of the application without requiring external hosting or setup.

## How It Works

### Static Export Configuration

The application is configured for static export using Next.js `output: 'export'` mode:

- **Configuration**: `web/next.config.js`
- **Export Command**: `npm run export` (in `web/` directory)
- **Output Directory**: `web/out/`

### GitHub Actions Workflow

The deployment is automated via GitHub Actions (`.github/workflows/deploy-static-preview.yml`):

1. **Trigger**: Push to `main` branch or manual workflow dispatch
2. **Build**: Installs dependencies and exports static site with proper base path
3. **Deploy**: Deploys `web/out/` to GitHub Pages
4. **Comment**: Posts preview URL in pull requests (when applicable)

### Base Path Configuration

For GitHub Pages compatibility, the application uses a configurable base path:

```javascript
// In next.config.js
basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || '',
```

The base path is automatically set to the repository name during GitHub Actions deployment.

## Preview URL Format

Once deployed, the preview will be available at:
```
https://<username>.github.io/<repository-name>/
```

Example: `https://octocat.github.io/cto.new/`

## Managing the Preview

### Enabling/Disabling GitHub Pages

1. Go to your repository's **Settings** tab
2. Scroll down to **Pages** section
3. Under **Build and deployment**, select **Source**: 
   - **Deploy from a branch**: Choose `gh-pages` branch and `/ (root)` folder
   - **To disable**: Select **None**

### Manual Deployment

To trigger a manual deployment:

1. Go to **Actions** tab in your repository
2. Select **Deploy Static Preview to GitHub Pages** workflow
3. Click **Run workflow**

### Updating the Configuration

To modify the static export settings:

1. Edit `web/next.config.js`
2. Update export configuration as needed
3. Commit changes and push to trigger new deployment

### Custom Domain

To use a custom domain with GitHub Pages:

1. Add a `CNAME` file to `web/public/` directory
2. Configure DNS settings as per GitHub Pages documentation
3. Update base path configuration if needed

## Limitations

### Static Export Considerations

1. **No Server-Side Features**: API routes, middleware, and server-side rendering are not available
2. **Client-Side Only**: All functionality must work client-side
3. **Form Handling**: Forms are simulated and don't actually submit data
4. **Dynamic Routes**: Only statically generated routes are supported

### Current Application Status

✅ **Static Pages**: Home, About, Services, Contact
✅ **Styling**: Tailwind CSS works correctly
✅ **Navigation**: Client-side routing functions properly
✅ **SEO**: Metadata is included in static export
⚠️ **Contact Form**: Simulated submission (no backend)

## Switching to Vercel

When ready to move to full-featured hosting:

### 1. Prepare for Production

Update `web/next.config.js` to remove static export restrictions:

```javascript
const nextConfig = {
  // Remove or comment out these lines:
  // output: 'export',
  // basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  // assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH || '',
  // trailingSlash: true,
  
  images: {
    domains: ['localhost'],
    // Remove this line when switching to Vercel:
    // unoptimized: true,
  },
}
```

### 2. Deploy to Vercel

1. Connect your repository to [Vercel](https://vercel.com)
2. Configure build settings:
   - **Build Command**: `cd web && npm run build`
   - **Output Directory**: `web/.next`
   - **Install Command**: `cd web && npm install`

### 3. Update Environment Variables

Configure any required environment variables in Vercel dashboard.

### 4. DNS Configuration

Update DNS settings to point to Vercel if using custom domain.

## Troubleshooting

### Common Issues

1. **404 Errors on GitHub Pages**
   - Ensure `trailingSlash: true` is in `next.config.js`
   - Check that base path is correctly configured
   - Verify GitHub Pages source is set to `gh-pages` branch

2. **Styling Issues**
   - Ensure Tailwind CSS is properly configured for static builds
   - Check that asset paths are correctly prefixed

3. **Build Failures**
   - Check GitHub Actions logs for specific error messages
   - Ensure all dependencies are properly installed
   - Verify TypeScript compilation succeeds

### Debugging Steps

1. **Local Testing**: Run `npm run export` locally and test the output
2. **Build Logs**: Review GitHub Actions workflow logs
3. **GitHub Pages Status**: Check GitHub Pages deployment status in repository settings

## Support

For issues with the static preview functionality:

1. Check this documentation first
2. Review GitHub Actions workflow logs
3. Test locally using `npm run export`
4. Open an issue in the repository with details about the problem

---

*This feature is designed to provide quick preview access during development. For production deployments, consider using Vercel or other full-featured hosting platforms.*