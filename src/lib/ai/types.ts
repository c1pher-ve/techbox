export interface ChatMessage {
  id?: string;
  role: "user" | "assistant" | "system";
  content: string;
  metadata?: {
    suggestedProducts?: MatchedProduct[];
    bomItems?: BOMItem[];
    tokenUsage?: {
      promptTokens: number;
      completionTokens: number;
      totalTokens: number;
    };
  };
}

export interface MatchedProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  mrp: number;
  stock: number;
  sku: string;
  brand: string;
  category: string;
  image: string;
  isAvailable: boolean;
}

export interface BOMItem {
  componentName: string;
  quantity: number;
  purpose: string;
  specifications: string;
  matchedProduct?: MatchedProduct;
  status: "MATCHED" | "ALTERNATIVE_AVAILABLE" | "NOT_IN_STOCK";
}

export interface AIProviderConfig {
  provider: "groq" | "openrouter" | "gemini" | "openai";
  apiKey: string;
  modelName: string;
}

export interface AIResponse {
  content: string;
  suggestedProducts?: MatchedProduct[];
  bomItems?: BOMItem[];
  tokensUsed?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface AIRateLimitStatus {
  allowed: boolean;
  remainingDaily: number;
  totalDailyLimit: number;
  resetTime?: string;
  reason?: string;
}
