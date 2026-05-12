import { OLLAMA_CONFIG } from '../config/index.js';
import { z } from 'zod';

export async function* streamAIResponse(prompt: string, diff: string) {
  const fullPrompt = `${prompt}\n\nDiff to analyze:\n${diff}`;

  const response = await fetch(`${OLLAMA_CONFIG.baseUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: OLLAMA_CONFIG.model,
      prompt: fullPrompt,
      stream: true,
      format: 'json',
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama error: ${response.statusText}`);
  }

  const reader = response.body?.getReader();
  const decoder = new TextDecoder();

  if (!reader) return;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split('\n');
    
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const json = JSON.parse(line);
        if (json.response) {
          yield json.response;
        }
      } catch (e) {
        // Partial JSON chunk, skip
      }
    }
  }
}

export async function generateAIResponse<T>(prompt: string, diff: string, schema?: z.ZodType<T>): Promise<T> {
  const fullPrompt = `${prompt}\n\nDiff to analyze:\n${diff}`;

  try {
    const response = await fetch(`${OLLAMA_CONFIG.baseUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: OLLAMA_CONFIG.model,
        prompt: fullPrompt,
        stream: false,
        format: 'json',
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const data = await response.json();
    let jsonString = data.response.trim();

    const jsonMatch = jsonString.match(/```json?\s*([\s\S]*?)```/);
    if (jsonMatch) jsonString = jsonMatch[1];

    let parsed = JSON.parse(jsonString);
    if (schema instanceof z.ZodArray && !Array.isArray(parsed)) {
      parsed = [parsed];
    }

    if (schema) return schema.parse(parsed);
    return parsed as T;
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('fetch failed')) {
        throw new Error('Ollama is not running. Please start Ollama first.');
      }
      throw error;
    }
    throw new Error('An unexpected AI error occurred.');
  }
}
