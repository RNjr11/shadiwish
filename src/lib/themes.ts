export interface ThemeDefinition {
  id: string;
  name: string;
  tagline: string;
  description: string;
  primaryColor: string;
  goldAccent: string;
  bgGradient: string;
  cardBg: string;
  cardBorder: string;
  accentBadge: string;
  buttonClass: string;
  headerFontClass: string;
  ornamentClass: string;
  patternType: "mandala" | "floral" | "peacock";
}

export const THEMES: Record<string, ThemeDefinition> = {
  "royal-maroon": {
    id: "royal-maroon",
    name: "Royal Maroon & Gold",
    tagline: "शाही लाल और स्वर्ण",
    description: "Deep regal vermilion and crimson with opulent antique gold borders and traditional mandalas.",
    primaryColor: "#7f1d1d",
    goldAccent: "#d97706",
    bgGradient: "bg-gradient-to-b from-[#2a0408] via-[#4d0711] to-[#1c0205]",
    cardBg: "bg-[#180306]/90 backdrop-blur-md",
    cardBorder: "border-[#e0a944]/40 shadow-[0_4px_25px_rgba(224,169,68,0.15)]",
    accentBadge: "bg-[#7f1d1d] text-[#fef08a] border border-[#d97706]/40",
    buttonClass: "bg-gradient-to-r from-[#b91c1c] via-[#d97706] to-[#b91c1c] text-white hover:brightness-110",
    headerFontClass: "font-serif text-[#fef3c7]",
    ornamentClass: "text-[#d4af37]",
    patternType: "mandala",
  },
  "jaipur-rose": {
    id: "jaipur-rose",
    name: "Jaipur Rose & Peach Blossom",
    tagline: "गुलाबी नगरी की छटा",
    description: "Vibrant blush rose and peach silk with delicate floral jali motifs and warm rose-gold glow.",
    primaryColor: "#9d174d",
    goldAccent: "#f59e0b",
    bgGradient: "bg-gradient-to-b from-[#3b0821] via-[#50072b] to-[#250414]",
    cardBg: "bg-[#280415]/90 backdrop-blur-md",
    cardBorder: "border-[#f472b6]/40 shadow-[0_4px_25px_rgba(244,114,182,0.15)]",
    accentBadge: "bg-[#831843] text-[#fbcfe8] border border-[#f472b6]/40",
    buttonClass: "bg-gradient-to-r from-[#db2777] via-[#f59e0b] to-[#be185d] text-white hover:brightness-110",
    headerFontClass: "font-serif text-[#ffe4e6]",
    ornamentClass: "text-[#fb7185]",
    patternType: "floral",
  },
  "emerald-peacock": {
    id: "emerald-peacock",
    name: "Emerald Peacock & Royal Ivory",
    tagline: "शाही मोरपंखी और पन्ना",
    description: "Deep royal emerald and peacock teal with antique brass accents and feather filigree.",
    primaryColor: "#064e3b",
    goldAccent: "#d97706",
    bgGradient: "bg-gradient-to-b from-[#022c22] via-[#064e3b] to-[#011b15]",
    cardBg: "bg-[#042019]/90 backdrop-blur-md",
    cardBorder: "border-[#10b981]/40 shadow-[0_4px_25px_rgba(16,185,129,0.15)]",
    accentBadge: "bg-[#064e3b] text-[#a7f3d0] border border-[#10b981]/40",
    buttonClass: "bg-gradient-to-r from-[#047857] via-[#d97706] to-[#0f766e] text-white hover:brightness-110",
    headerFontClass: "font-serif text-[#ecfdf5]",
    ornamentClass: "text-[#34d399]",
    patternType: "peacock",
  },
};

export function getTheme(themeId?: string): ThemeDefinition {
  if (themeId && THEMES[themeId]) {
    return THEMES[themeId];
  }
  return THEMES["royal-maroon"];
}
