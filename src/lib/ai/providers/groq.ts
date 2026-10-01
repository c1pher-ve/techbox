import { AIResponse, ChatMessage } from "../types";

export async function callGroqProvider(params: {
  messages: ChatMessage[];
  systemPrompt: string;
  apiKey: string;
  modelName?: string;
  catalogContext?: string;
}): Promise<AIResponse> {
  const apiKey = params.apiKey || process.env.GROQ_API_KEY || process.env.AI_API_KEY;
  const model = params.modelName || process.env.AI_MODEL_NAME || "llama-3.3-70b-versatile";

  if (!apiKey) {
    throw new Error("GROQ_API_KEY / AI_API_KEY is missing from server environment.");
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

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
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
    console.error("Groq API error response:", errorText);
    throw new Error(`Groq API returned HTTP ${response.status}: ${errorText}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || "No response generated from Groq provider.";

  return {
    content,
    tokensUsed: {
      promptTokens: data.usage?.prompt_tokens || 0,
      completionTokens: data.usage?.completion_tokens || 0,
      totalTokens: data.usage?.total_tokens || 0,
    },
  };
}
