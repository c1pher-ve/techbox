import { AIResponse, ChatMessage } from "../types";

export async function callGeminiProvider(params: {
  messages: ChatMessage[];
  systemPrompt: string;
  apiKey: string;
  modelName?: string;
  catalogContext?: string;
}): Promise<AIResponse> {
  const apiKey = params.apiKey || process.env.GEMINI_API_KEY || process.env.AI_API_KEY;
  const model = params.modelName || process.env.AI_MODEL_NAME || "gemini-1.5-flash";

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY / AI_API_KEY is missing from server environment.");
  }

  const systemPromptCombined = `${params.systemPrompt}${params.catalogContext || ""}`;

  const contents = params.messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPromptCombined }],
      },
      contents,
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: Number(process.env.AI_MAX_OUTPUT_TOKENS || 2048),
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Gemini API error response:", errorText);
    throw new Error(`Gemini API returned HTTP ${response.status}: ${errorText}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated from Gemini provider.";

  return {
    content: text,
    tokensUsed: {
      promptTokens: data.usageMetadata?.promptTokenCount || 0,
      completionTokens: data.usageMetadata?.candidatesTokenCount || 0,
      totalTokens: data.usageMetadata?.totalTokenCount || 0,
    },
  };
}
