import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkAIRateLimit } from "@/lib/ai/rateLimiter";
import { retrieveCatalogContext } from "@/lib/ai/retrieval";
import { executeAIInference } from "@/lib/ai/provider";
import { ChatMessage } from "@/lib/ai/types";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    const isAuthenticated = Boolean(user?.id);

    // Rate Limiting check
    const clientIp = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown-client";
    const identifier = user?.id || clientIp;

    const rateStatus = checkAIRateLimit(identifier, isAuthenticated);
    if (!rateStatus.allowed) {
      return NextResponse.json(
        { error: rateStatus.reason, remainingDaily: rateStatus.remainingDaily },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { messages, conversationId, query } = body;

    const lastMessage = query || (Array.isArray(messages) && messages.length > 0 ? messages[messages.length - 1]?.content : "");

    if (!lastMessage || typeof lastMessage !== "string" || lastMessage.trim().length === 0) {
      return NextResponse.json({ error: "Query content is required." }, { status: 400 });
    }

    // Input length safeguard
    const maxLength = Number(process.env.AI_MAX_INPUT_LENGTH || 4000);
    if (lastMessage.length > maxLength) {
      return NextResponse.json(
        { error: `Query exceeds maximum input length of ${maxLength} characters.` },
        { status: 400 }
      );
    }

    // Retrieve verified catalog data from PostgreSQL
    const { catalogPromptText, matchedProducts } = await retrieveCatalogContext(lastMessage);

    // Format chat messages array
    const chatHistory: ChatMessage[] = Array.isArray(messages)
      ? messages.slice(-10)
      : [{ role: "user", content: lastMessage }];

    // Execute Cloud AI Inference Gateway
    const aiResult = await executeAIInference({
      messages: chatHistory,
      catalogContext: catalogPromptText,
    });

    // Save conversation to Prisma DB if user is logged in or active conversation exists
    let activeConversationId = conversationId;
    if (user?.id) {
      try {
        if (!activeConversationId) {
          const newConv = await prisma.aIConversation.create({
            data: {
              userId: user.id,
              title: lastMessage.slice(0, 40) + "...",
            },
          });
          activeConversationId = newConv.id;
        }

        await prisma.aIMessage.createMany({
          data: [
            {
              conversationId: activeConversationId,
              role: "user",
              content: lastMessage,
            },
            {
              conversationId: activeConversationId,
              role: "assistant",
              content: aiResult.content,
              metadata: JSON.parse(
                JSON.stringify({
                  matchedProducts,
                  tokensUsed: aiResult.tokensUsed || null,
                })
              ),
            },
          ],
        });
      } catch (dbErr) {
        console.error("Failed to save AI conversation history:", dbErr);
      }
    }

    return NextResponse.json({
      success: true,
      conversationId: activeConversationId,
      message: aiResult.content,
      matchedProducts,
      remainingDaily: rateStatus.remainingDaily,
      totalDailyLimit: rateStatus.totalDailyLimit,
    });
  } catch (err: any) {
    console.error("PAI Chat API Error:", err);
    return NextResponse.json(
      { error: err.message || "PAI AI service encountered an error." },
      { status: 500 }
    );
  }
}
