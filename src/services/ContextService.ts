import { promises as fs } from 'fs';
import path from 'path';

export interface ProjectContext {
  frameworks: string[];
  languages: string[];
  isTypeScript: boolean;
  dependencies: string[];
  structure: string[];
}

export async function saveContext(context: ProjectContext) {
  const dir = path.join(process.cwd(), '.diffmind');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'context.json'), JSON.stringify(context, null, 2));
}

export async function loadContext(): Promise<ProjectContext | null> {
  try {
    const data = await fs.readFile(path.join(process.cwd(), '.diffmind', 'context.json'), 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    return null;
  }
}

export async function getProjectContext(): Promise<ProjectContext> {
  const cached = await loadContext();
  if (cached) return cached;

  const context: ProjectContext = {
    frameworks: [],
    languages: [],
    isTypeScript: false,
    dependencies: [],
    structure: [],
  };

  try {
    // Check package.json
    const packageJsonPath = path.join(process.cwd(), 'package.json');
    const packageJsonStr = await fs.readFile(packageJsonPath, 'utf-8');
    const packageJson = JSON.parse(packageJsonStr);
    
    const deps = { ...packageJson.dependencies, ...packageJson.devDependencies };
    context.dependencies = Object.keys(deps);

    if (deps['react']) context.frameworks.push('React');
    if (deps['next']) context.frameworks.push('Next.js');
    if (deps['express']) context.frameworks.push('Express');
    if (deps['tailwindcss']) context.frameworks.push('Tailwind CSS');
    if (deps['typescript']) {
      context.isTypeScript = true;
      context.languages.push('TypeScript');
    } else {
      context.languages.push('JavaScript');
    }

    // Check structure
    const files = await fs.readdir(process.cwd());
    context.structure = files;

    if (files.includes('tsconfig.json')) context.isTypeScript = true;
    
  } catch (e) {
    // Fallback if no package.json
  }

  return context;
}
