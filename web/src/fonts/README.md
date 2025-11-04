# Font License Placeholder

This directory should contain WOFF2 font files with appropriate licenses.

## Required Fonts:
- Primary font (e.g., Inter): Regular, Medium, Semibold, Bold weights
- Secondary/Mono font (e.g., JetBrains Mono): Regular, Medium weights

## License Requirements:
- Ensure fonts have appropriate web licenses
- Include LICENSE files for each font family
- Document font sources and usage rights

## File Structure:
```
fonts/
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

## Next Steps:
1. Download fonts from Google Fonts or other sources
2. Convert to WOFF2 format using tools like fontforge or online converters
3. Optimize for web (subset to Latin characters unless other languages needed)
4. Add appropriate license files
5. Update font configuration in app/layout.tsx
```