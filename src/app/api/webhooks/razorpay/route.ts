import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyRazorpayWebhookSignature } from "@/lib/razorpay";
import { OrderStatus, PaymentGateway, PaymentStatus, OrderEventType } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");

    if (signature && process.env.RAZORPAY_WEBHOOK_SECRET) {
      const isValid = verifyRazorpayWebhookSignature({
        rawBody,
        signature,
      });

      if (!isValid) {
        return NextResponse.json({ error: "Invalid Webhook Signature" }, { status: 400 });
      }
    }

    const payload = JSON.parse(rawBody);
    const event = payload.event;
    const paymentEntity = payload.payload?.payment?.entity;

    if (!paymentEntity) {
      return NextResponse.json({ message: "Webhook received but no payment entity found" });
    }

    const razorpayOrderId = paymentEntity.order_id;
    const razorpayPaymentId = paymentEntity.id;
    const amount = paymentEntity.amount / 100;

    console.log(`[RAZORPAY WEBHOOK] Event: ${event}, OrderID: ${razorpayOrderId}, PaymentID: ${razorpayPaymentId}`);

    if (event === "payment.captured" || event === "order.paid") {
      // Find matching order in DB by transaction payload or notes
      const customOrderId = paymentEntity.notes?.orderId;
      
      if (customOrderId) {
        await prisma.order.update({
          where: { id: customOrderId },
          data: {
            paymentStatus: PaymentStatus.PAYMENT_VERIFIED,
            status: OrderStatus.CONFIRMED,
            paymentVerifiedAt: new Date(),
            paymentVerifiedBy: "RAZORPAY_WEBHOOK",
            utrNumber: `RZP-${razorpayPaymentId}`,
            events: {
              create: {
                eventType: OrderEventType.PAYMENT_VERIFIED,
                actor: "WEBHOOK:RAZORPAY",
                message: `Asynchronous payment capture verified via Razorpay Webhook. Payment ID: ${razorpayPaymentId}`,
              },
            },
          },
        });
      }
    } else if (event === "payment.failed") {
      const customOrderId = paymentEntity.notes?.orderId;
      if (customOrderId) {
        await prisma.order.update({
          where: { id: customOrderId },
          data: {
            paymentStatus: PaymentStatus.PAYMENT_FAILED,
            events: {
              create: {
                eventType: OrderEventType.PAYMENT_FAILED,
                actor: "WEBHOOK:RAZORPAY",
                message: `Payment failed on Razorpay. Reason: ${paymentEntity.error_description || "Unknown failure"}`,
              },
            },
          },
        });
      }
    }

    return NextResponse.json({ status: "success" });
  } catch (error: any) {
    console.error("Razorpay webhook error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error" },
      { status: 500 }
    );
  }
}
