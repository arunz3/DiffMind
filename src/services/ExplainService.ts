import ora from 'ora';
import { promises as fs } from 'fs';
import { generateAIResponse } from '../ai/ollama.js';
import { buildExplainPrompt } from '../prompts/index.js';
import { ExplanationResponse } from '../types/index.js';
import { z } from 'zod';

const ExplainSchema = z.object({
  architecture: z.string(),
  risks: z.array(z.string()),
  complexity: z.string(),
  patterns: z.array(z.string()),
  insights: z.array(z.string()),
});

export async function explainFile(filePath: string): Promise<ExplanationResponse> {
  const spinner = ora(`📖 Reading architecture of ${filePath}...`).start();

  try {
    const content = await fs.readFile(filePath, 'utf-8');
    const prompt = buildExplainPrompt(filePath, content);
    
    const explanation = await generateAIResponse<ExplanationResponse>(
      prompt, 
      '', 
      ExplainSchema
    );

    spinner.succeed('Analysis complete!');
    return explanation;
  } catch (error) {
    spinner.fail('Explanation failed');
    throw error;
  }
}
