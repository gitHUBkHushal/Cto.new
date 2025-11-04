#!/usr/bin/env node

/**
 * Contrast Ratio Validation Script
 * Validates that our brand color combinations meet WCAG AA requirements
 */

const colors = {
  // Brand colors
  brandBackground: '#2563eb',
  brandBackgroundHover: '#1d4ed8',
  brandText: '#ffffff',
  brandAccent: '#059669',
  
  // Text colors
  textPrimary: '#0f172a',
  textSecondary: '#475569',
  textTertiary: '#64748b',
  
  // Background colors
  bgPrimary: '#ffffff',
  bgSecondary: '#f8fafc',
  bgTertiary: '#f1f5f9',
  
  // Semantic colors
  success: '#059669',
  warning: '#d97706',
  error: '#dc2626',
  info: '#2563eb',
}

/**
 * Convert hex to RGB
 */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null
}

/**
 * Calculate relative luminance
 */
function getLuminance(r, g, b) {
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

/**
 * Calculate contrast ratio
 */
function getContrastRatio(color1, color2) {
  const rgb1 = hexToRgb(color1)
  const rgb2 = hexToRgb(color2)
  
  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b)
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b)
  
  const brightest = Math.max(lum1, lum2)
  const darkest = Math.min(lum1, lum2)
  
  return (brightest + 0.05) / (darkest + 0.05)
}

/**
 * Validate WCAG compliance
 */
function validateContrast(foreground, background, context) {
  const ratio = getContrastRatio(foreground, background)
  const wcagAA = ratio >= 4.5
  const wcagAALarge = ratio >= 3.0
  const wcagAAA = ratio >= 7.0
  
  return {
    context,
    foreground,
    background,
    ratio: ratio.toFixed(2),
    wcagAA,
    wcagAALarge,
    wcagAAA,
    status: wcagAA ? '✅ PASS' : '❌ FAIL'
  }
}

// Test critical color combinations
const tests = [
  // Primary text on backgrounds
  validateContrast(colors.textPrimary, colors.bgPrimary, 'Primary text on white background'),
  validateContrast(colors.textSecondary, colors.bgPrimary, 'Secondary text on white background'),
  validateContrast(colors.textTertiary, colors.bgPrimary, 'Tertiary text on white background'),
  
  // Brand text on brand backgrounds
  validateContrast(colors.brandText, colors.brandBackground, 'Brand text on brand background'),
  validateContrast(colors.brandText, colors.brandBackgroundHover, 'Brand text on brand hover'),
  
  // Brand accent on backgrounds
  validateContrast(colors.brandAccent, colors.bgPrimary, 'Brand accent on white background'),
  validateContrast(colors.brandAccent, colors.bgSecondary, 'Brand accent on light background'),
  
  // Semantic colors on white
  validateContrast(colors.success, colors.bgPrimary, 'Success text on white background'),
  validateContrast(colors.warning, colors.bgPrimary, 'Warning text on white background'),
  validateContrast(colors.error, colors.bgPrimary, 'Error text on white background'),
  validateContrast(colors.info, colors.bgPrimary, 'Info text on white background'),
]

console.log('🎨 Brand Color Contrast Validation')
console.log('=====================================\n')

let passCount = 0
let failCount = 0

tests.forEach(test => {
  console.log(`${test.status} ${test.context}`)
  console.log(`   Ratio: ${test.ratio}:1`)
  console.log(`   Colors: ${test.foreground} on ${test.background}`)
  console.log(`   WCAG AA: ${test.wcagAA ? '✅' : '❌'} (4.5:1)`)
  console.log(`   WCAG AAA: ${test.wcagAAA ? '✅' : '❌'} (7.0:1)`)
  console.log('')
  
  if (test.wcagAA) {
    passCount++
  } else {
    failCount++
  }
})

console.log('📊 Summary')
console.log('==========')
console.log(`✅ Passed: ${passCount}`)
console.log(`❌ Failed: ${failCount}`)
console.log(`📈 Success Rate: ${((passCount / tests.length) * 100).toFixed(1)}%`)

if (failCount > 0) {
  console.log('\n⚠️  Some color combinations fail WCAG AA requirements.')
  console.log('   Consider adjusting colors for better accessibility.')
  process.exit(1)
} else {
  console.log('\n🎉 All color combinations meet WCAG AA requirements!')
  process.exit(0)
}