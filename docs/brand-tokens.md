# Brand Tokens Documentation

## Overview

This document outlines the brand palette and design tokens for CTO.new, derived from the official logo and optimized for accessibility and consistency across the application.

## Brand Colors

### Primary Palette

The primary brand color is extracted from the CTO.new logo background:

- **Primary Blue**: `#3b82f6` (Primary-500)
- Used for main CTAs, brand elements, and primary interactions

### Extended Color Scale

```typescript
primary: {
  50: '#eff6ff',   // Lightest tint
  100: '#dbeafe',
  200: '#bfdbfe',
  300: '#93c5fd',
  400: '#60a5fa',
  500: '#3b82f6',  // Primary brand color
  600: '#2563eb',  // Hover states
  700: '#1d4ed8',
  800: '#1e40af',
  900: '#1e3a8a',  // Darkest shade
}
```

### Secondary Palette

Complementary green accent color for success states and secondary actions:

- **Secondary Green**: `#22c55e` (Secondary-500)
- Used for success messages, accent elements, and CTAs

### Neutral Palette

Comprehensive neutral scale for text, backgrounds, and borders:

- **Neutral-50**: `#fafafa` (Lightest background)
- **Neutral-100**: `#f4f4f5`
- **Neutral-200**: `#e4e4e7`
- **Neutral-300**: `#d4d4d8`
- **Neutral-400**: `#a1a1aa`
- **Neutral-500**: `#71717a`
- **Neutral-600**: `#52525b`
- **Neutral-700**: `#3f3f46`
- **Neutral-800**: `#27272a`
- **Neutral-900**: `#18181b` (Darkest text)

## Semantic Brand Tokens

For consistent usage across components, we've defined semantic brand tokens:

```typescript
brand: {
  background: '#3b82f6',      // Primary brand background
  backgroundHover: '#2563eb',  // Darker for hover states
  backgroundLight: '#eff6ff',   // Light version for subtle backgrounds
  text: '#ffffff',             // High contrast text on brand background
  textMuted: 'rgba(255, 255, 255, 0.8)', // Muted text on brand background
  border: '#2563eb',          // Brand border color
  accent: '#22c55e',          // Accent color that complements brand
}
```

## CSS Variables

All brand tokens are available as CSS variables for consistent usage:

```css
/* Brand Semantic Colors */
--brand-background: 59 130 246;
--brand-background-hover: 37 99 235;
--brand-background-light: 239 246 255;
--brand-text: 255 255 255;
--brand-text-muted: 255 255 255;
--brand-border: 37 99 235;
--brand-accent: 34 197 94;
```

## Utility Classes

Predefined utility classes for common brand patterns:

- `bg-brand` - Primary brand background
- `bg-brand-hover:hover` - Hover state for brand background
- `bg-brand-light` - Light brand background
- `text-brand` - Brand color text
- `text-brand-muted` - Muted brand text
- `border-brand` - Brand border color
- `text-brand-accent` - Accent color text

## Accessibility Compliance

All critical color combinations meet WCAG AA contrast requirements:

### Text on Background

- **Primary text on light backgrounds**: `#0f172a` on `#ffffff` (Ratio: 17.85:1) ✅
- **Secondary text on light backgrounds**: `#475569` on `#ffffff` (Ratio: 7.58:1) ✅
- **Tertiary text on light backgrounds**: `#64748b` on `#ffffff` (Ratio: 4.76:1) ✅
- **Brand text on brand background**: `#ffffff` on `#2563eb` (Ratio: 5.17:1) ✅
- **Brand text on brand hover**: `#ffffff` on `#1d4ed8` (Ratio: 6.70:1) ✅

### Interactive Elements

- **Primary buttons**: White text on brand blue background (5.17:1) ✅
- **Primary button hover**: White text on darker blue (6.70:1) ✅
- **Secondary buttons**: Brand text on light background (5.17:1) ✅
- **Links**: Brand blue with sufficient contrast (5.17:1) ✅

### Semantic Colors

Semantic colors are designed for use with appropriate backgrounds:

- **Success states**: Dark green on light backgrounds or white on green backgrounds
- **Warning states**: Dark amber on light backgrounds or white on amber backgrounds  
- **Error states**: Dark red on light backgrounds or white on red backgrounds
- **Info states**: Brand blue on light backgrounds or white on blue backgrounds

### Recommended Usage Patterns

```jsx
// Good: Semantic colors with backgrounds
<div className="bg-success text-white">Success message</div>
<div className="bg-error-light text-semantic-error border-error">Error alert</div>

// Good: Status indicators with icons
<span className="text-success">✓</span>
<span className="text-warning">⚠</span>

// Avoid: Low contrast semantic text alone
<span className="text-semantic-warning">Warning text</span> // Use with background
```

## Usage Guidelines

### Primary Actions

Use brand tokens for primary CTAs and important interactions:

```jsx
<Button variant="brand">Primary Action</Button>
<Link className="text-brand hover:text-brand-hover">Brand Link</Link>
```

### Brand Backgrounds

For sections that need brand presence:

```jsx
<section className="bg-brand text-brand">
  <h2>Brand Section</h2>
</section>
```

### Accent Elements

Use accent color for highlights and success states:

```jsx
<span className="text-brand-accent">Highlight</span>
<div className="w-12 h-12 bg-brand-light rounded-lg">
  <span className="text-brand">Icon</span>
</div>
```

## Component Integration

### Button Variants

- `variant="brand"` - Primary brand button with white text
- `variant="brand-outline"` - Outlined brand button with brand text

### Navigation

Active navigation items use `text-brand` color
Hover states use `hover:text-brand`

### Forms

Focus rings use `focus:ring-brand` for consistency
Form validation states use semantic colors

## Meta Theme Colors

The brand colors are properly configured in:

- `manifest.json` theme_color: `#3b82f6`
- Browser meta tags for consistent mobile browser UI
- Favicon colors for brand consistency

## Extending the Palette

When adding new colors:

1. Follow the existing naming convention
2. Ensure WCAG AA compliance (4.5:1 for normal text, 3:1 for large text)
3. Add corresponding CSS variables
4. Update utility classes if needed
5. Test across light and dark themes

## File Structure

```
src/styles/tokens/
├── brand.ts     # TypeScript token definitions
├── brand.json   # JSON token definitions
└── README.md    # This documentation

app/
└── globals.css  # CSS variables and utility classes
```

## Implementation Notes

- All tokens are integrated with Tailwind CSS configuration
- CSS variables use RGB format for better alpha channel support
- Semantic tokens provide clear intent and reduce hard-coded values
- Component variants ensure consistent brand application
- Accessibility is built into the token system

This token system ensures brand consistency while maintaining flexibility for future design evolution.