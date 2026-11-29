export interface MilestonePreset {
  id: string;
  title: string;
  category: string;
  suggestedAmount: number;
  description: string;
  defaultPhotoUrl?: string;
  iconName: string;
}

export const MILESTONE_PRESETS: MilestonePreset[] = [
  {
    id: "honeymoon-flights",
    title: "Honeymoon Flights & Tickets",
    category: "Travel & Honeymoon",
    suggestedAmount: 75000,
    description: "Help us take off on our dream honeymoon adventure across the sea!",
    iconName: "Plane",
  },
  {
    id: "first-home-coffee-machine",
    title: "First Home Coffee Machine",
    category: "Home & Kitchen",
    suggestedAmount: 25000,
    description: "For our morning coffee rituals and brewing delicious memories together.",
    iconName: "Coffee",
  },
  {
    id: "living-room-sofa",
    title: "Living Room Sofa & Cozy Decor",
    category: "Home & Living",
    suggestedAmount: 50000,
    description: "A cozy velvet sofa where we will host movie nights and welcome family.",
    iconName: "Armchair",
  },
  {
    id: "date-night-fund",
    title: "Date Night Fund & Candlelight Dinners",
    category: "Experiences",
    suggestedAmount: 15000,
    description: "Sponsor our post-wedding date nights and romantic dinners under the stars.",
    iconName: "UtensilsCrossed",
  },
  {
    id: "kitchen-essentials",
    title: "Cast Iron Cookware & Kitchen Chef Set",
    category: "Home & Kitchen",
    suggestedAmount: 20000,
    description: "For cooking traditional feasts and experimenting with new recipes.",
    iconName: "ChefHat",
  },
  {
    id: "smart-tv-soundbar",
    title: "Smart 4K TV & Home Theatre Soundbar",
    category: "Electronics",
    suggestedAmount: 45000,
    description: "To binge-watch our favorite series and reliving our wedding videos in 4K.",
    iconName: "Tv",
  },
  {
    id: "wellness-spa-retreat",
    title: "Post-Wedding Ayurvedic Spa Retreat",
    category: "Experiences",
    suggestedAmount: 30000,
    description: "Rest, rejuvenation, and pampering after all the energetic dance celebrations!",
    iconName: "Sparkles",
  },
  {
    id: "traditional-gold-shagun",
    title: "Traditional Shagun & Gold Coin Fund",
    category: "Shagun & Blessings",
    suggestedAmount: 51000,
    description: "A timeless auspicious blessing for wealth, luck, and prosperous new beginnings.",
    iconName: "Coins",
  },
  {
    id: "custom-wish",
    title: "Custom Wish / Personal Milestone",
    category: "Custom",
    suggestedAmount: 10000,
    description: "Specify your own personalized dream milestone for friends and family to gift.",
    iconName: "Gift",
  },
];
