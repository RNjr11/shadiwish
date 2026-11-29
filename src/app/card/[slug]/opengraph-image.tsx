import { ImageResponse } from "next/og";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OgImage({
  params,
}: {
  params: { slug: string };
}) {
  try {
    const profile = await prisma.coupleProfile.findUnique({
      where: { slug: params.slug },
    });

    const partner1 = profile?.partner1Name || "Rohan";
    const partner2 = profile?.partner2Name || "Priya";
    const venue = profile?.venue || "Wedding Celebrations";

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#2a0408",
            backgroundImage:
              "radial-gradient(circle at 50% 50%, #5a0912 0%, #1f0104 100%)",
            border: "16px solid #d97706",
            padding: "40px",
            color: "#fef3c7",
          }}
        >
          {/* Top Auspicious Symbol */}
          <div
            style={{
              fontSize: "24px",
              letterSpacing: "4px",
              color: "#f59e0b",
              marginBottom: "16px",
            }}
          >
            ॥ शुभ विवाह • SHADIWISH ॥
          </div>

          {/* Couple Names */}
          <div
            style={{
              fontSize: "64px",
              fontWeight: "900",
              color: "#fffbeb",
              textAlign: "center",
              lineHeight: 1.1,
              marginBottom: "20px",
            }}
          >
            {partner1} &amp; {partner2}
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontSize: "24px",
              color: "#fde047",
              textAlign: "center",
              maxWidth: "800px",
              marginBottom: "24px",
            }}
          >
            Wedding Wishlist &amp; Digital Shagun Card
          </div>

          {/* Venue & Shagun badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              backgroundColor: "rgba(0,0,0,0.5)",
              border: "2px solid #d97706",
              borderRadius: "50px",
              padding: "12px 32px",
              fontSize: "20px",
              color: "#fef08a",
            }}
          >
            <span>✨ {venue}</span>
            <span>•</span>
            <span>Zero-Fee Direct UPI Shagun</span>
          </div>
        </div>
      ),
      {
        ...size,
      }
    );
  } catch (e) {
    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#2a0408",
            color: "#fff",
            fontSize: "40px",
          }}
        >
          ShadiWish Wedding Card
        </div>
      ),
      { ...size }
    );
  }
}
