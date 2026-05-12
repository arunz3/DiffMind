import { CodeReviewIssue, AgentType, DiffConfig, CodeReviewIssueSchema } from '../types/index.js';
import { generateAIResponse } from '../ai/ollama.js';
import { z } from 'zod';
import { ProjectContext } from '../services/ContextService.js';

export interface Agent {
  type: AgentType;
  name: string;
  getPrompt(context: ProjectContext): string;
}

export class ReviewOrchestrator {
  private agents: Agent[] = [];

  constructor() {
    const schemaRules = `
OUTPUT FORMAT:
You MUST respond with a valid JSON array of objects. NOTHING ELSE.
Each object in the array MUST match this schema:
{
  "severity": "critical" | "warning" | "suggestion",
  "file": "string",
  "issue": "string",
  "explanation": "string",
  "fix": "string"
}
`;

    this.agents = [
      {
        type: 'security',
        name: 'Shield-Agent',
        getPrompt: (ctx) => `You are an Elite Security Engineer. Scan the diff for vulnerabilities. ${JSON.stringify(ctx)} ${schemaRules}`,
      },
      {
        type: 'performance',
        name: 'Velocity-Agent',
        getPrompt: (ctx) => `You are a Performance Specialist. Scan the diff for bottlenecks. ${JSON.stringify(ctx)} ${schemaRules}`,
      },
      {
        type: 'architecture',
        name: 'Structure-Agent',
        getPrompt: (ctx) => `You are a Software Architect. Scan the diff for structural issues. ${JSON.stringify(ctx)} ${schemaRules}`,
      },
    ];
  }

  async runMultiAgentReview(diff: string, context: ProjectContext, config: DiffConfig): Promise<CodeReviewIssue[]> {
    const allIssues: CodeReviewIssue[] = [];

    const activeAgents = config.mode ? this.agents.filter(a => a.type === config.mode) : this.agents;

    for (const agent of activeAgents) {
      try {
        const prompt = agent.getPrompt(context);
        const issues = await generateAIResponse<CodeReviewIssue[]>(
          prompt,
          diff,
          z.array(CodeReviewIssueSchema)
        );

        issues.forEach(i => {
          allIssues.push({ ...i, agent: agent.name });
        });
      } catch (e) {
        // If one agent fails, continue with others for stability
        console.error(`Agent ${agent.name} failed:`, e instanceof Error ? e.message : String(e));
      }
    }

    return this.deduplicate(allIssues);
  }

  private deduplicate(issues: CodeReviewIssue[]): CodeReviewIssue[] {
    const seen = new Set<string>();
    return issues.filter(issue => {
      const key = `${issue.file}:${issue.issue}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
}
