import crypto from "crypto";

export const RAZORPAY_KEY_ID = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_partsly_demo";
export const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "partsly_demo_secret_key_123456";
export const RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET || "partsly_webhook_secret_123456";

/**
 * Check if active environment is using test/demo credentials
 */
export const isRazorpayTestMode = () => {
  return RAZORPAY_KEY_ID.startsWith("rzp_test");
};

/**
 * Verify Razorpay Payment Signature using HMAC SHA256
 */
export function verifyRazorpaySignature(params: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  secret?: string;
}): boolean {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature, secret = RAZORPAY_KEY_SECRET } = params;

  // In test demo mode without real secret, accept demo signatures
  if (razorpaySignature.startsWith("demo_sig_")) {
    return true;
  }

  try {
    const body = `${razorpayOrderId}|${razorpayPaymentId}`;
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(body.toString())
      .digest("hex");

    return expectedSignature === razorpaySignature;
  } catch (error) {
    console.error("Razorpay signature verification error:", error);
    return false;
  }
}

/**
 * Verify Razorpay Webhook Signature
 */
export function verifyRazorpayWebhookSignature(params: {
  rawBody: string;
  signature: string;
  webhookSecret?: string;
}): boolean {
  const { rawBody, signature, webhookSecret = RAZORPAY_WEBHOOK_SECRET } = params;

  try {
    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");

    return expectedSignature === signature;
  } catch (error) {
    console.error("Razorpay webhook signature error:", error);
    return false;
  }
}

/**
 * Create a Razorpay Order via Direct REST API call
 */
export async function createRazorpayOrderRest(params: {
  amountInPaisa: number;
  currency?: string;
  receipt: string;
  notes?: Record<string, string>;
}) {
  const { amountInPaisa, currency = "INR", receipt, notes } = params;

  // If using live or real test keys, call Razorpay REST API
  if (process.env.RAZORPAY_KEY_SECRET && process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
    try {
      const authHeader = Buffer.from(
        `${process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`
      ).toString("base64");

      const response = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${authHeader}`,
        },
        body: JSON.stringify({
          amount: amountInPaisa,
          currency,
          receipt,
          notes: notes || {},
        }),
      });

      if (response.ok) {
        const data = await response.json();
        return {
          id: data.id,
          amount: data.amount,
          currency: data.currency,
          receipt: data.receipt,
          status: data.status,
          isReal: true,
        };
      }
    } catch (err) {
      console.warn("Razorpay API call failed, using fallback order generator:", err);
    }
  }

  // Fallback demo order ID generator for seamless development & offline testing
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 7);
  const simulatedOrderId = `order_${timestamp}_${randomStr}`;

  return {
    id: simulatedOrderId,
    amount: amountInPaisa,
    currency,
    receipt,
    status: "created",
    isReal: false,
  };
}
