import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isValidUpiId } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const profile = await prisma.coupleProfile.findUnique({
      where: { userId: session.user.id },
      include: {
        wishes: {
          include: {
            contributions: true,
          },
          orderBy: { displayOrder: "asc" },
        },
      },
    });

    return NextResponse.json({ profile });
  } catch (error: any) {
    console.error("Fetch profile error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to load profile." },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const {
      partner1Name,
      partner2Name,
      weddingDate,
      slug,
      upiId,
      mobileNumber,
      whatsappNumber,
      theme,
      coverPhotoUrl,
      story,
      venue,
    } = body;

    // Validate UPI ID if provided
    if (upiId && !isValidUpiId(upiId)) {
      return NextResponse.json(
        { error: "Valid UPI VPA is required (e.g. name@okhdfcbank or 8961065824@ptaxis). Raw phone numbers without '@' are not allowed." },
        { status: 400 }
      );
    }

    // Check slug uniqueness if changed
    if (slug) {
      const cleanSlug = slug
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9-]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");

      const existingSlug = await prisma.coupleProfile.findUnique({
        where: { slug: cleanSlug },
      });

      if (existingSlug && existingSlug.userId !== session.user.id) {
        return NextResponse.json(
          { error: `URL slug '/card/${cleanSlug}' is already taken.` },
          { status: 409 }
        );
      }
    }

    const updated = await prisma.coupleProfile.update({
      where: { userId: session.user.id },
      data: {
        ...(partner1Name && { partner1Name: partner1Name.trim() }),
        ...(partner2Name && { partner2Name: partner2Name.trim() }),
        ...(weddingDate && { weddingDate: new Date(weddingDate) }),
        ...(slug && {
          slug: slug
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9-]/g, "-")
            .replace(/-+/g, "-")
            .replace(/^-|-$/g, ""),
        }),
        ...(upiId && { upiId: upiId.trim() }),
        ...(mobileNumber !== undefined && {
          mobileNumber: String(mobileNumber).replace(/\D/g, "").slice(-10) || null,
        }),
        ...(whatsappNumber !== undefined && {
          whatsappNumber: String(whatsappNumber).replace(/\D/g, "").slice(-10) || null,
        }),
        ...(theme && { theme }),
        ...(coverPhotoUrl !== undefined && { coverPhotoUrl }),
        ...(story !== undefined && { story: story.trim() }),
        ...(venue !== undefined && { venue: venue.trim() }),
      },
    });

    return NextResponse.json({ success: true, profile: updated });
  } catch (error: any) {
    console.error("Update profile error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to update profile." },
      { status: 500 }
    );
  }
}
