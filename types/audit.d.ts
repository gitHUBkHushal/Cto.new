export interface AuditConfig {
    url: string;
    outputDir: string;
    timestamp: string;
}
export interface LighthouseResult {
    lighthouseVersion: string;
    requestedUrl: string;
    finalUrl: string;
    fetchTime: string;
    categories: {
        [key: string]: {
            id: string;
            title: string;
            description?: string;
            score?: number;
            supportedModes: string[];
            auditRefs: Array<{
                id: string;
                weight: number;
                group: string;
            }>;
        };
    };
    audits: {
        [key: string]: {
            id: string;
            title: string;
            description: string;
            score: number;
            scoreDisplayMode: string;
            numericValue?: number;
            numericUnit?: string;
            displayValue?: string;
        };
    };
}
export interface PsiResult {
    lighthouseResult: LighthouseResult;
    loadingExperience: {
        id: string;
        metrics: {
            [key: string]: {
                percentile: number;
                distributions: Array<{
                    min: number;
                    max: number;
                    proportion: number;
                }>;
            };
        };
        overall_category: string;
    };
    originLoadingExperience: any;
}
export interface AxeResult {
    violations: Array<{
        id: string;
        impact: string;
        tags: string[];
        description: string;
        help: string;
        helpUrl: string;
        nodes: Array<{
            html: string;
            target: string[];
            failureSummary: string;
        }>;
    }>;
    passes: any[];
    incomplete: any[];
    inapplicable: any[];
}
export interface AuditSummary {
    timestamp: string;
    url: string;
    lighthouse?: {
        performance: number;
        accessibility: number;
        bestPractices: number;
        seo: number;
    };
    psi?: {
        performance: number;
        loadingExperience: string;
    };
    axe?: {
        violations: number;
        critical: number;
        serious: number;
        moderate: number;
        minor: number;
    };
}
//# sourceMappingURL=audit.d.ts.map