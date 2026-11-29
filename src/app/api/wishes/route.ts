import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const profile = await prisma.coupleProfile.findUnique({
      where: { userId: session.user.id },
    });

    if (!profile) {
      return NextResponse.json({ error: "Profile not found" }, { status: 404 });
    }

    const wishes = await prisma.wish.findMany({
      where: { coupleProfileId: profile.id },
      include: {
        contributions: {
          orderBy: { createdAt: "desc" },
        },
      },
      orderBy: { displayOrder: "asc" },
    });

    return NextResponse.json({ wishes });
  } catch (error: any) {
    console.error("Fetch wishes error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to fetch wishes." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const profile = await prisma.coupleProfile.findUnique({
      where: { userId: session.user.id },
    });

    if (!profile) {
      return NextResponse.json(
        { error: "Couple profile not found. Please complete onboarding first." },
        { status: 404 }
      );
    }

    const body = await req.json();
    const { title, description, category, targetAmount, photoUrl } = body;

    if (!title?.trim()) {
      return NextResponse.json(
        { error: "Wish title is required." },
        { status: 400 }
      );
    }

    const parsedAmount = parseInt(targetAmount, 10);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return NextResponse.json(
        { error: "Target amount must be a positive number in ₹." },
        { status: 400 }
      );
    }

    // Determine highest display order
    const maxOrder = await prisma.wish.aggregate({
      where: { coupleProfileId: profile.id },
      _max: { displayOrder: true },
    });
    const nextOrder = (maxOrder._max.displayOrder ?? 0) + 1;

    const newWish = await prisma.wish.create({
      data: {
        coupleProfileId: profile.id,
        title: title.trim(),
        description: description?.trim() || "",
        category: category || "Custom",
        targetAmount: parsedAmount,
        photoUrl: photoUrl || null,
        displayOrder: nextOrder,
        isLocked: false,
      },
    });

    return NextResponse.json({ success: true, wish: newWish }, { status: 201 });
  } catch (error: any) {
    console.error("Create wish error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to create wish." },
      { status: 500 }
    );
  }
}
