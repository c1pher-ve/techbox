import { AIResponse, ChatMessage } from "../types";

export async function callOpenRouterProvider(params: {
  messages: ChatMessage[];
  systemPrompt: string;
  apiKey: string;
  modelName?: string;
  catalogContext?: string;
}): Promise<AIResponse> {
  const apiKey = params.apiKey || process.env.OPENROUTER_API_KEY || process.env.AI_API_KEY;
  const model = params.modelName || process.env.AI_MODEL_NAME || "deepseek/deepseek-r1:free";

  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY / AI_API_KEY is missing from server environment.");
  }

  const systemMessage = {
    role: "system",
    content: `${params.systemPrompt}${params.catalogContext || ""}`,
  };

  const formattedMessages = [
    systemMessage,
    ...params.messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  ];

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://partsly.in",
      "X-Title": "Partsly Engineering AI",
    },
    body: JSON.stringify({
      model,
      messages: formattedMessages,
      temperature: 0.4,
      max_tokens: Number(process.env.AI_MAX_OUTPUT_TOKENS || 2048),
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("OpenRouter API error response:", errorText);
    throw new Error(`OpenRouter API returned HTTP ${response.status}: ${errorText}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || "No response generated from OpenRouter provider.";

  return {
    content,
    tokensUsed: {
      promptTokens: data.usage?.prompt_tokens || 0,
      completionTokens: data.usage?.completion_tokens || 0,
      totalTokens: data.usage?.total_tokens || 0,
    },
  };
}
