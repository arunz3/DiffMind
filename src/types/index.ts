import { z } from 'zod';

export type Severity = 'critical' | 'warning' | 'suggestion';
export type AgentType = 'security' | 'performance' | 'architecture' | 'readability' | 'ast';

export const CodeReviewIssueSchema = z.object({
  severity: z.enum(['critical', 'warning', 'suggestion']),
  file: z.string(),
  issue: z.string(),
  explanation: z.string(),
  fix: z.string(),
  agent: z.string().optional(),
  confidence: z.number().optional().default(1.0),
  lineStart: z.number().optional(),
  lineEnd: z.number().optional(),
});

export type CodeReviewIssue = z.infer<typeof CodeReviewIssueSchema>;

export interface ReviewStats {
  filesAnalyzed: number;
  linesChanged: number;
  durationMs: number;
  model: string;
  counts: Record<Severity, number>;
  agentCounts?: Record<AgentType, number>;
}

export interface ReviewResponse {
  issues: CodeReviewIssue[];
  stats?: ReviewStats;
}

export interface DiffConfig {
  staged: boolean;
  security: boolean;
  roast?: boolean;
  mode?: 'performance' | 'architecture' | 'strict' | 'security' | 'mentor';
  export?: boolean;
  interactive?: boolean;
}

export interface OllamaConfig {
  baseUrl: string;
  model: string;
}

export interface SummaryResponse {
  summary: string;
  changelog: string[];
}

export interface ExplanationResponse {
  architecture: string;
  risks: string[];
  complexity: string;
  patterns: string[];
  insights: string[];
}
