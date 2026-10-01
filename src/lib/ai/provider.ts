import { AIResponse, ChatMessage } from "./types";
import { PAI_SYSTEM_PROMPT } from "./prompt";
import { callGroqProvider } from "./providers/groq";
import { callOpenRouterProvider } from "./providers/openrouter";
import { callGeminiProvider } from "./providers/gemini";

export async function executeAIInference(params: {
  messages: ChatMessage[];
  catalogContext?: string;
  customSystemPrompt?: string;
}): Promise<AIResponse> {
  const provider = (process.env.AI_PROVIDER || "groq").toLowerCase().trim();
  const systemPrompt = params.customSystemPrompt || PAI_SYSTEM_PROMPT;

  const groqKey = process.env.GROQ_API_KEY || (provider === "groq" ? process.env.AI_API_KEY : undefined);
  const openrouterKey = process.env.OPENROUTER_API_KEY || (provider === "openrouter" ? process.env.AI_API_KEY : undefined);
  const geminiKey = process.env.GEMINI_API_KEY || (provider === "gemini" ? process.env.AI_API_KEY : undefined);

  if (!groqKey && !openrouterKey && !geminiKey) {
    return {
      content: `⚡ **Partsly Engineering Copilot (Free Preview)**\n\nTo enable full 24/7 cloud LLM reasoning, configure \`AI_API_KEY\` (or \`GROQ_API_KEY\`, \`OPENROUTER_API_KEY\`, \`GEMINI_API_KEY\`) in your server environment variables.\n\n${params.catalogContext || ""}`,
    };
  }

  const errors: string[] = [];

  // 1. Try Selected Primary Provider
  if (provider === "openrouter" && openrouterKey) {
    try {
      return await callOpenRouterProvider({
        messages: params.messages,
        systemPrompt,
        apiKey: openrouterKey,
        catalogContext: params.catalogContext,
      });
    } catch (e: any) {
      errors.push(`OpenRouter: ${e.message || "Failed"}`);
    }
  } else if (provider === "gemini" && geminiKey) {
    try {
      return await callGeminiProvider({
        messages: params.messages,
        systemPrompt,
        apiKey: geminiKey,
        catalogContext: params.catalogContext,
      });
    } catch (e: any) {
      errors.push(`Gemini: ${e.message || "Failed"}`);
    }
  } else if (groqKey) {
    try {
      return await callGroqProvider({
        messages: params.messages,
        systemPrompt,
        apiKey: groqKey,
        catalogContext: params.catalogContext,
      });
    } catch (e: any) {
      errors.push(`Groq: ${e.message || "Failed"}`);
    }
  }

  // 2. Fallback to secondary providers if primary failed
  if (openrouterKey && !errors.some((err) => err.startsWith("OpenRouter"))) {
    try {
      console.log("Attempting fallback to OpenRouter Provider...");
      return await callOpenRouterProvider({
        messages: params.messages,
        systemPrompt,
        apiKey: openrouterKey,
        catalogContext: params.catalogContext,
      });
    } catch (e: any) {
      errors.push(`OpenRouter Fallback: ${e.message || "Failed"}`);
    }
  }

  if (geminiKey && !errors.some((err) => err.startsWith("Gemini"))) {
    try {
      console.log("Attempting fallback to Gemini Provider...");
      return await callGeminiProvider({
        messages: params.messages,
        systemPrompt,
        apiKey: geminiKey,
        catalogContext: params.catalogContext,
      });
    } catch (e: any) {
      errors.push(`Gemini Fallback: ${e.message || "Failed"}`);
    }
  }

  if (groqKey && !errors.some((err) => err.startsWith("Groq"))) {
    try {
      console.log("Attempting fallback to Groq Provider...");
      return await callGroqProvider({
        messages: params.messages,
        systemPrompt,
        apiKey: groqKey,
        catalogContext: params.catalogContext,
      });
    } catch (e: any) {
      errors.push(`Groq Fallback: ${e.message || "Failed"}`);
    }
  }

  throw new Error(`Partsly AI service is temporarily unavailable. All configured providers failed.`);
}
