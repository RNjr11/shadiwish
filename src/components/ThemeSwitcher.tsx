"use client";

import { THEMES, ThemeDefinition } from "@/lib/themes";
import { Check, Heart, Gift, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface ThemeSwitcherProps {
  currentTheme: string;
  onSelectTheme: (themeId: string) => void;
}

export function ThemeSwitcher({
  currentTheme,
  onSelectTheme,
}: ThemeSwitcherProps) {
  const { t } = useLanguage();
  const themeList = Object.values(THEMES);

  const getThemeLocalized = (themeId: string) => {
    switch (themeId) {
      case "jaipur-rose":
        return {
          name: t.theme_jaipur_rose,
          desc: t.theme_jaipur_rose_desc,
        };
      case "emerald-peacock":
        return {
          name: t.theme_emerald_peacock,
          desc: t.theme_emerald_peacock_desc,
        };
      case "royal-maroon":
      default:
        return {
          name: t.theme_royal_maroon,
          desc: t.theme_royal_maroon_desc,
        };
    }
  };

  const activeThemeObj = THEMES[currentTheme] || THEMES["royal-maroon"];
  const activeLocalized = getThemeLocalized(currentTheme);

  return (
    <div className="space-y-4">
      {/* 3 Theme Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {themeList.map((theme: ThemeDefinition) => {
          const isSelected = currentTheme === theme.id;
          const loc = getThemeLocalized(theme.id);

          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onSelectTheme(theme.id)}
              className={`relative flex flex-col p-4 rounded-xl text-left transition-all duration-300 border ${
                isSelected
                  ? "border-[#f59e0b] ring-2 ring-[#f59e0b]/50 bg-black/60 shadow-[0_0_20px_rgba(245,158,11,0.25)] scale-[1.02]"
                  : "border-neutral-700 bg-black/30 hover:border-neutral-500 opacity-80 hover:opacity-100"
              }`}
            >
              {isSelected && (
                <span className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#f59e0b] text-[#3b0207] shadow-sm">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
              )}
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className="inline-block w-4 h-4 rounded-full border border-white/20"
                  style={{ backgroundColor: theme.primaryColor }}
                />
                <span
                  className="inline-block w-4 h-4 rounded-full border border-white/20 -ml-2"
                  style={{ backgroundColor: theme.goldAccent }}
                />
                <h4 className="font-semibold text-sm text-[#fef3c7]">{loc.name}</h4>
              </div>
              <p className="text-[11px] text-neutral-300 mt-1 line-clamp-2 leading-relaxed">
                {loc.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Live Color & Theme Preview with Clicking */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 transition-all duration-500 shadow-lg ${activeThemeObj.cardBg} ${activeThemeObj.cardBorder}`}
      >
        <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-3 text-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#f59e0b]" />
            <span className="font-bold text-[#fef08a]">
              {t.preview_theme}: {activeLocalized.name}
            </span>
          </div>
          <span className="text-[11px] text-neutral-300">
            Selected Card Style
          </span>
        </div>

        {/* Live Mockup */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-[#f59e0b] to-[#b91c1c] flex items-center justify-center text-white shadow-sm">
              <Heart className="h-4 w-4 fill-white" />
            </div>
            <div>
              <span className={`text-sm font-bold block ${activeThemeObj.headerFontClass}`}>
                Rohan &amp; Priya
              </span>
              <span className="text-[11px] text-neutral-300">
                Auspicious Wedding Celebration
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-xs px-3 py-1 rounded-full font-semibold ${activeThemeObj.accentBadge}`}>
              Sample Milestone
            </span>
            <button
              type="button"
              className={`px-3 py-1 rounded-lg text-xs font-bold shadow transition ${activeThemeObj.buttonClass}`}
            >
              Gift Shagun
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
