import { promises as fs } from 'fs';
import { buildFixPrompt } from '../prompts/index.js';
import { generateAIResponse } from '../ai/ollama.js';
import { z } from 'zod';
import ora from 'ora';

const FixSchema = z.object({
  explanation: z.string(),
  fixedCode: z.string(),
});

export async function applyFix(file: string, issue: string) {
  const spinner = ora(`🛠️ Generating fix for ${file}...`).start();

  try {
    const originalContent = await fs.readFile(file, 'utf-8');
    const prompt = buildFixPrompt(issue, originalContent);
    
    const result = await generateAIResponse<{explanation: string, fixedCode: string}>(
      prompt, 
      '', 
      FixSchema
    );

    // Backup
    await fs.writeFile(`${file}.bak`, originalContent);
    
    // Apply fix
    await fs.writeFile(file, result.fixedCode);

    spinner.succeed(`Applied fix to ${file}`);
    return result.explanation;
  } catch (error) {
    spinner.fail(`Failed to fix ${file}`);
    throw error;
  }
}

export async function rollbackFix(file: string) {
  try {
    const backup = await fs.readFile(`${file}.bak`, 'utf-8');
    await fs.writeFile(file, backup);
    await fs.unlink(`${file}.bak`);
    return true;
  } catch (e) {
    return false;
  }
}
