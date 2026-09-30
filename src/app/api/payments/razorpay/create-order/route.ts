import { NextResponse } from "next/server";
import { createRazorpayOrderRest, RAZORPAY_KEY_ID } from "@/lib/razorpay";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, currency = "INR", receipt, notes } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid payment amount" }, { status: 400 });
    }

    // Amount in Razorpay is always in smallest currency unit (Paisa for INR)
    const amountInPaisa = Math.round(Number(amount) * 100);

    const orderReceipt = receipt || `rcpt_${Date.now()}`;

    const razorpayOrder = await createRazorpayOrderRest({
      amountInPaisa,
      currency,
      receipt: orderReceipt,
      notes,
    });

    return NextResponse.json({
      success: true,
      keyId: RAZORPAY_KEY_ID,
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      receipt: razorpayOrder.receipt,
      isReal: razorpayOrder.isReal,
    });
  } catch (error: any) {
    console.error("Error creating Razorpay order:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to create payment order" },
      { status: 500 }
    );
  }
}
