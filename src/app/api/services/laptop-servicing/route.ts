import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { sendNotification } from "@/lib/email";
import { ServiceType, UnifiedQuoteStatus } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Please log in to book laptop servicing." }, { status: 401 });
    }

    const body = await req.json();
    const {
      laptopBrand,
      laptopModel,
      serialNumber,
      servicesSelected = [],
      selectedParts = [],
      issueDescription,
      pickupPoint,
      deliverySlot,
      estimatedTotal = 0,
      urgency = "Standard (Same Day)",
    } = body;

    if (!laptopBrand || !laptopModel) {
      return NextResponse.json({ error: "Laptop Brand and Model are required" }, { status: 400 });
    }

    if (servicesSelected.length === 0 && selectedParts.length === 0) {
      return NextResponse.json({ error: "Please select at least one service or replacement part" }, { status: 400 });
    }

    const ticketNumber = `LPT-${Math.floor(100000 + Math.random() * 900000)}`;

    // Build unified quote items list
    const quoteItems = [
      ...servicesSelected.map((srv: { title: string; price: number }) => ({
        description: `Service: ${srv.title}`,
        unitPrice: srv.price,
        quantity: 1,
        totalPrice: srv.price,
      })),
      ...selectedParts.map((part: { title: string; price: number; category?: string }) => ({
        description: `Part/Accessory: ${part.title} ${part.category ? `(${part.category})` : ""}`,
        unitPrice: part.price,
        quantity: 1,
        totalPrice: part.price,
      })),
    ];

    const totalCost = quoteItems.reduce((acc, item) => acc + item.totalPrice, 0) || Number(estimatedTotal);

    // Store in Unified Quote database table
    const serviceQuote = await prisma.quote.create({
      data: {
        quoteNumber: ticketNumber,
        userId: user.id,
        serviceType: ServiceType.PROTOTYPE_DEVELOPMENT, // Laptop Hardware Servicing
        title: `Laptop Repair & Servicing (${laptopBrand} ${laptopModel})`,
        description: `Laptop: ${laptopBrand} ${laptopModel} | Serial/Specs: ${serialNumber || "N/A"} | Pickup: ${pickupPoint || "Campus Main Gate"} | Slot: ${deliverySlot || "Evening Slot"} | Notes: ${issueDescription || "None"}`,
        status: UnifiedQuoteStatus.ACCEPTED, // Move straight to accepted so user can pay via Scan & Pay or Razorpay
        subtotal: totalCost,
        shippingFee: 0,
        tax: 0,
        totalAmount: totalCost,
        notes: `Urgency: ${urgency} | Pickup: ${pickupPoint} | Slot: ${deliverySlot}`,
        items: {
          create: quoteItems,
        },
      },
      include: {
        items: true,
      },
    });

    await sendNotification({
      userId: user.id,
      title: `Laptop Service Booking ${ticketNumber} Received!`,
      message: `Your laptop service request for ${laptopBrand} ${laptopModel} has been scheduled. Campus runner will arrive at ${pickupPoint || "pickup point"}.`,
      link: `/account/quotes/${serviceQuote.id}`,
    });

    return NextResponse.json({
      success: true,
      ticketNumber,
      quoteId: serviceQuote.id,
      totalAmount: totalCost,
      message: "Laptop servicing request created successfully!",
    });
  } catch (error: any) {
    console.error("Error booking laptop service:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to submit laptop servicing booking" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const laptopBookings = await prisma.quote.findMany({
      where: {
        userId: user.id,
        title: { startsWith: "Laptop Repair & Servicing" },
      },
      include: {
        items: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ bookings: laptopBookings });
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to fetch laptop bookings" }, { status: 500 });
  }
}
