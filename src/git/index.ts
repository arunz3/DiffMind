import { simpleGit } from 'simple-git';
import { IGNORE_PATTERNS } from '../config/index.js';
import { promises as fs } from 'fs';
import path from 'path';

export async function getGitDiff(staged: boolean = false): Promise<string> {
  const git = simpleGit();
  
  try {
    const isRepo = await git.checkIsRepo();
    if (!isRepo) {
      throw new Error('Not a git repository. Run "git init" first.');
    }

    // Get ignore rules from .diffmindignore
    let customIgnores: string[] = [];
    try {
      const ignoreFile = await fs.readFile(path.join(process.cwd(), '.diffmindignore'), 'utf-8');
      customIgnores = ignoreFile.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
    } catch (e) {
      // Ignore if file doesn't exist
    }

    const allIgnores = [...IGNORE_PATTERNS, ...customIgnores];
    
    // Get the diff
    const options = staged ? ['--staged'] : [];
    
    // Filter out ignored files in the diff command if possible, 
    // but simpler to get the full diff and filter it or just rely on git's pathspec
    // We'll use git pathspecs to exclude patterns
    const pathSpecs = allIgnores.map(p => `:(exclude)${p}`);
    
    const diff = await git.diff([...options, '--', '.', ...pathSpecs]);
    
    return diff;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Git error: ${error.message}`);
    }
    throw error;
  }
}

export async function getDiffStats() {
  const git = simpleGit();
  const summary = await git.diffSummary();
  return {
    changedFiles: summary.files.length,
    insertions: summary.insertions,
    deletions: summary.deletions,
  };
}
