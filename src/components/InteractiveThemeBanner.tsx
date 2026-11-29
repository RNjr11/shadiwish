"use client";

import { useState } from "react";
import { THEMES, ThemeDefinition } from "@/lib/themes";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Sparkles, Heart, Gift, CheckCircle2 } from "lucide-react";

export function InteractiveThemeBanner() {
  const { t } = useLanguage();
  const [selectedThemeId, setSelectedThemeId] = useState<string>("royal-maroon");

  const themes = [
    {
      id: "royal-maroon",
      name: t.theme_royal_maroon,
      desc: t.theme_royal_maroon_desc,
      emoji: "✨",
      btnClass: "bg-[#7f1d1d] text-[#fef08a] border-[#f59e0b]/60",
      activeRing: "ring-2 ring-[#f59e0b] shadow-[0_0_15px_rgba(245,158,11,0.5)]",
    },
    {
      id: "jaipur-rose",
      name: t.theme_jaipur_rose,
      desc: t.theme_jaipur_rose_desc,
      emoji: "🌸",
      btnClass: "bg-[#831843] text-[#fbcfe8] border-[#f472b6]/60",
      activeRing: "ring-2 ring-[#f472b6] shadow-[0_0_15px_rgba(244,114,182,0.5)]",
    },
    {
      id: "emerald-peacock",
      name: t.theme_emerald_peacock,
      desc: t.theme_emerald_peacock_desc,
      emoji: "🦚",
      btnClass: "bg-[#064e3b] text-[#a7f3d0] border-[#10b981]/60",
      activeRing: "ring-2 ring-[#10b981] shadow-[0_0_15px_rgba(16,185,129,0.5)]",
    },
  ];

  const currentTheme = THEMES[selectedThemeId] || THEMES["royal-maroon"];

  return (
    <div
      className={`mt-16 rounded-3xl border border-[#f59e0b]/40 ${currentTheme.bgGradient} p-6 sm:p-10 text-center shadow-2xl transition-all duration-500`}
    >
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-black/40 text-[#fde047] border border-[#f59e0b]/30 mb-3">
        <Sparkles className="h-3.5 w-3.5 text-[#f59e0b]" />
        <span>{t.preview_theme}</span>
      </div>

      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#fef3c7]">
        {t.theme_banner_title}
      </h3>
      <p className="text-xs sm:text-sm text-[#fde047]/80 mt-1.5 max-w-lg mx-auto">
        {t.theme_banner_subtitle}
      </p>

      {/* Clickable CTA Theme Pills */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {themes.map((theme) => {
          const isActive = selectedThemeId === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => setSelectedThemeId(theme.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all duration-300 transform active:scale-95 ${
                theme.btnClass
              } ${isActive ? `${theme.activeRing} scale-105` : "opacity-75 hover:opacity-100"}`}
            >
              <span className="mr-1.5">{theme.emoji}</span>
              <span>{theme.name}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Live Theme Look-and-Feel Showcase */}
      <div className="mt-8 max-w-xl mx-auto rounded-2xl border p-6 text-left transition-all duration-500 backdrop-blur-md shadow-xl bg-black/50 border-[#f59e0b]/40">
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <span
              className="w-4 h-4 rounded-full border border-white/30"
              style={{ backgroundColor: currentTheme.primaryColor }}
            />
            <span
              className="w-4 h-4 rounded-full border border-white/30 -ml-2"
              style={{ backgroundColor: currentTheme.goldAccent }}
            />
            <h4 className="font-serif font-bold text-sm text-[#fef08a]">
              {themes.find((t) => t.id === selectedThemeId)?.name}
            </h4>
          </div>
          <span className="text-[11px] font-semibold text-[#fde047]/80 flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#10b981]" />
            <span>Active Look & Feel</span>
          </span>
        </div>

        <p className="text-xs text-neutral-200 leading-relaxed mb-4">
          {themes.find((t) => t.id === selectedThemeId)?.desc}
        </p>

        {/* Mini Preview Mockup */}
        <div
          className={`rounded-xl border p-4 transition-all duration-500 ${currentTheme.cardBg} ${currentTheme.cardBorder}`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#f59e0b] to-[#b91c1c] flex items-center justify-center text-white">
                <Heart className="h-4 w-4 fill-white" />
              </div>
              <div>
                <span className={`text-xs font-bold block ${currentTheme.headerFontClass}`}>
                  Rohan &amp; Priya
                </span>
                <span className="text-[10px] text-neutral-400 block">
                  Wedding Celebration
                </span>
              </div>
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${currentTheme.accentBadge}`}>
              Wishlist Card
            </span>
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/10">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-semibold text-[#fef08a] flex items-center gap-1">
                <Gift className="h-3.5 w-3.5 text-[#f59e0b]" />
                <span>Honeymoon Flights</span>
              </span>
              <span className="text-[11px] text-[#22c55e] font-bold">₹32,000 / ₹75,000</span>
            </div>
            <div className="w-full h-2 rounded-full bg-black/60 overflow-hidden border border-white/10 my-1.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#d97706] to-[#22c55e]"
                style={{ width: "45%" }}
              />
            </div>
            <button
              type="button"
              className={`w-full mt-2 py-1.5 rounded-lg text-xs font-bold shadow-md transition ${currentTheme.buttonClass}`}
            >
              Gift Shagun via UPI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
