import { getOllamaStatus, getInstalledModels } from './ModelService.js';
import { simpleGit } from 'simple-git';
import { OLLAMA_CONFIG } from '../config/index.js';

export interface DoctorReport {
  ollama: boolean;
  modelInstalled: boolean;
  gitRepo: boolean;
  configValid: boolean;
  issues: string[];
  suggestions: string[];
}

export async function runDoctor(): Promise<DoctorReport> {
  const report: DoctorReport = {
    ollama: false,
    modelInstalled: false,
    gitRepo: false,
    configValid: true,
    issues: [],
    suggestions: [],
  };

  // 1. Check Ollama
  report.ollama = await getOllamaStatus();
  if (!report.ollama) {
    report.issues.push('Ollama is not running');
    report.suggestions.push('Run "ollama serve" in a new terminal');
  }

  // 2. Check Model
  const models = await getInstalledModels();
  report.modelInstalled = models.some(m => m.name.includes(OLLAMA_CONFIG.model));
  if (!report.modelInstalled && report.ollama) {
    report.issues.push(`Model "${OLLAMA_CONFIG.model}" is not installed`);
    report.suggestions.push(`Run "ollama pull ${OLLAMA_CONFIG.model}"`);
  }

  // 3. Check Git
  const git = simpleGit();
  try {
    report.gitRepo = await git.checkIsRepo();
    if (!report.gitRepo) {
      report.issues.push('Not a git repository');
      report.suggestions.push('Run "git init" in your project folder');
    }
  } catch (e) {
    report.gitRepo = false;
  }

  return report;
}
