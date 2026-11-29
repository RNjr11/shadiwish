"use client";

import { Sparkles, Heart, Quote } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface Blessing {
  id: string;
  guestName: string;
  blessingMessage?: string | null;
  createdAt: string | Date;
}

interface BlessingWallProps {
  blessings: Blessing[];
  coupleNames: string;
  ornamentClass?: string;
  cardBgClass?: string;
  cardBorderClass?: string;
}

export function BlessingWall({
  blessings,
  coupleNames,
  ornamentClass = "text-[#f59e0b]",
  cardBgClass = "bg-[#180306]/90 backdrop-blur-md",
  cardBorderClass = "border-[#f59e0b]/30 shadow-[0_4px_25px_rgba(245,158,11,0.1)]",
}: BlessingWallProps) {
  const { t } = useLanguage();

  return (
    <section className="w-full mt-12 mb-16">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-[#781d1d]/40 text-[#fef08a] border border-[#f59e0b]/30 mb-2">
          <Heart className="h-3.5 w-3.5 fill-[#f59e0b] text-[#f59e0b]" />
          <span>{t.blessing_wall}</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#fef3c7]">
          {t.blessing_wall}
        </h3>
        <p className="text-xs sm:text-sm text-[#fde047]/80 mt-1 max-w-md mx-auto">
          {t.blessing_wall_subtitle}
        </p>
      </div>

      {blessings.length === 0 ? (
        <div className={`rounded-2xl border p-8 text-center ${cardBgClass} ${cardBorderClass}`}>
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b]/10 text-[#f59e0b]">
            <Sparkles className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-[#fef3c7]">
            {t.no_blessings_yet}
          </p>
          <p className="text-xs text-neutral-400 mt-1">
            {t.no_blessings_hint}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {blessings.map((b) => {
            const dateStr = new Date(b.createdAt).toLocaleDateString("en-IN", {
              month: "short",
              day: "numeric",
              year: "numeric",
            });

            return (
              <div
                key={b.id}
                className={`relative rounded-2xl border p-5 transition-all hover:scale-[1.01] ${cardBgClass} ${cardBorderClass}`}
              >
                <Quote className={`absolute right-4 top-4 h-6 w-6 opacity-20 ${ornamentClass}`} />
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#d97706] to-[#b91c1c] flex items-center justify-center text-white font-serif font-bold text-xs shadow-sm">
                    {b.guestName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-[#fef3c7]">
                      {b.guestName}
                    </h4>
                    <span className="text-[11px] text-[#fde047]/70 font-medium">
                      {t.blessed_with_shagun} • {dateStr}
                    </span>
                  </div>
                </div>

                {b.blessingMessage && (
                  <p className="text-xs sm:text-sm text-neutral-200 mt-3 italic leading-relaxed pl-2 border-l-2 border-[#f59e0b]/40">
                    &ldquo;{b.blessingMessage}&rdquo;
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
