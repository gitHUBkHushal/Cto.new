# Brand Assets

This document outlines the brand assets system, structure, and guidelines for CTO.new.

## 📁 Directory Structure

```
web/
├── public/
│   └── brand/
│       ├── logos/          # Brand logos (SVG preferred)
│       ├── icons/          # UI icons and symbols
│       ├── imagery/        # Brand imagery, photos, illustrations
│       └── favicons/       # Favicon sets and PWA icons
├── src/
│   ├── fonts/              # Local font files (WOFF2) + licenses
│   └── styles/
│       └── tokens/
│           ├── brand.ts    # TypeScript brand tokens
│           └── brand.json  # JSON brand tokens
```

## 🎨 Brand Tokens

Brand tokens are defined in `src/styles/tokens/brand.ts` and include:

- **Colors**: Primary, secondary, neutral, semantic colors
- **Typography**: Font families, sizes, weights, spacing
- **Spacing**: Consistent spacing scale
- **Border Radius**: Rounded corner styles
- **Shadows**: Elevation and depth
- **Animation**: Duration and easing functions

### Using Tokens

```typescript
import { brandTokens } from '@/styles/tokens/brand'

// Access specific tokens
const primaryColor = brandTokens.colors.primary[600]
const spacing = brandTokens.spacing.md
```

## 🖼️ Assets

### Logos
- **Format**: SVG (preferred), PNG fallback
- **Location**: `public/brand/logos/`
- **Files**:
  - `logo.svg` - Primary logo (horizontal)
  - `logo-square.svg` - Square version
  - `logo-monochrome.svg` - Single color version

### Icons
- **Format**: SVG
- **Location**: `public/brand/icons/`
- **Naming**: `{purpose}.svg` (e.g., `home.svg`, `services.svg`)
- **Size**: 24x24px default, scalable

### Favicons
- **Formats**: SVG, PNG, ICO
- **Location**: `public/brand/favicons/`
- **Sizes**: 16x16, 32x32, 180x180, 192x192, 512x512

## 🔤 Typography

### Font Loading
Fonts are loaded via `next/font` with local fallbacks:

```typescript
import { inter, jetBrainsMono } from '@/lib/fonts'
```

### Font Structure
```
src/fonts/
├── inter/
│   ├── inter-regular.woff2
│   ├── inter-medium.woff2
│   ├── inter-semibold.woff2
│   ├── inter-bold.woff2
│   └── LICENSE
└── jetbrains-mono/
    ├── jetbrains-mono-regular.woff2
    ├── jetbrains-mono-medium.woff2
    └── LICENSE
```

## 🎯 Usage Guidelines

### Colors
- Use semantic color tokens for consistency
- Ensure WCAG AA+ contrast ratios (4.5:1 for normal text)
- Test color combinations for accessibility

### Typography
- Limit font weights to 4-6 variants per family
- Use appropriate font sizes for hierarchy
- Maintain consistent line heights (1.5-1.75)

### Images
- Use WebP/AVIF formats for better compression
- Include responsive images with Next.js Image component
- Add appropriate alt text for accessibility

## 🔄 Updating Assets

### Adding New Assets
1. Place files in appropriate `public/brand/` subdirectory
2. Update tokens if adding new colors/styles
3. Test in multiple browsers and devices
4. Verify accessibility compliance

### Updating Tokens
1. Modify `src/styles/tokens/brand.ts`
2. Update `src/styles/tokens/brand.json` to match
3. Test components that use affected tokens
4. Update documentation if needed

### Font Updates
1. Add new WOFF2 files to `src/fonts/`
2. Include appropriate LICENSE files
3. Update `src/lib/fonts.ts` configuration
4. Test font loading and fallbacks

## 📱 PWA Configuration

The web app manifest is configured at `public/manifest.json`:
- App name and short name
- Theme and background colors
- Icon sets for various devices
- Start URL and display mode

## ♿ Accessibility

- All interactive elements have focus states
- Color contrast meets WCAG AA+ standards
- Skip links provided for keyboard navigation
- Semantic HTML used throughout
- ARIA labels added where needed

## 🚀 Performance

- Fonts preloaded for critical rendering path
- Images optimized with Next.js Image component
- CSS custom properties for dynamic theming
- Minimal layout shift (< 0.1 CLS)
- Core Web Vitals optimization

## 📄 Source & Licensing

### Google Drive Source
Original brand assets are located at:
https://drive.google.com/drive/folders/1NoszFg-dTxcDt0ZD07K1aMEUHnSD_qC3?usp=sharing

### License Requirements
- Ensure all fonts have appropriate web licenses
- Document image sources and usage rights
- Include LICENSE files for all third-party assets
- Respect brand guidelines and usage restrictions

## 🔧 Development Notes

### Component Integration
Components automatically use brand tokens:
- `Button` component with multiple variants
- `Header` and `Footer` with brand styling
- `Navigation` with brand icons
- Page layouts with consistent spacing

### CSS Custom Properties
All tokens are available as CSS custom properties:
```css
.component {
  color: rgb(var(--text-primary));
  background: rgb(var(--background-primary));
  border-radius: var(--radius-lg);
}
```

### Tailwind Integration
Brand tokens are integrated with Tailwind CSS:
- Colors available as `primary-600`, `text-primary`, etc.
- Spacing, typography, and effects all tokenized
- Consistent design system across the application

## 📞 Support

For questions about brand assets:
1. Check this documentation first
2. Review existing component implementations
3. Test changes in development environment
4. Ensure accessibility compliance before deployment