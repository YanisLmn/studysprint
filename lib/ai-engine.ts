import { prompts, type GenerationType } from "@/lib/ai";
export async function generateWithAI(text: string, type: GenerationType) {
  const prompt = prompts[type] + "\n\n" + text;
  return null;
}
