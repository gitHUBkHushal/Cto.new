# Site Audit Tooling

A comprehensive Node.js-based workspace for auditing website performance, accessibility, and SEO using industry-standard tools.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm 8+ (recommended) or npm

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd site-audit-tooling

# Install dependencies
pnpm install

# Or with npm
npm install
```

### Running Audits

#### Default Target
By default, all audits target `https://www.nexusprideit.co.in/`.

#### Available Commands

```bash
# Run individual audits
pnpm audit:lighthouse    # Lighthouse performance audit
pnpm audit:psi           # PageSpeed Insights API audit  
pnpm audit:axe           # Accessibility audit with axe-core

# Run all audits sequentially
pnpm audit:all

# Custom URL (environment variable)
AUDIT_URL="https://example.com" pnpm audit:all
```

## 📁 Report Structure

Audit reports are organized by timestamp in the `audits/` directory:

```
audits/
├── 2024-01-15T10-30-45-123Z/     # ISO timestamp folder
│   ├── lighthouse.html          # Lighthouse HTML report
│   ├── lighthouse.json          # Lighthouse raw data
│   ├── psi.json                 # PageSpeed Insights data
│   ├── axe.json                 # Accessibility scan results
│   └── summary.json             # Consolidated summary
└── 2024-01-15T11-45-22-456Z/    # Another timestamp
    └── ...
```

## 📊 Understanding Reports

### Lighthouse Results
- **Performance**: Core Web Vitals and loading speed
- **Accessibility**: WCAG compliance checks
- **Best Practices**: Modern web development standards
- **SEO**: Search engine optimization basics

### PageSpeed Insights
- **Performance Score**: Field data from real users
- **Loading Experience**: Real-world performance classification
- **Optimization Suggestions**: Specific improvement recommendations

### Accessibility (axe-core)
- **Critical**: Issues that completely block users
- **Serious**: Major barriers affecting user experience
- **Moderate**: Minor accessibility concerns
- **Minor**: Small improvements for better accessibility

## 🔧 Configuration

### Environment Variables
- `AUDIT_URL`: Override the default target URL
  ```bash
  AUDIT_URL="https://your-site.com" pnpm audit:all
  ```

### Customizing Audits
You can modify audit parameters in `src/audit-runner.ts`:
- Chrome flags for Lighthouse
- PageSpeed Insights API strategy (mobile/desktop)
- axe-core WCAG tags and rules

## 📈 Comparing Results

### Manual Comparison
1. Run audits at different timestamps
2. Compare `summary.json` files across folders
3. Track improvements in scores and violation counts

### Example Comparison Workflow
```bash
# Initial audit
pnpm audit:all

# After making improvements
# (wait for new timestamp)
pnpm audit:all

# Compare results
diff audits/2024-01-15T10-30-45-123Z/summary.json \
     audits/2024-01-15T11-45-22-456Z/summary.json
```

## 🔄 Timestamp Rotation

The system automatically creates new timestamped folders for each audit run. To manage storage:

### Cleanup Old Reports
```bash
# Remove reports older than 30 days
find audits/ -type d -mtime +30 -exec rm -rf {} +

# Keep only last 5 audit runs
ls -dt audits/*/ | tail -n +6 | xargs rm -rf
```

### Manual Timestamp Override
```bash
# Use custom timestamp
AUDIT_TIMESTAMP="baseline-2024" pnpm audit:all
```

## 🛠️ In-Place Optimization

If you have access to the target site's repository, you can use this tooling for continuous optimization:

### Integration Options

1. **Pre-commit Hooks**: Run audits before code changes
2. **CI/CD Pipeline**: Automate audits in deployment workflows
3. **Local Development**: Real-time feedback during development

### Example Pre-commit Hook
```bash
#!/bin/sh
# .git/hooks/pre-commit

echo "Running quick accessibility audit..."
pnpm audit:axe

if [ $? -ne 0 ]; then
  echo "❌ Accessibility issues found. Please fix before committing."
  exit 1
fi
```

## 📋 Extending the Tooling

### Adding New Audit Types
1. Install additional dependencies in `package.json`
2. Create new audit methods in `src/audit-runner.ts`
3. Add new npm scripts to `package.json`
4. Update TypeScript types in `types/audit.ts`

### Custom Report Formats
Modify the `generateSummary()` and `printSummary()` methods to:
- Export CSV data
- Generate custom HTML templates
- Send notifications to Slack/Discord
- Create performance trend charts

### Example: Adding Bundle Analysis
```bash
# Install bundle analyzer
pnpm add -D webpack-bundle-analyzer

# Add to package.json scripts
"audit:bundle": "webpack-bundle-analyzer dist/static/js/*.js"
```

## 🐛 Troubleshooting

### Common Issues

1. **Chrome/Chromium not found**
   ```bash
   # Install Google Chrome
   sudo apt-get update
   sudo apt-get install -y google-chrome-stable
   ```

2. **PageSpeed Insights API quota exceeded**
   - The tool uses a public API key with limited quota
   - For production use, get your own API key from Google Cloud Console

3. **Network timeouts**
   ```bash
   # Increase timeout for slow sites
   export LH_TIMEOUT=300000  # 5 minutes
   ```

4. **Permission denied creating reports**
   ```bash
   # Ensure write permissions
   chmod 755 audits/
   ```

### Debug Mode
Run with verbose logging:
```bash
DEBUG=* pnpm audit:lighthouse
```

## 📚 Dependencies

| Tool | Purpose | Version |
|------|---------|---------|
| Lighthouse | Performance, accessibility, SEO audit | ^11.4.0 |
| PageSpeed Insights | Real-world performance data | ^4.0.0 |
| axe-core | Accessibility testing | ^4.8.0 |
| TypeScript | Type safety and development experience | ^5.3.0 |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add your improvements
4. Include tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🔗 Related Resources

- [Lighthouse Documentation](https://developer.chrome.com/docs/lighthouse/)
- [PageSpeed Insights API](https://developers.google.com/speed/docs/insights/v5/get-started)
- [axe-core Documentation](https://www.deque.com/axe/core-documentation/)
- [Web Performance Best Practices](https://web.dev/performance/)