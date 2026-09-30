import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { OrderStatus, PaymentGateway, PaymentStatus, OrderEventType } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      orderId, // Partsly internal order ID or quote ID
      quoteId,
    } = body;

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return NextResponse.json(
        { error: "Missing required Razorpay payment verification parameters" },
        { status: 400 }
      );
    }

    const isValid = verifyRazorpaySignature({
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid Razorpay payment signature verification failed" },
        { status: 400 }
      );
    }

    // 1. If this is a Store Order
    if (orderId) {
      const dbOrder = await prisma.order.findUnique({
        where: { id: orderId },
      });

      if (!dbOrder) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }

      const updatedOrder = await prisma.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: PaymentStatus.PAYMENT_VERIFIED,
          status: OrderStatus.CONFIRMED,
          paymentVerifiedAt: new Date(),
          paymentVerifiedBy: "SYSTEM_RAZORPAY_AUTOMATED",
          paymentMethod: PaymentGateway.CARD, // or UPI depending on gateway payload
          utrNumber: `RZP-${razorpayPaymentId}`,
          events: {
            create: {
              eventType: OrderEventType.PAYMENT_VERIFIED,
              actor: "SYSTEM:RAZORPAY",
              message: `Razorpay Online Payment verified instantly. Payment ID: ${razorpayPaymentId}, Order ID: ${razorpayOrderId}`,
              metadata: {
                razorpayOrderId,
                razorpayPaymentId,
                razorpaySignature,
              },
            },
          },
          transactions: {
            create: {
              transactionRef: razorpayPaymentId,
              gateway: PaymentGateway.CARD,
              amount: dbOrder.total,
              currency: "INR",
              status: PaymentStatus.PAYMENT_VERIFIED,
              gatewayPayload: {
                razorpayOrderId,
                razorpayPaymentId,
                razorpaySignature,
              },
            },
          },
        },
      });

      return NextResponse.json({
        success: true,
        message: "Payment verified successfully and order confirmed!",
        order: {
          id: updatedOrder.id,
          orderNumber: updatedOrder.orderNumber,
          paymentStatus: updatedOrder.paymentStatus,
          status: updatedOrder.status,
          utrNumber: updatedOrder.utrNumber,
        },
      });
    }

    // 2. If this is a Quote (Unified Quote or Custom Sourcing)
    if (quoteId) {
      const quote = await prisma.quote.findUnique({
        where: { id: quoteId },
      });

      if (quote) {
        await prisma.quote.update({
          where: { id: quoteId },
          data: {
            status: "PAYMENT_VERIFIED",
            paymentVerifiedAt: new Date(),
            paymentVerifiedBy: "SYSTEM_RAZORPAY_AUTOMATED",
            utrNumber: `RZP-${razorpayPaymentId}`,
          },
        });

        // Also update associated sourcing request if exists
        if (quote.sourcingRequestId) {
          await prisma.componentSourcingRequest.update({
            where: { id: quote.sourcingRequestId },
            data: {
              status: "PAYMENT_VERIFIED",
              paymentVerifiedAt: new Date(),
              paymentVerifiedBy: "SYSTEM_RAZORPAY_AUTOMATED",
              utrNumber: `RZP-${razorpayPaymentId}`,
            },
          });
        }
      }

      return NextResponse.json({
        success: true,
        message: "Quote payment verified successfully via Razorpay!",
      });
    }

    return NextResponse.json({
      success: true,
      message: "Payment signature verified successfully",
      razorpayPaymentId,
    });
  } catch (error: any) {
    console.error("Error verifying Razorpay payment:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to verify payment signature" },
      { status: 500 }
    );
  }
}
