"use client";

import { Gift, CheckCircle2 } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface WishCardProps {
  wish: {
    id: string;
    title: string;
    description?: string | null;
    category: string;
    targetAmount: number;
    photoUrl?: string | null;
    isLocked: boolean;
    approvedAmount: number;
    approvedCount: number;
  };
  onGiftClick: (wish: any) => void;
  cardBgClass?: string;
  cardBorderClass?: string;
  buttonClass?: string;
}

export function WishCard({
  wish,
  onGiftClick,
  cardBgClass = "bg-[#180306]/90 backdrop-blur-md",
  cardBorderClass = "border-[#f59e0b]/30 shadow-[0_4px_25px_rgba(245,158,11,0.12)]",
  buttonClass = "bg-gradient-to-r from-[#b91c1c] via-[#d97706] to-[#b91c1c] text-white hover:brightness-110",
}: WishCardProps) {
  const { t } = useLanguage();

  const percentage = Math.min(
    100,
    Math.round((wish.approvedAmount / wish.targetAmount) * 100)
  );

  const isCompleted = wish.approvedAmount >= wish.targetAmount;
  const remaining = Math.max(0, wish.targetAmount - wish.approvedAmount);

  return (
    <div
      className={`relative rounded-2xl border overflow-hidden transition-all duration-300 hover:shadow-2xl flex flex-col ${cardBgClass} ${cardBorderClass}`}
    >
      {/* Wish Photo Banner */}
      <div className="relative h-44 w-full bg-neutral-900 overflow-hidden">
        {wish.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={wish.photoUrl}
            alt={wish.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#3b0207] to-[#120205] text-[#f59e0b]/50">
            <Gift className="h-12 w-12 stroke-1" />
            <span className="text-xs font-serif text-[#fde047]/60 mt-1">{t.milestones_wishes}</span>
          </div>
        )}

        {/* Category Tag */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/70 backdrop-blur-md text-[#fde047] border border-[#f59e0b]/40">
            {wish.category}
          </span>
        </div>

        {/* Completed Badge */}
        {isCompleted && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#059669]/90 text-white shadow-md">
              <CheckCircle2 className="h-3 w-3" />
              <span>{t.fulfilled}</span>
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="font-serif text-lg font-bold text-[#fef3c7] leading-snug">
            {wish.title}
          </h4>

          {wish.description && (
            <p className="text-xs text-neutral-300 mt-1.5 line-clamp-2 leading-relaxed">
              {wish.description}
            </p>
          )}
        </div>

        {/* Dynamic Progress Bar (calculated strictly from APPROVED contributions) */}
        <div className="mt-4 pt-3 border-t border-white/10">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-[#fde047] font-semibold">
              {formatINR(wish.approvedAmount)}{" "}
              <span className="text-neutral-400 font-normal">{t.collected}</span>
            </span>
            <span className="text-[#fef3c7] font-bold">{percentage}%</span>
          </div>

          {/* Progress Track */}
          <div className="w-full h-2.5 rounded-full bg-black/60 overflow-hidden border border-white/10 p-[1px]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#d97706] to-[#22c55e] transition-all duration-700 ease-out shadow-[0_0_8px_rgba(217,119,6,0.5)]"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-2">
            <span>Target: {formatINR(wish.targetAmount)}</span>
            <span>
              {isCompleted ? (
                <span className="text-[#22c55e] font-semibold">{t.fulfilled}</span>
              ) : (
                <span>{formatINR(remaining)} {t.to_go}</span>
              )}
            </span>
          </div>
        </div>

        {/* Gift Button */}
        <button
          type="button"
          onClick={() => onGiftClick(wish)}
          className={`w-full mt-4 flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 font-bold text-xs sm:text-sm shadow-md active:scale-98 transition ${buttonClass}`}
        >
          <Gift className="h-4 w-4" />
          <span>{t.gift_shagun_upi}</span>
        </button>
      </div>
    </div>
  );
}
