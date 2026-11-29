import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const wish = await prisma.wish.findUnique({
      where: { id: params.id },
      include: {
        contributions: {
          where: { status: "APPROVED" },
        },
      },
    });

    if (!wish || wish.coupleProfileId !== profile.id) {
      return NextResponse.json({ error: "Wish not found" }, { status: 404 });
    }

    const approvedCount = wish.contributions.length;
    const isLocked = wish.isLocked || approvedCount > 0;
    const currentApprovedTotal = wish.contributions.reduce(
      (sum, c) => sum + c.amount,
      0
    );

    const body = await req.json();
    const { title, description, category, targetAmount, photoUrl } = body;

    // Enforce Locking Rules
    if (isLocked) {
      // 1. Core title cannot be edited
      if (title && title.trim() !== wish.title.trim()) {
        return NextResponse.json(
          {
            error:
              "This wish is locked because it has approved contributions. The core title cannot be changed.",
          },
          { status: 400 }
        );
      }

      // 2. Category cannot be changed on locked wish
      if (category && category !== wish.category) {
        return NextResponse.json(
          {
            error:
              "This wish is locked. Category cannot be modified.",
          },
          { status: 400 }
        );
      }

      // 3. Target amount can only be increased, never reduced
      if (targetAmount !== undefined) {
        const newTarget = parseInt(targetAmount, 10);
        if (isNaN(newTarget) || newTarget < wish.targetAmount) {
          return NextResponse.json(
            {
              error: `Target amount for a locked wish can only be increased (Current: ₹${wish.targetAmount.toLocaleString(
                "en-IN"
              )}).`,
            },
            { status: 400 }
          );
        }
      }
    }

    const updatedTarget =
      targetAmount !== undefined
        ? parseInt(targetAmount, 10)
        : wish.targetAmount;

    const updated = await prisma.wish.update({
      where: { id: params.id },
      data: {
        ...(!isLocked && title ? { title: title.trim() } : {}),
        ...(!isLocked && category ? { category } : {}),
        ...(description !== undefined ? { description: description.trim() } : {}),
        ...(photoUrl !== undefined ? { photoUrl } : {}),
        ...(targetAmount !== undefined ? { targetAmount: updatedTarget } : {}),
        isLocked,
      },
      include: {
        contributions: true,
      },
    });

    return NextResponse.json({ success: true, wish: updated });
  } catch (error: any) {
    console.error("Update wish error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to update wish." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const wish = await prisma.wish.findUnique({
      where: { id: params.id },
      include: {
        contributions: {
          where: { status: "APPROVED" },
        },
      },
    });

    if (!wish || wish.coupleProfileId !== profile.id) {
      return NextResponse.json({ error: "Wish not found" }, { status: 404 });
    }

    // Locking Rule: Locked wishes cannot be deleted
    if (wish.isLocked || wish.contributions.length > 0) {
      return NextResponse.json(
        {
          error:
            "Locked wish cannot be deleted! It has approved contributions from guests.",
        },
        { status: 400 }
      );
    }

    await prisma.wish.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true, message: "Wish deleted successfully." });
  } catch (error: any) {
    console.error("Delete wish error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to delete wish." },
      { status: 500 }
    );
  }
}
