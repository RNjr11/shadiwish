"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Sparkles,
  Calendar,
  MapPin,
  Gift,
  ShieldCheck,
} from "lucide-react";
import { getTheme } from "@/lib/themes";
import { formatWeddingDate } from "@/lib/utils";
import { WishCard } from "@/components/WishCard";
import { BlessingWall } from "@/components/BlessingWall";
import { UpiPaymentModal } from "@/components/UpiPaymentModal";
import { fireFestiveConfetti } from "@/components/FestiveConfetti";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

interface FormattedWish {
  id: string;
  title: string;
  description?: string | null;
  category: string;
  targetAmount: number;
  photoUrl?: string | null;
  isLocked: boolean;
  approvedAmount: number;
  approvedCount: number;
}

interface PublicCardViewProps {
  profile: {
    id: string;
    partner1Name: string;
    partner2Name: string;
    weddingDate: string;
    slug: string;
    upiId: string;
    mobileNumber?: string | null;
    whatsappNumber?: string | null;
    story?: string | null;
    venue?: string | null;
    coverPhotoUrl?: string | null;
    theme: string;
  };
  wishes: FormattedWish[];
  blessings: {
    id: string;
    guestName: string;
    blessingMessage?: string | null;
    createdAt: string;
  }[];
}

export function PublicCardView({
  profile,
  wishes,
  blessings,
}: PublicCardViewProps) {
  const { t, language } = useLanguage();
  const theme = getTheme(profile.theme);
  const coupleNames = `${profile.partner1Name} & ${profile.partner2Name}`;
  const weddingDateStr = formatWeddingDate(profile.weddingDate);

  const [selectedWishForGift, setSelectedWishForGift] =
    useState<FormattedWish | null>(null);

  // Auspicious top mantra translated based on chosen language
  const getTopAuspiciousMantra = () => {
    if (language === "bn") return "॥ শুভ বিবাহ • শুভ সূচনা ॥";
    if (language === "hi") return "॥ ॐ श्री गणेशाय नमः ॥";
    return "With Auspicious Blessings";
  };

  const getBottomBlessing = () => {
    if (language === "bn") return "॥ নবদম্পতির দাম্পত্য জীবন সুখ ও শান্তিময় হোক ॥";
    if (language === "hi") return "॥ मङ्गलम् भगवान विष्णुः मङ्गलम् गरुडध्वजः ॥";
    return "Wishing the couple a lifetime of love and joy";
  };

  return (
    <div className={`min-h-screen ${theme.bgGradient} text-[#fef3c7] selection:bg-[#d97706] selection:text-white pb-20`}>
      {/* Decorative Indian Festive Header Bar */}
      <div className="w-full bg-black/40 border-b border-white/10 py-2.5 px-4 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-4xl mx-auto flex items-center justify-between text-xs">
          <Link href="/" className="flex items-center gap-1.5 text-[#fde047] hover:underline font-serif font-bold">
            <Heart className="h-3.5 w-3.5 fill-[#f59e0b] text-[#f59e0b]" />
            <span>{t.app_name}</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => fireFestiveConfetti()}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#f59e0b]/20 text-[#fef08a] border border-[#f59e0b]/40 hover:bg-[#f59e0b]/30 transition text-[11px] font-semibold"
            >
              <Sparkles className="h-3 w-3 text-[#f59e0b]" />
              <span className="hidden sm:inline">{t.shower_flowers}</span>
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 pt-6 sm:pt-10">
        {/* AUSPICIOUS TOP MANTRA */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-black/40 border border-[#f59e0b]/40 text-[#fde047] shadow-lg">
            <Sparkles className="h-3.5 w-3.5 text-[#f59e0b]" />
            <span className="tracking-widest font-serif">{getTopAuspiciousMantra()}</span>
          </div>
        </div>

        {/* HERO CARD (MOBILE-FIRST REGAL INVITATION CARD) */}
        <div
          className={`relative rounded-3xl border p-6 sm:p-10 text-center shadow-2xl overflow-hidden ${theme.cardBg} ${theme.cardBorder}`}
        >
          {/* Couple Cover Photo / Portrait with Regal Frame */}
          <div className="relative mx-auto mb-6 h-36 w-36 sm:h-44 sm:w-44 rounded-full p-1.5 bg-gradient-to-tr from-[#f59e0b] via-[#ef4444] to-[#fbbf24] shadow-[0_0_30px_rgba(245,158,11,0.4)]">
            <div className="h-full w-full rounded-full overflow-hidden border-2 border-white/50 bg-neutral-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.coverPhotoUrl || "/themes/royal-maroon-bg.svg"}
                alt={coupleNames}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center justify-center h-8 w-8 rounded-full bg-[#f59e0b] text-[#3a060d] shadow-md border-2 border-white">
              <Heart className="h-4 w-4 fill-[#3a060d]" />
            </div>
          </div>

          {/* Auspicious Greeting */}
          <span className="text-xs sm:text-sm font-semibold tracking-widest text-[#fde047] uppercase font-serif">
            {t.wedding_wishlist_card}
          </span>

          {/* Couple Names */}
          <h1 className={`mt-2 text-3xl sm:text-5xl font-black tracking-tight leading-tight ${theme.headerFontClass}`}>
            {profile.partner1Name} <br className="sm:hidden" />
            <span className="text-[#f59e0b] font-serif font-normal italic mx-2">&amp;</span>
            {profile.partner2Name}
          </h1>

          {/* Date & Venue details */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-[#fef3c7]">
            <div className="flex items-center gap-1.5 rounded-full bg-black/40 border border-white/10 px-3.5 py-1.5">
              <Calendar className="h-4 w-4 text-[#f59e0b]" />
              <span>{weddingDateStr}</span>
            </div>

            {profile.venue && (
              <div className="flex items-center gap-1.5 rounded-full bg-black/40 border border-white/10 px-3.5 py-1.5">
                <MapPin className="h-4 w-4 text-[#f59e0b]" />
                <span>{profile.venue}</span>
              </div>
            )}
          </div>

          {/* Story / Welcome Note */}
          {profile.story && (
            <p className="mt-6 text-xs sm:text-sm text-neutral-200 italic max-w-xl mx-auto leading-relaxed border-t border-b border-white/10 py-4">
              &ldquo;{profile.story}&rdquo;
            </p>
          )}

          {/* Direct UPI Zero-Commission Shagun Badge */}
          <div className="mt-6 inline-flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-[#fde047]/90 rounded-2xl bg-black/40 border border-[#f59e0b]/30 px-5 py-2.5">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#10b981]" />
              <span className="font-semibold text-white">{t.direct_couple_upi}</span>
              <span className="font-mono text-[#fef08a]">{profile.upiId}</span>
            </div>
            <span className="hidden sm:inline text-neutral-500">•</span>
            <span className="text-neutral-300">{t.zero_platform_fee}</span>
          </div>
        </div>

        {/* WISHES & MILESTONES SECTION */}
        <section className="mt-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-[#781d1d]/40 text-[#fef08a] border border-[#f59e0b]/30 mb-2">
              <Gift className="h-3.5 w-3.5 text-[#f59e0b]" />
              <span>{t.milestones_wishes}</span>
            </div>
            <h2 className={`text-2xl sm:text-3xl font-bold ${theme.headerFontClass}`}>
              {t.our_wedding_wishlist}
            </h2>
            <p className="text-xs sm:text-sm text-[#fde047]/80 mt-1 max-w-md mx-auto">
              {t.wishlist_guest_subtitle}
            </p>
          </div>

          {wishes.length === 0 ? (
            <div className={`rounded-2xl border p-8 text-center ${theme.cardBg} ${theme.cardBorder}`}>
              <Gift className="h-10 w-10 text-[#f59e0b] mx-auto mb-2 opacity-50" />
              <p className="text-sm font-semibold text-[#fef3c7]">
                {t.no_milestones}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {wishes.map((wish) => (
                <WishCard
                  key={wish.id}
                  wish={wish}
                  onGiftClick={() => setSelectedWishForGift(wish)}
                  cardBgClass={theme.cardBg}
                  cardBorderClass={theme.cardBorder}
                  buttonClass={theme.buttonClass}
                />
              ))}
            </div>
          )}
        </section>

        {/* BLESSING WALL SECTION */}
        <BlessingWall
          blessings={blessings}
          coupleNames={coupleNames}
          ornamentClass={theme.ornamentClass}
          cardBgClass={theme.cardBg}
          cardBorderClass={theme.cardBorder}
        />

        {/* BOTTOM AUSPICIOUS FOOTER */}
        <div className="text-center pt-8 border-t border-white/10">
          <p className="font-serif text-sm tracking-widest text-[#f59e0b] mb-1">
            {getBottomBlessing()}
          </p>
          <p className="text-[11px] text-neutral-500 mt-4">
            Created with love on <Link href="/" className="underline text-neutral-400">{t.app_name}</Link>
          </p>
        </div>
      </main>

      {/* GIFT & UPI PAYMENT MODAL */}
      {selectedWishForGift && (
        <UpiPaymentModal
          isOpen={Boolean(selectedWishForGift)}
          onClose={() => setSelectedWishForGift(null)}
          wish={{
            id: selectedWishForGift.id,
            title: selectedWishForGift.title,
            targetAmount: selectedWishForGift.targetAmount,
            currentAmount: selectedWishForGift.approvedAmount,
          }}
          couple={{
            partner1Name: profile.partner1Name,
            partner2Name: profile.partner2Name,
            upiId: profile.upiId,
            mobileNumber: profile.mobileNumber,
            whatsappNumber: profile.whatsappNumber,
          }}
        />
      )}
    </div>
  );
}
