import { readFile } from "node:fs/promises";
import path from "node:path";

export type PromptFileName = "diagnose.v1.md" | "rewrite-experience.v1.md" | "match-job.v1.md";

const promptCache = new Map<PromptFileName, string>();

export async function loadPrompt(fileName: PromptFileName) {
  const cachedPrompt = promptCache.get(fileName);
  if (cachedPrompt) {
    return cachedPrompt;
  }

  const promptPath = path.join(process.cwd(), "src", "prompts", fileName);
  const prompt = await readFile(promptPath, "utf8");
  promptCache.set(fileName, prompt);
  return prompt;
}

export async function buildPrompt(fileName: PromptFileName, variables: Record<string, string | number>) {
  const template = await loadPrompt(fileName);

  return Object.entries(variables).reduce((prompt, [key, value]) => prompt.replaceAll(`{{${key}}}`, String(value)), template);
}
