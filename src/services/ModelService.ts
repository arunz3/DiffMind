import { OLLAMA_CONFIG } from '../config/index.js';

export interface OllamaModel {
  name: string;
  size: number;
  modified_at: string;
}

export async function getInstalledModels(): Promise<OllamaModel[]> {
  try {
    const response = await fetch(`${OLLAMA_CONFIG.baseUrl}/api/tags`);
    if (!response.ok) return [];
    const data = await response.json();
    return data.models.map((m: any) => ({
      name: m.name,
      size: m.size,
      modified_at: m.modified_at,
    }));
  } catch (e) {
    return [];
  }
}

export async function getOllamaStatus() {
  try {
    const response = await fetch(`${OLLAMA_CONFIG.baseUrl}/api/tags`);
    return response.ok;
  } catch (e) {
    return false;
  }
}
