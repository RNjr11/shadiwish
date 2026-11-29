import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { SessionProviderWrapper } from "@/components/SessionProviderWrapper";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

export async function generateMetadata(): Promise<Metadata> {
  const reqHeaders = headers();
  const host = reqHeaders.get("x-forwarded-host") || reqHeaders.get("host");
  const proto = reqHeaders.get("x-forwarded-proto") || "https";
  const envUrl = process.env.NEXTAUTH_URL?.replace(/\/$/, "");
  const isLocalEnv = !envUrl || envUrl.includes("localhost") || envUrl.includes("127.0.0.1");

  const appBaseUrl =
    (host && !host.includes("localhost") && !host.includes("127.0.0.1")
      ? `${proto}://${host}`
      : null) ||
    (!isLocalEnv ? envUrl : null) ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://shadiwish.vercel.app");

  return {
    metadataBase: new URL(appBaseUrl),
    title: "ShadiWish - Wedding Wishlist & Digital Shagun Card",
    description:
      "Create your festive Indian wedding wishlist and digital shagun card with direct zero-commission UPI gifts and a live blessing wall.",
    openGraph: {
      title: "ShadiWish - Wedding Wishlist & Digital Shagun Card",
      description:
        "Create your festive Indian wedding wishlist and digital shagun card with direct zero-commission UPI gifts.",
      url: appBaseUrl,
      siteName: "ShadiWish",
      type: "website",
      images: [
        {
          url: `${appBaseUrl}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "ShadiWish - Wedding Wishlist & Digital Shagun Card",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "ShadiWish - Wedding Wishlist & Digital Shagun Card",
      description:
        "Create your festive Indian wedding wishlist and digital shagun card with direct zero-commission UPI gifts.",
      images: [`${appBaseUrl}/opengraph-image`],
    },
    icons: {
      icon: "/favicon.ico",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#0f0305] text-[#fef3c7] selection:bg-[#d97706] selection:text-white">
        <SessionProviderWrapper>
          <LanguageProvider>{children}</LanguageProvider>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
