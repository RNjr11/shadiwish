import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { formatWeddingDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const profile = await prisma.coupleProfile.findUnique({
      where: { slug: params.slug },
    });

    const partner1 = profile?.partner1Name || "Rohan Sharma";
    const partner2 = profile?.partner2Name || "Priya Verma";
    const dateStr = profile ? formatWeddingDate(profile.weddingDate) : "Wedding Celebrations";
    const venue = profile?.venue || "Royal Wedding Festivities";

    const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a0408"/>
      <stop offset="50%" stop-color="#4d0711"/>
      <stop offset="100%" stop-color="#1c0205"/>
    </linearGradient>
    <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#78350f" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="goldText" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="50%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="630" fill="url(#bgGrad)"/>
  <circle cx="600" cy="315" r="300" fill="url(#goldGlow)"/>

  <!-- Ornate Golden Borders -->
  <rect x="25" y="25" width="1150" height="580" rx="16" fill="none" stroke="#d97706" stroke-width="3" opacity="0.8"/>
  <rect x="35" y="35" width="1130" height="560" rx="12" fill="none" stroke="#f59e0b" stroke-width="1" stroke-dasharray="8 6" opacity="0.6"/>

  <!-- Corner Mandalas -->
  <g stroke="#f59e0b" stroke-width="2" fill="none" opacity="0.7">
    <circle cx="60" cy="60" r="16"/>
    <circle cx="1140" cy="60" r="16"/>
    <circle cx="60" cy="570" r="16"/>
    <circle cx="1140" cy="570" r="16"/>
  </g>

  <!-- Auspicious Shloka -->
  <text x="600" y="110" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#f59e0b" text-anchor="middle" letter-spacing="4">
    ॥ श्री गणेशाय नमः • SHADIWISH ॥
  </text>

  <!-- Greeting -->
  <text x="600" y="165" font-family="Georgia, serif" font-size="20" fill="#fde047" text-anchor="middle" letter-spacing="2">
    INVITATION TO CELEBRATE THE WEDDING OF
  </text>

  <!-- Couple Names -->
  <text x="600" y="260" font-family="Georgia, serif" font-size="64" font-weight="bold" fill="#fffbeb" text-anchor="middle">
    ${partner1} &amp; ${partner2}
  </text>

  <!-- Date -->
  <text x="600" y="340" font-family="Georgia, serif" font-size="28" fill="#fef08a" text-anchor="middle">
    ${dateStr}
  </text>

  <!-- Venue -->
  <text x="600" y="390" font-family="Georgia, serif" font-size="22" fill="#e2e8f0" text-anchor="middle">
    ${venue}
  </text>

  <!-- Divider Line -->
  <line x1="400" y1="430" x2="800" y2="430" stroke="#d97706" stroke-width="2" opacity="0.6"/>

  <!-- Subtitle Badge -->
  <rect x="420" y="465" width="360" height="46" rx="23" fill="#781d1d" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="600" y="495" font-family="system-ui, sans-serif" font-size="17" font-weight="bold" fill="#fef08a" text-anchor="middle">
    Wedding Wishlist &amp; Digital Shagun Card
  </text>

  <!-- Footer Info -->
  <text x="600" y="555" font-family="system-ui, sans-serif" font-size="15" fill="#fde047" opacity="0.8" text-anchor="middle">
    Gift directly to the couple with zero platform fees via UPI
  </text>
</svg>
`;

    return new NextResponse(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=43200",
      },
    });
  } catch (e: any) {
    return new NextResponse("Error generating image", { status: 500 });
  }
}
