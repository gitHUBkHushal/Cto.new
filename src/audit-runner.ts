#!/usr/bin/env node

import { promises as fs } from 'fs';
import { join } from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';
import puppeteer from 'puppeteer';
import type { AuditConfig, AuditSummary, LighthouseResult, PsiResult, AxeResult } from '../types/audit.js';

const execAsync = promisify(exec);

const DEFAULT_URL = 'https://www.nexusprideit.co.in/';

class AuditRunner {
  private config: AuditConfig;

  constructor() {
    const url = process.env.AUDIT_URL || DEFAULT_URL;
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const outputDir = join(process.cwd(), 'audits', timestamp);

    this.config = {
      url,
      outputDir,
      timestamp
    };
  }

  async ensureOutputDir(): Promise<void> {
    await fs.mkdir(this.config.outputDir, { recursive: true });
  }

  async runLighthouse(): Promise<LighthouseResult> {
    console.log(`🔍 Running Lighthouse audit for ${this.config.url}...`);
    
    const outputPath = join(this.config.outputDir, 'lighthouse');
    
    const cmd = `npx lighthouse "${this.config.url}" --output=json --output=html --output-path="${outputPath}" --chrome-flags="--headless" --quiet`;
    
    try {
      await execAsync(cmd);
      const result = await fs.readFile(outputPath + '.report.json', 'utf-8');
      return JSON.parse(result) as LighthouseResult;
    } catch (error) {
      console.error('❌ Lighthouse audit failed:', error);
      throw error;
    }
  }

  async runPageSpeedInsights(): Promise<PsiResult> {
    console.log(`⚡ Running PageSpeed Insights audit for ${this.config.url}...`);
    
    const outputPath = join(this.config.outputDir, 'psi.json');
    
    // Try without API key first (public quota)
    let cmd = `npx psi "${this.config.url}" --output=json --strategy=mobile`;
    
    try {
      await execAsync(cmd);
      const result = await fs.readFile(outputPath, 'utf-8');
      return JSON.parse(result) as PsiResult;
    } catch (error: any) {
      if (error.stderr?.includes('API key not valid') || error.stderr?.includes('quota') || error.stderr?.includes('Quota exceeded')) {
        console.warn('⚠️ PSI quota exceeded or API key required, skipping PageSpeed Insights');
        console.log('💡 To enable PSI, get a free API key from Google Cloud Console');
        
        // Create a placeholder result
        const placeholderResult = {
          lighthouseResult: {
            lighthouseVersion: 'N/A',
            requestedUrl: this.config.url,
            finalUrl: this.config.url,
            fetchTime: new Date().toISOString(),
            categories: {},
            audits: {}
          },
          loadingExperience: {
            id: 'loading-experience',
            metrics: {},
            overall_category: 'unknown'
          },
          originLoadingExperience: null
        };
        
        await fs.writeFile(outputPath, JSON.stringify(placeholderResult, null, 2));
        return placeholderResult as PsiResult;
      }
      throw error;
    }
  }

  async runAxe(): Promise<AxeResult> {
    console.log(`♿ Running accessibility audit for ${this.config.url}...`);
    
    const outputPath = join(this.config.outputDir, 'axe.json');
    
    let browser;
    try {
      browser = await puppeteer.launch({ 
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
      const page = await browser.newPage();
      
      await page.goto(this.config.url, { waitUntil: 'networkidle2' });
      
      // Inject axe-core
      await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
      
      // Run axe-core
      const results = await page.evaluate(() => {
        return (window as any).axe.run({
          tags: ['wcag2a', 'wcag2aa', 'wcag21aa']
        });
      }) as any;
      
      // Convert to our expected format
      const axeResult: AxeResult = {
        violations: results.violations.map((violation: any) => ({
          id: violation.id,
          impact: violation.impact || 'moderate',
          tags: violation.tags,
          description: violation.description,
          help: violation.help,
          helpUrl: violation.helpUrl,
          nodes: violation.nodes.map((node: any) => ({
            html: node.html,
            target: node.target,
            failureSummary: node.failureSummary
          }))
        })),
        passes: results.passes,
        incomplete: results.incomplete,
        inapplicable: results.inapplicable
      };
      
      await fs.writeFile(outputPath, JSON.stringify(axeResult, null, 2));
      return axeResult;
    } catch (error) {
      console.error('❌ Accessibility audit failed:', error);
      throw error;
    } finally {
      if (browser) {
        await browser.close();
      }
    }
  }

  extractLighthouseSummary(result: LighthouseResult) {
    const categories = result.categories;
    return {
      performance: categories.performance?.score || 0,
      accessibility: categories.accessibility?.score || 0,
      bestPractices: categories['best-practices']?.score || 0,
      seo: categories.seo?.score || 0
    };
  }

  extractPsiSummary(result: PsiResult) {
    const lighthouse = this.extractLighthouseSummary(result.lighthouseResult);
    return {
      performance: lighthouse.performance,
      loadingExperience: result.loadingExperience?.overall_category || 'unknown'
    };
  }

  extractAxeSummary(result: AxeResult) {
    const violations = result.violations || [];
    const impactCounts = violations.reduce((acc, violation) => {
      const impact = violation.impact || 'minor';
      acc[impact] = (acc[impact] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      violations: violations.length,
      critical: impactCounts.critical || 0,
      serious: impactCounts.serious || 0,
      moderate: impactCounts.moderate || 0,
      minor: impactCounts.minor || 0
    };
  }

  generateSummary(
    lighthouseResult?: LighthouseResult,
    psiResult?: PsiResult,
    axeResult?: AxeResult
  ): AuditSummary {
    return {
      timestamp: this.config.timestamp,
      url: this.config.url,
      ...(lighthouseResult && { lighthouse: this.extractLighthouseSummary(lighthouseResult) }),
      ...(psiResult && { psi: this.extractPsiSummary(psiResult) }),
      ...(axeResult && { axe: this.extractAxeSummary(axeResult) })
    };
  }

  printSummary(summary: AuditSummary): void {
    console.log('\n📊 AUDIT SUMMARY');
    console.log('='.repeat(50));
    console.log(`📅 Timestamp: ${summary.timestamp}`);
    console.log(`🌐 URL: ${summary.url}`);
    console.log('');

    if (summary.lighthouse) {
      console.log('🔍 Lighthouse Results:');
      console.log(`  Performance: ${(summary.lighthouse.performance * 100).toFixed(0)}%`);
      console.log(`  Accessibility: ${(summary.lighthouse.accessibility * 100).toFixed(0)}%`);
      console.log(`  Best Practices: ${(summary.lighthouse.bestPractices * 100).toFixed(0)}%`);
      console.log(`  SEO: ${(summary.lighthouse.seo * 100).toFixed(0)}%`);
      console.log('');
    }

    if (summary.psi) {
      console.log('⚡ PageSpeed Insights Results:');
      console.log(`  Performance: ${(summary.psi.performance * 100).toFixed(0)}%`);
      console.log(`  Loading Experience: ${summary.psi.loadingExperience}`);
      console.log('');
    }

    if (summary.axe) {
      console.log('♿ Accessibility Results:');
      console.log(`  Total Violations: ${summary.axe.violations}`);
      console.log(`  Critical: ${summary.axe.critical}`);
      console.log(`  Serious: ${summary.axe.serious}`);
      console.log(`  Moderate: ${summary.axe.moderate}`);
      console.log(`  Minor: ${summary.axe.minor}`);
      console.log('');
    }

    console.log(`📁 Reports saved to: ${this.config.outputDir}`);
  }

  async saveSummary(summary: AuditSummary): Promise<void> {
    const summaryPath = join(this.config.outputDir, 'summary.json');
    await fs.writeFile(summaryPath, JSON.stringify(summary, null, 2));
  }

  async runAudit(type: string): Promise<void> {
    console.log(`🚀 Starting ${type} audit for ${this.config.url}`);
    console.log(`📁 Output directory: ${this.config.outputDir}`);
    
    await this.ensureOutputDir();

    let lighthouseResult: LighthouseResult | undefined;
    let psiResult: PsiResult | undefined;
    let axeResult: AxeResult | undefined;

    try {
      switch (type) {
        case 'lighthouse':
          lighthouseResult = await this.runLighthouse();
          break;
        case 'psi':
          psiResult = await this.runPageSpeedInsights();
          break;
        case 'axe':
          axeResult = await this.runAxe();
          break;
        case 'all':
          lighthouseResult = await this.runLighthouse();
          psiResult = await this.runPageSpeedInsights();
          axeResult = await this.runAxe();
          break;
        default:
          throw new Error(`Unknown audit type: ${type}`);
      }

      const summary = this.generateSummary(lighthouseResult, psiResult, axeResult);
      await this.saveSummary(summary);
      this.printSummary(summary);

      console.log('\n✅ Audit completed successfully!');
    } catch (error) {
      console.error('\n❌ Audit failed:', error);
      process.exit(1);
    }
  }
}

async function main() {
  const auditType = process.argv[2];
  
  if (!auditType) {
    console.error('Usage: npm run audit:<type> or node src/audit-runner.ts <type>');
    console.error('Available types: lighthouse, psi, axe, all');
    process.exit(1);
  }

  const runner = new AuditRunner();
  await runner.runAudit(auditType);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}