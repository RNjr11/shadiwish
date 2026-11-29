import { Metadata, ResolvingMetadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getTheme } from "@/lib/themes";
import { formatWeddingDate } from "@/lib/utils";
import { PublicCardView } from "./PublicCardView";

interface CardPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata(
  { params }: CardPageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const profile = await prisma.coupleProfile.findUnique({
    where: { slug: params.slug },
  });

  if (!profile) {
    return {
      title: "Wedding Card Not Found - ShadiWish",
    };
  }

  const coupleNames = `${profile.partner1Name} & ${profile.partner2Name}`;
  const weddingDateStr = formatWeddingDate(profile.weddingDate);

  const title = `${coupleNames}'s Wedding Wishlist & Shagun Card`;
  const description = `We invite you to celebrate our wedding on ${weddingDateStr}. Shower your blessings and explore our wedding wishlist!`;

  // Build absolute base URL for WhatsApp / OpenGraph crawlers
  const reqHeaders = headers();
  const host = reqHeaders.get("x-forwarded-host") || reqHeaders.get("host");
  const proto = reqHeaders.get("x-forwarded-proto") || "https";
  const baseUrl =
    process.env.NEXTAUTH_URL?.replace(/\/$/, "") ||
    (host ? `${proto}://${host}` : "http://localhost:3000");

  // Use the couple's uploaded photo if it's a raster image (WhatsApp does not render SVGs in og:image)
  const cover = profile.coverPhotoUrl || "";
  const isRasterCover =
    cover && !cover.toLowerCase().endsWith(".svg");
  const rawImagePath = isRasterCover
    ? cover
    : `/card/${params.slug}/opengraph-image`;
  const ogImageUrl = rawImagePath.startsWith("http")
    ? rawImagePath
    : `${baseUrl}${rawImagePath.startsWith("/") ? "" : "/"}${rawImagePath}`;

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${baseUrl}/card/${params.slug}`,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 600,
          height: 600,
          alt: `${coupleNames} Wedding Invitation`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function CardPage({ params }: CardPageProps) {
  const profile = await prisma.coupleProfile.findUnique({
    where: { slug: params.slug },
    include: {
      wishes: {
        include: {
          contributions: {
            where: { status: "APPROVED" },
          },
        },
        orderBy: { displayOrder: "asc" },
      },
    },
  });

  if (!profile) {
    notFound();
  }

  // Format wishes with dynamic sum of APPROVED contributions
  const formattedWishes = profile.wishes.map((w) => {
    const approvedAmount = w.contributions.reduce((sum, c) => sum + c.amount, 0);
    return {
      id: w.id,
      title: w.title,
      description: w.description,
      category: w.category,
      targetAmount: w.targetAmount,
      photoUrl: w.photoUrl,
      isLocked: w.isLocked,
      approvedAmount,
      approvedCount: w.contributions.length,
    };
  });

  // Extract all approved blessings for the blessing wall (hiding rupee amounts!)
  const blessings: {
    id: string;
    guestName: string;
    blessingMessage?: string | null;
    createdAt: string;
  }[] = [];

  profile.wishes.forEach((w) => {
    w.contributions.forEach((c) => {
      blessings.push({
        id: c.id,
        guestName: c.guestName,
        blessingMessage: c.blessingMessage,
        createdAt: c.createdAt.toISOString(),
      });
    });
  });

  // Sort blessings newest first
  blessings.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <PublicCardView
      profile={{
        id: profile.id,
        partner1Name: profile.partner1Name,
        partner2Name: profile.partner2Name,
        weddingDate: profile.weddingDate.toISOString(),
        slug: profile.slug,
        upiId: profile.upiId,
        mobileNumber: profile.mobileNumber,
        whatsappNumber: profile.whatsappNumber,
        story: profile.story,
        venue: profile.venue,
        coverPhotoUrl: profile.coverPhotoUrl,
        theme: profile.theme,
      }}
      wishes={formattedWishes}
      blessings={blessings}
    />
  );
}
