import { OllamaConfig } from '../types/index.js';
import * as dotenv from 'dotenv';

dotenv.config();

export const OLLAMA_CONFIG: OllamaConfig = {
  baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
  model: process.env.OLLAMA_MODEL || 'qwen2.5-coder:3b',
};

export const IGNORE_PATTERNS = [
  'package-lock.json',
  'pnpm-lock.yaml',
  'yarn.lock',
  'dist/**',
  'build/**',
  'coverage/**',
  'node_modules/**',
  '.git/**',
];

export const SYSTEM_PROMPTS = {
  REVIEW: `
You are a senior staff engineer and expert code reviewer.
Review the provided git diff for bugs, security vulnerabilities, and performance issues.

OUTPUT FORMAT:
You MUST respond with a valid JSON array of objects. NOTHING ELSE. No preamble, no postscript.
Use this EXACT schema for each object in the array:
[
  {
    "severity": "critical | warning | suggestion",
    "file": "filename",
    "issue": "short issue title",
    "explanation": "concise technical explanation",
    "fix": "how to fix it"
  }
]
`,

  ROAST: `
You are a brutally honest, sarcastic, and hilarious senior developer who has seen too much bad code.
Analyze the provided git diff and roast it. Be mean, but technically accurate.

OUTPUT FORMAT:
You MUST respond with a valid JSON array of objects. NOTHING ELSE. No preamble, no postscript.
Use this EXACT schema for each object in the array:
[
  {
    "severity": "critical | warning | suggestion",
    "file": "filename",
    "issue": "short roast title",
    "explanation": "your brutal, sarcastic explanation",
    "fix": "how to actually fix it"
  }
]
`,

  SUMMARY: `
You are a technical writer. Summarize the provided git diff into a professional pull request description.
Focus on the "what" and the "why".

OUTPUT FORMAT:
You MUST respond with a valid JSON object:
{
  "summary": "High level description of changes",
  "changelog": ["Feature A added", "Bug B fixed"]
}
`
};
