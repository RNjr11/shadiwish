import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      wishId,
      guestName,
      guestPhone,
      amount,
      blessingMessage,
      screenshotPath,
      utrNumber,
    } = body;

    if (!wishId) {
      return NextResponse.json({ error: "Wish ID is required." }, { status: 400 });
    }

    if (!guestName?.trim()) {
      return NextResponse.json({ error: "Guest name is required." }, { status: 400 });
    }

    const parsedAmount = parseInt(amount, 10);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return NextResponse.json(
        { error: "Please enter a valid gift amount in ₹." },
        { status: 400 }
      );
    }

    // Verify wish exists
    const wish = await prisma.wish.findUnique({
      where: { id: wishId },
      include: { coupleProfile: true },
    });

    if (!wish) {
      return NextResponse.json({ error: "Wish not found." }, { status: 404 });
    }

    const contribution = await prisma.contribution.create({
      data: {
        wishId,
        guestName: guestName.trim(),
        guestPhone: guestPhone?.trim() || null,
        amount: parsedAmount,
        blessingMessage: blessingMessage?.trim() || null,
        screenshotPath: screenshotPath || null,
        utrNumber: utrNumber?.trim() || null,
        status: "PENDING",
      },
      include: {
        wish: {
          select: {
            title: true,
            coupleProfile: {
              select: {
                partner1Name: true,
                partner2Name: true,
                slug: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Blessing & Shagun received! Awaiting couple approval.",
        contribution,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Create contribution error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to submit contribution." },
      { status: 500 }
    );
  }
}
