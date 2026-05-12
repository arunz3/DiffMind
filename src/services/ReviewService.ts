import ora from 'ora';
import { getGitDiff } from '../git/index.js';
import { OLLAMA_CONFIG } from '../config/index.js';
import { DiffConfig, ReviewResponse, CodeReviewIssue, Severity } from '../types/index.js';
import { ReviewOrchestrator } from '../agents/Orchestrator.js';
import { getProjectContext } from './ContextService.js';
import { analyzeAST } from './ASTService.js';
import { promises as fs } from 'fs';
import path from 'path';

export async function runReview(config: DiffConfig): Promise<ReviewResponse> {
  const startTime = Date.now();
  const spinner = ora('🚀 Launching Elite Multi-Agent Pipeline...').start();

  try {
    const diff = await getGitDiff(config.staged);
    
    if (!diff || diff.trim() === '') {
      spinner.stop();
      return { issues: [] };
    }

    const context = await getProjectContext();
    const orchestrator = new ReviewOrchestrator();

    // 1. LLM Multi-Agent Review
    spinner.text = '🧠 Agents collaborating on analysis...';
    const llmIssues = await orchestrator.runMultiAgentReview(diff, context, config);

    // 2. AST Static Analysis
    spinner.text = '🔍 Running AST deep scan...';
    const astIssues: CodeReviewIssue[] = [];
    
    // Simple heuristic: get filenames from diff to run AST on
    const files = (diff.match(/^diff --git a\/(.+?) b\//gm) || [])
      .map(line => line.split(' b/')[1].trim());

    for (const file of files) {
      try {
        const content = await fs.readFile(path.join(process.cwd(), file), 'utf-8');
        const fileAstIssues = analyzeAST(file, content);
        astIssues.push(...fileAstIssues);
      } catch (e) {
        // Skip files that can't be read or aren't TS/JS
      }
    }

    const allIssues = [...llmIssues, ...astIssues];
    const durationMs = Date.now() - startTime;
    
    const counts: Record<Severity, number> = {
      critical: 0,
      warning: 0,
      suggestion: 0,
    };

    allIssues.forEach(issue => {
      counts[issue.severity]++;
    });

    spinner.succeed(`Elite review complete in ${(durationMs / 1000).toFixed(1)}s`);

    return {
      issues: allIssues,
      stats: {
        filesAnalyzed: files.length,
        linesChanged: (diff.match(/^[+-]/gm) || []).length,
        durationMs,
        model: OLLAMA_CONFIG.model,
        counts,
      }
    };
  } catch (error) {
    spinner.fail('Elite review failed');
    throw error;
  }
}
