/** @type {import('tailwindcss').Config} */
const { brandTokens } = require('./src/styles/tokens/brand')

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: brandTokens.colors,
      fontFamily: brandTokens.typography.fontFamily,
      fontSize: brandTokens.typography.fontSize,
      fontWeight: brandTokens.typography.fontWeight,
      letterSpacing: brandTokens.typography.letterSpacing,
      spacing: brandTokens.spacing,
      borderRadius: brandTokens.borderRadius,
      boxShadow: brandTokens.shadows,
      screens: brandTokens.breakpoints,
      zIndex: brandTokens.zIndex,
      transitionDuration: brandTokens.animation.duration,
      transitionTimingFunction: brandTokens.animation.easing,
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}