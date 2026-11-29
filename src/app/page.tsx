"use client";

import Link from "next/link";
import { Heart, Gift, Sparkles, Smartphone, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { InteractiveThemeBanner } from "@/components/InteractiveThemeBanner";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#1b0307] via-[#2f050d] to-[#120205] text-[#fef3c7]">
      <Navbar />

      {/* Hero Section */}
      <main className="flex-1">
        <div className="relative overflow-hidden px-4 pt-12 pb-20 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
          {/* Top Auspicious Pill */}
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold bg-[#781d1d]/60 text-[#fde047] border border-[#f59e0b]/40 shadow-lg mb-6">
            <Sparkles className="h-4 w-4 text-[#f59e0b]" />
            <span className="font-serif tracking-widest">{t.app_name}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#fef3c7] leading-[1.15]">
            {t.hero_title_1} <br />
            <span className="gold-gradient-text">{t.hero_title_highlight}</span>
          </h1>

          <p className="mt-6 text-sm sm:text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            {t.hero_subtitle}
          </p>

          {/* Action CTA (Middle of Page) */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#d97706] px-8 py-4 text-base font-bold text-[#3a060d] shadow-[0_4px_25px_rgba(245,158,11,0.35)] hover:scale-105 active:scale-95 transition"
            >
              <Heart className="h-5 w-5 text-[#3a060d] fill-[#3a060d]" />
              <span>{t.hero_create_card}</span>
              <ArrowRight className="h-5 w-5 text-[#3a060d]" />
            </Link>
          </div>

          {/* Feature Highlights Grid */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="rounded-2xl border border-[#f59e0b]/30 bg-[#1e0307]/80 backdrop-blur-md p-6 shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f59e0b]/20 text-[#f59e0b] mb-4">
                <Gift className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#fef08a]">
                {t.feature_1_title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-2 leading-relaxed">
                {t.feature_1_desc}
              </p>
            </div>

            <div className="rounded-2xl border border-[#f59e0b]/30 bg-[#1e0307]/80 backdrop-blur-md p-6 shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#10b981]/20 text-[#10b981] mb-4">
                <Smartphone className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#fef08a]">
                {t.feature_2_title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-2 leading-relaxed">
                {t.feature_2_desc}
              </p>
            </div>

            <div className="rounded-2xl border border-[#f59e0b]/30 bg-[#1e0307]/80 backdrop-blur-md p-6 shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f43f5e]/20 text-[#f43f5e] mb-4">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#fef08a]">
                {t.feature_3_title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-2 leading-relaxed">
                {t.feature_3_desc}
              </p>
            </div>
          </div>

          {/* Interactive Themes Banner (Clickable CTA with live preview) */}
          <InteractiveThemeBanner />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#f59e0b]/20 bg-[#100204] py-8 text-center text-xs text-neutral-400">
        <p className="font-serif text-sm font-semibold text-[#fef08a] mb-1">
          {t.footer_text}
        </p>
        <p className="text-neutral-500">
          Crafted with Next.js App Router, Tailwind CSS, Prisma &amp; SQLite (PostgreSQL Ready).
        </p>
      </footer>
    </div>
  );
}
