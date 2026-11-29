import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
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

    const contribution = await prisma.contribution.findUnique({
      where: { id: params.id },
      include: {
        wish: true,
      },
    });

    if (!contribution || contribution.wish.coupleProfileId !== profile.id) {
      return NextResponse.json(
        { error: "Contribution not found or access denied." },
        { status: 404 }
      );
    }

    const body = await req.json();
    const { status, thankYouNote, markThankYouSent } = body;

    // Validate status
    if (status && !["PENDING", "APPROVED", "REJECTED"].includes(status)) {
      return NextResponse.json(
        { error: "Invalid status. Must be PENDING, APPROVED, or REJECTED." },
        { status: 400 }
      );
    }

    const updateData: any = {};
    if (status) {
      updateData.status = status;
    }
    if (thankYouNote !== undefined) {
      updateData.thankYouNote = thankYouNote;
    }
    if (markThankYouSent) {
      updateData.thankYouSentAt = new Date();
    }

    // Execute update in transaction
    const [updatedContribution] = await prisma.$transaction([
      prisma.contribution.update({
        where: { id: params.id },
        data: updateData,
        include: {
          wish: true,
        },
      }),
      // When approving a contribution, lock the wish (isLocked = true)
      ...(status === "APPROVED"
        ? [
            prisma.wish.update({
              where: { id: contribution.wishId },
              data: { isLocked: true },
            }),
          ]
        : []),
    ]);

    return NextResponse.json({
      success: true,
      contribution: updatedContribution,
    });
  } catch (error: any) {
    console.error("Update contribution error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to update contribution." },
      { status: 500 }
    );
  }
}
