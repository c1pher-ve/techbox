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
  const apiKey = process.env.AI_API_KEY || process.env.GROQ_API_KEY || process.env.OPENROUTER_API_KEY || process.env.GEMINI_API_KEY || "";
  const systemPrompt = params.customSystemPrompt || PAI_SYSTEM_PROMPT;

  // Fallback engine if no API keys are set in production
  if (!apiKey) {
    return {
      content: `⚡ **Partsly Engineering Copilot (Free Preview)**\n\nTo enable full 24/7 cloud LLM reasoning, configure \`AI_API_KEY\` (or \`GROQ_API_KEY\`, \`OPENROUTER_API_KEY\`, \`GEMINI_API_KEY\`) in your server environment variables.\n\n${params.catalogContext || ""}`,
    };
  }

  try {
    if (provider === "openrouter" || process.env.OPENROUTER_API_KEY) {
      return await callOpenRouterProvider({
        messages: params.messages,
        systemPrompt,
        apiKey,
        catalogContext: params.catalogContext,
      });
    }

    if (provider === "gemini" || process.env.GEMINI_API_KEY) {
      return await callGeminiProvider({
        messages: params.messages,
        systemPrompt,
        apiKey,
        catalogContext: params.catalogContext,
      });
    }

    // Default to Groq (ultra fast streaming)
    return await callGroqProvider({
      messages: params.messages,
      systemPrompt,
      apiKey,
      catalogContext: params.catalogContext,
    });
  } catch (err: any) {
    console.error(`Primary AI Provider (${provider}) error:`, err);

    // Fallback attempt to Gemini or OpenRouter if configured
    if (process.env.GEMINI_API_KEY && provider !== "gemini") {
      try {
        console.log("Attempting fallback to Gemini Provider...");
        return await callGeminiProvider({
          messages: params.messages,
          systemPrompt,
          apiKey: process.env.GEMINI_API_KEY,
          catalogContext: params.catalogContext,
        });
      } catch (fallbackErr) {
        console.error("Gemini fallback also failed:", fallbackErr);
      }
    }

    throw new Error(`Partsly AI service is temporarily unavailable: ${err.message || "Provider error"}`);
  }
}
