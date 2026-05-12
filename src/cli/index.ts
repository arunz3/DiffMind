import { Command } from 'commander';
import React from 'react';
import { render } from 'ink';
import { ReviewResult } from '../ui/ReviewResult.js';
import { SummaryResult } from '../ui/SummaryResult.js';
import { DoctorUI } from '../ui/DoctorUI.js';
import { ExplainUI } from '../ui/ExplainUI.js';
import { runReview } from '../services/ReviewService.js';
import { runSummary } from '../services/SummaryService.js';
import { runDoctor } from '../services/DoctorService.js';
import { explainFile } from '../services/ExplainService.js';
import { getInstalledModels } from '../services/ModelService.js';
import { applyFix } from '../services/FixService.js';
import { DiffConfig } from '../types/index.js';
import chalk from 'chalk';
import { promises as fs } from 'fs';
import path from 'path';

export const program = new Command();

program
  .name('diffmind')
  .description('World-class AI-native developer tool for premium code reviews')
  .version('3.0.0');

// --- Commands ---

program
  .command('review')
  .description('Elite multi-agent code review')
  .option('-s, --staged', 'Review staged changes')
  .option('--security', 'Focus on security')
  .option('--performance', 'Focus on performance')
  .option('--architecture', 'Focus on architecture')
  .option('--strict', 'Focus on strict best practices')
  .option('--mentor', 'Educational review mode')
  .option('--export', 'Export report')
  .action(async (options: DiffConfig) => {
    try {
      const review = await runReview(options);
      render(React.createElement(ReviewResult, { review }));
    } catch (error) {
      handleError(error);
    }
  });

program
  .command('dashboard')
  .description('Open Elite Engineering Dashboard')
  .action(async () => {
    try {
      // Run a quick scan to populate dashboard
      const review = await runReview({ staged: false, security: false });
      const { Dashboard } = await import('../ui/Dashboard.js');
      render(React.createElement(Dashboard, { stats: review.stats }));
    } catch (error) {
      handleError(error);
    }
  });

program
  .command('roast')
  .description('Brutally honest code review')
  .option('-s, --staged', 'Roast staged changes')
  .action(async (options: DiffConfig) => {
    try {
      const review = await runReview({ ...options, roast: true });
      render(React.createElement(ReviewResult, { review }));
    } catch (error) {
      handleError(error);
    }
  });

program
  .command('summary')
  .description('Generate PR-style summary')
  .option('-s, --staged', 'Summarize staged changes')
  .action(async (options: { staged: boolean }) => {
    try {
      const response = await runSummary(options.staged);
      render(React.createElement(SummaryResult, { response }));
    } catch (error) {
      handleError(error);
    }
  });

program
  .command('fix')
  .description('Intelligent autofix for review issues')
  .argument('<file>', 'File to fix')
  .argument('<issue>', 'Description of the issue')
  .action(async (file, issue) => {
    try {
      const explanation = await applyFix(file, issue);
      console.log(chalk.green(`\n✔ Fix applied: ${explanation}`));
    } catch (error) {
      handleError(error);
    }
  });

program
  .command('explain')
  .description('Explain file architecture and risks')
  .argument('<file>', 'File to explain')
  .action(async (file) => {
    try {
      const response = await explainFile(file);
      render(React.createElement(ExplainUI, { response }));
    } catch (error) {
      handleError(error);
    }
  });

program
  .command('doctor')
  .description('Verify local system health')
  .action(async () => {
    try {
      const report = await runDoctor();
      render(React.createElement(DoctorUI, { report }));
    } catch (error) {
      handleError(error);
    }
  });

program
  .command('models')
  .description('List installed Ollama models')
  .action(async () => {
    try {
      const models = await getInstalledModels();
      console.log(chalk.bold.cyan('\nInstalled Ollama Models:'));
      models.forEach(m => console.log(chalk.white(` - ${m.name} (${(m.size / 1e9).toFixed(1)} GB)`)));
    } catch (error) {
      handleError(error);
    }
  });

program
  .command('install-hooks')
  .description('Install Git pre-commit hooks for automated reviews')
  .action(async () => {
    try {
      const hookPath = path.join(process.cwd(), '.husky', 'pre-commit');
      const hookContent = 'npx diffmind review --staged --strict';
      await fs.writeFile(hookPath, hookContent);
      console.log(chalk.green('\n✔ Installed pre-commit hook in .husky/pre-commit'));
    } catch (error) {
      handleError(error);
    }
  });

program
  .command('init-ci')
  .description('Generate GitHub Action workflow')
  .action(async () => {
    const workflowDir = path.join(process.cwd(), '.github', 'workflows');
    await fs.mkdir(workflowDir, { recursive: true });
    const workflow = `
name: DiffMind Review
on: [push, pull_request]
jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - name: Run DiffMind Review
        run: npx diffmind review --strict
`;
    await fs.writeFile(path.join(workflowDir, 'diffmind.yml'), workflow);
    console.log(chalk.green('\n✔ Generated .github/workflows/diffmind.yml'));
  });

function handleError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  console.error('\n' + chalk.red.bold('✖ Error: ') + chalk.white(message));
  process.exit(1);
}
