import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isValidUpiId } from "@/lib/utils";

export async function POST(req: NextRequest) {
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

    // Basic validations
    if (!partner1Name?.trim() || !partner2Name?.trim()) {
      return NextResponse.json(
        { error: "Both partner names are required." },
        { status: 400 }
      );
    }

    if (!weddingDate) {
      return NextResponse.json(
        { error: "Wedding date is required." },
        { status: 400 }
      );
    }

    if (!upiId?.trim() || !isValidUpiId(upiId)) {
      return NextResponse.json(
        { error: "Valid UPI VPA is required (e.g. name@okhdfcbank or 8961065824@ptaxis). Raw phone numbers without '@' are not allowed." },
        { status: 400 }
      );
    }

    const cleanMobile = mobileNumber ? String(mobileNumber).replace(/\D/g, "").slice(-10) : "";
    if (!cleanMobile || cleanMobile.length !== 10) {
      return NextResponse.json(
        { error: "Valid 10-digit mobile number linked to UPI is required." },
        { status: 400 }
      );
    }

    const cleanWhatsapp = whatsappNumber
      ? String(whatsappNumber).replace(/\D/g, "").slice(-10)
      : cleanMobile;
    if (!cleanWhatsapp || cleanWhatsapp.length !== 10) {
      return NextResponse.json(
        { error: "Valid 10-digit WhatsApp number is required." },
        { status: 400 }
      );
    }

    // Clean and validate slug
    const cleanSlug = slug
      ?.toLowerCase()
      .trim()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

    if (!cleanSlug || cleanSlug.length < 3) {
      return NextResponse.json(
        { error: "Unique URL slug must be at least 3 characters (e.g. rohan-and-priya)." },
        { status: 400 }
      );
    }

    // Check if slug already taken by another user
    const existingSlug = await prisma.coupleProfile.findUnique({
      where: { slug: cleanSlug },
    });

    if (existingSlug && existingSlug.userId !== session.user.id) {
      return NextResponse.json(
        { error: `The URL slug '/card/${cleanSlug}' is already taken. Please pick another one.` },
        { status: 409 }
      );
    }

    // Create or update CoupleProfile
    const profile = await prisma.coupleProfile.upsert({
      where: { userId: session.user.id },
      update: {
        partner1Name: partner1Name.trim(),
        partner2Name: partner2Name.trim(),
        weddingDate: new Date(weddingDate),
        slug: cleanSlug,
        upiId: upiId.trim(),
        mobileNumber: cleanMobile,
        whatsappNumber: cleanWhatsapp,
        theme: theme || "royal-maroon",
        coverPhotoUrl: coverPhotoUrl || "/themes/royal-maroon-bg.svg",
        story: story?.trim() || "",
        venue: venue?.trim() || "",
      },
      create: {
        userId: session.user.id,
        partner1Name: partner1Name.trim(),
        partner2Name: partner2Name.trim(),
        weddingDate: new Date(weddingDate),
        slug: cleanSlug,
        upiId: upiId.trim(),
        mobileNumber: cleanMobile,
        whatsappNumber: cleanWhatsapp,
        theme: theme || "royal-maroon",
        coverPhotoUrl: coverPhotoUrl || "/themes/royal-maroon-bg.svg",
        story: story?.trim() || "",
        venue: venue?.trim() || "",
      },
    });

    // Check if profile has any wishes yet; if not, seed 3 initial popular starter wishes
    const wishCount = await prisma.wish.count({
      where: { coupleProfileId: profile.id },
    });

    if (wishCount === 0) {
      await prisma.wish.createMany({
        data: [
          {
            coupleProfileId: profile.id,
            title: "Honeymoon Flights & Tickets",
            category: "Travel & Honeymoon",
            description: "Help us take off on our dream honeymoon adventure across the sea!",
            targetAmount: 75000,
            displayOrder: 1,
            photoUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
          },
          {
            coupleProfileId: profile.id,
            title: "First Home Coffee Machine",
            category: "Home & Kitchen",
            description: "For our morning coffee rituals and brewing delicious memories together.",
            targetAmount: 25000,
            displayOrder: 2,
            photoUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&q=80",
          },
          {
            coupleProfileId: profile.id,
            title: "Date Night Fund & Dinners",
            category: "Experiences",
            description: "Sponsor our post-wedding date nights and romantic candlelit dinners.",
            targetAmount: 15000,
            displayOrder: 3,
            photoUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
          },
        ],
      });
    }

    return NextResponse.json({ success: true, profile });
  } catch (error: any) {
    console.error("Onboarding error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to save profile." },
      { status: 500 }
    );
  }
}
