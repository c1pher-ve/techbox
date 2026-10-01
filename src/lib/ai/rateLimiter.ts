import { AIRateLimitStatus } from "./types";

interface UsageRecord {
  dailyCount: number;
  lastResetDate: string;
  minuteTimestamp: number;
  minuteCount: number;
}

const memoryStore = new Map<string, UsageRecord>();

export function checkAIRateLimit(
  identifier: string,
  isAuthenticated: boolean
): AIRateLimitStatus {
  const today = new Date().toISOString().split("T")[0];
  const nowMs = Date.now();

  const dailyLimit = isAuthenticated
    ? Number(process.env.AI_DAILY_LIMIT || 50)
    : Number(process.env.AI_GUEST_DAILY_LIMIT || 10);

  const perMinuteLimit = Number(process.env.AI_RATE_LIMIT_PER_MINUTE || 10);

  let record = memoryStore.get(identifier);

  if (!record || record.lastResetDate !== today) {
    record = {
      dailyCount: 0,
      lastResetDate: today,
      minuteTimestamp: nowMs,
      minuteCount: 0,
    };
  }

  // Reset minute counter if 60 seconds have passed
  if (nowMs - record.minuteTimestamp > 60000) {
    record.minuteTimestamp = nowMs;
    record.minuteCount = 0;
  }

  // Check limits
  if (record.minuteCount >= perMinuteLimit) {
    return {
      allowed: false,
      remainingDaily: Math.max(0, dailyLimit - record.dailyCount),
      totalDailyLimit: dailyLimit,
      reason: "Per-minute rate limit exceeded. Please wait a moment before sending another request.",
    };
  }

  if (record.dailyCount >= dailyLimit) {
    return {
      allowed: false,
      remainingDaily: 0,
      totalDailyLimit: dailyLimit,
      reason: isAuthenticated
        ? `You have reached your daily limit of ${dailyLimit} AI requests. Limit resets tomorrow.`
        : `Guest trial limit (${dailyLimit} requests) reached. Please sign in to receive 50 daily requests!`,
    };
  }

  // Increment usage
  record.dailyCount += 1;
  record.minuteCount += 1;
  memoryStore.set(identifier, record);

  return {
    allowed: true,
    remainingDaily: Math.max(0, dailyLimit - record.dailyCount),
    totalDailyLimit: dailyLimit,
  };
}
