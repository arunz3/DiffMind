import ora from 'ora';
import { getGitDiff } from '../git/index.js';
import { SYSTEM_PROMPTS } from '../config/index.js';
import { generateAIResponse } from '../ai/ollama.js';
import { SummaryResponse } from '../types/index.js';
import { z } from 'zod';

const SummarySchema = z.object({
  summary: z.string(),
  changelog: z.array(z.string()),
});

export async function runSummary(staged: boolean = false): Promise<SummaryResponse> {
  const spinner = ora('📝 Generating diff summary...').start();

  try {
    const diff = await getGitDiff(staged);
    
    if (!diff || diff.trim() === '') {
      spinner.stop();
      return { summary: 'No changes detected.', changelog: [] };
    }

    const response = await generateAIResponse<SummaryResponse>(
      SYSTEM_PROMPTS.SUMMARY, 
      diff, 
      SummarySchema
    );

    spinner.succeed('Summary generated!');
    return response;
  } catch (error) {
    spinner.fail('Summary generation failed');
    throw error;
  }
}
