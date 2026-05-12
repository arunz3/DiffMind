import { SYSTEM_PROMPTS } from '../config/index.js';
import { ProjectContext } from '../services/ContextService.js';

export function buildReviewPrompt(
  security: boolean = false, 
  mode?: string, 
  context?: ProjectContext
): string {
  let prompt = SYSTEM_PROMPTS.REVIEW;

  if (mode === 'performance') {
    prompt += '\nSPECIAL FOCUS: Performance and efficiency. Look for O(n^2) loops, memory leaks, and unnecessary renders.';
  } else if (mode === 'architecture') {
    prompt += '\nSPECIAL FOCUS: Design patterns, clean architecture, and modularity.';
  } else if (mode === 'strict') {
    prompt += '\nSPECIAL FOCUS: Strict best practices, naming conventions, and lint-level perfection.';
  }

  if (context) {
    prompt += `\n\nPROJECT CONTEXT:
- Frameworks: ${context.frameworks.join(', ')}
- Languages: ${context.languages.join(', ')}
- Is TypeScript: ${context.isTypeScript}
- Dependencies: ${context.dependencies.slice(0, 10).join(', ')}...
`;
  }

  if (security || mode === 'security') {
    prompt += `
\nADDITIONAL SECURITY FOCUS:
- SQL Injection, XSS, CSRF
- Insecure dependencies
- Hardcoded secrets
- Improper auth/authz
`;
  }

  return prompt;
}

export function buildFixPrompt(issue: string, code: string): string {
  return `
Analyze the following code and fix the issue.
ISSUE: ${issue}
CODE:
${code}

Output ONLY a JSON object:
{
  "explanation": "Brief technical explanation of the fix",
  "fixedCode": "THE ENTIRE FILE CONTENT WITH THE FIX APPLIED. DO NOT TRUNCATE."
}
`;
}

export function buildExplainPrompt(file: string, content: string): string {
  return `
Analyze the following file's architecture, risks, and complexity.
FILE: ${file}
CONTENT:
${content}

Output ONLY a JSON object:
{
  "architecture": "A detailed plain text description of the architecture. DO NOT use nested objects.",
  "risks": ["risk 1", "risk 2"],
  "complexity": "low/medium/high",
  "patterns": ["pattern 1"],
  "insights": ["insight 1"]
}
`;
}
