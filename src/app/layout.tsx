import type { Metadata } from "next";
import "./globals.css";
import { SessionProviderWrapper } from "@/components/SessionProviderWrapper";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

export const metadata: Metadata = {
  title: "ShadiWish - Wedding Wishlist & Digital Shagun Card",
  description:
    "A modern, festive mobile-first wedding wishlist and digital shagun card. Bless the couple with love, wishes, and direct zero-commission UPI contributions.",
  icons: {
    icon: "/favicon.ico",
  },
};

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
