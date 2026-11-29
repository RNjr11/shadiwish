import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a number to Indian Rupee currency format (e.g. ₹1,50,000)
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Normalizes a phone number for WhatsApp `wa.me` links, defaulting to +91 (India)
 * when a 10-digit number (or leading-0 11-digit number) is provided.
 */
export function formatWhatsAppPhone(phone?: string | null): string {
  if (!phone) return "";
  let digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

/**
 * Strict NPCI UPI VPA Validation Regex:
 * Enforces valid handle format (e.g. name@okhdfcbank, 8961065824@ptaxis).
 * Rejects raw 10-digit phone numbers without @handle.
 */
export const UPI_VPA_REGEX = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;

export function isValidUpiId(upiId: string): boolean {
  if (!upiId) return false;
  return UPI_VPA_REGEX.test(upiId.trim());
}

/**
 * Clean root schemes for popular UPI applications without payment query parameters.
 * Used to launch apps cleanly to their home screen so users can paste the copied UPI ID,
 * avoiding NPCI P2M intent blocks on browser redirects.
 */
export const UPI_ROOT_SCHEMES = {
  gpay: "tez://upi/",
  phonepe: "phonepe://",
  paytm: "paytmmp://",
} as const;

export interface FinanceAppOption {
  id: string;
  name: string;
  iosScheme: string;
  androidIntent: string;
  badgeColor: string;
}

/**
 * Clean root-launch definitions for Indian UPI & finance apps.
 * Uses Android `intent://` with exact package names on Android Chrome
 * (since Chrome often blocks bare `phonepe://` / `paytmmp://` schemes)
 * and standard root schemes on iOS. Zero payment query parameters are passed.
 */
export const FINANCE_APPS: FinanceAppOption[] = [
  {
    id: "gpay",
    name: "Google Pay",
    iosScheme: "tez://upi/",
    androidIntent: "intent://#Intent;scheme=tez;package=com.google.android.apps.nbu.paisa.user;end;",
    badgeColor: "bg-[#1e293b] hover:bg-[#334155] border-blue-500/40 text-blue-200",
  },
  {
    id: "phonepe",
    name: "PhonePe",
    iosScheme: "phonepe://",
    androidIntent: "intent://#Intent;scheme=phonepe;package=com.phonepe.app;end;",
    badgeColor: "bg-[#2e1065] hover:bg-[#3b0764] border-purple-500/40 text-purple-200",
  },
  {
    id: "paytm",
    name: "Paytm",
    iosScheme: "paytmmp://",
    androidIntent: "intent://#Intent;scheme=paytmmp;package=net.one97.paytm;end;",
    badgeColor: "bg-[#0c4a6e] hover:bg-[#075985] border-cyan-500/40 text-cyan-200",
  },
  {
    id: "bhim",
    name: "BHIM UPI",
    iosScheme: "bhim://",
    androidIntent: "intent://#Intent;scheme=bhim;package=in.org.npci.upiapp;end;",
    badgeColor: "bg-[#14532d] hover:bg-[#166534] border-emerald-500/40 text-emerald-200",
  },
  {
    id: "cred",
    name: "CRED",
    iosScheme: "credpay://",
    androidIntent: "intent://#Intent;scheme=credpay;package=com.dreamplug.androidapp;end;",
    badgeColor: "bg-neutral-900 hover:bg-neutral-800 border-neutral-500/40 text-neutral-200",
  },
  {
    id: "amazonpay",
    name: "Amazon Pay",
    iosScheme: "amazonpay://",
    androidIntent: "intent://#Intent;scheme=amazonpay;package=in.amazon.mShop.android.shopping;end;",
    badgeColor: "bg-[#451a03] hover:bg-[#78350f] border-amber-500/40 text-amber-200",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Pay",
    iosScheme: "whatsapp://",
    androidIntent: "intent://#Intent;scheme=whatsapp;package=com.whatsapp;end;",
    badgeColor: "bg-[#064e3b] hover:bg-[#065f46] border-green-500/40 text-green-200",
  },
  {
    id: "navi",
    name: "Navi UPI",
    iosScheme: "navi://",
    androidIntent: "intent://#Intent;package=com.naviapp;end;",
    badgeColor: "bg-[#1e1b4b] hover:bg-[#312e81] border-indigo-500/40 text-indigo-200",
  },
  {
    id: "supermoney",
    name: "Super.money",
    iosScheme: "supermoney://",
    androidIntent: "intent://#Intent;package=money.super.payments;end;",
    badgeColor: "bg-[#3b0764] hover:bg-[#581c87] border-fuchsia-500/40 text-fuchsia-200",
  },
];

/**
 * Encodes a standard NPCI UPI URI strictly for visual QR rendering (qrcode.react).
 * Format: upi://pay?pa=<UPI_ID>&pn=<NAME>&am=<AMOUNT>&cu=INR
 * 
 * IMPORTANT: This string is strictly for visual QR canvas generation and camera/gallery scanning.
 * It is NEVER used for browser redirects (window.location.href) to prevent NPCI P2M intent blocks.
 */
export function buildUpiQrString({
  upiId,
  name,
  amount,
  note,
}: {
  upiId: string;
  name?: string;
  amount?: number;
  note?: string;
}): string {
  const cleanUpi = upiId.trim();
  const params = new URLSearchParams();
  params.set("pa", cleanUpi);

  if (name && name.trim()) {
    const sanitizedName = name
      .replace(/[&]/g, "and")
      .replace(/[^a-zA-Z0-9 ]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .substring(0, 50);
    if (sanitizedName) params.set("pn", sanitizedName);
  }

  if (amount !== undefined && Number(amount) > 0) {
    const num = Number(amount);
    const cleanAmount = Number.isInteger(num) ? num.toString() : num.toFixed(2);
    params.set("am", cleanAmount);
  }

  params.set("cu", "INR");

  if (note && note.trim()) {
    const safeNote = note
      .replace(/[&]/g, "and")
      .replace(/[^a-zA-Z0-9 ]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .substring(0, 25);
    if (safeNote) params.set("tn", safeNote);
  }

  return `upi://pay?${params.toString()}`;
}

/**
 * Builds standard NPCI-compliant UPI links for backward compatibility.
 */
export function buildUpiLinks({
  upiId,
  amount,
  name,
  note,
}: {
  upiId: string;
  amount?: number;
  name?: string;
  note?: string;
}): {
  generic: string;
  gpay: string;
  phonepe: string;
  paytm: string;
  androidIntentGpay: string;
  androidIntentPhonepe: string;
  androidIntentPaytm: string;
  androidIntentGeneric: string;
} {
  const cleanUpi = upiId.trim();
  const params = new URLSearchParams();
  params.set("pa", cleanUpi);

  if (name && name.trim()) {
    const sanitizedName = name
      .replace(/[&]/g, "and")
      .replace(/[^a-zA-Z0-9 ]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .substring(0, 50);
    if (sanitizedName) params.set("pn", sanitizedName);
  }

  if (amount !== undefined && Number(amount) > 0) {
    const num = Number(amount);
    const cleanAmount = Number.isInteger(num) ? num.toString() : num.toFixed(2);
    params.set("am", cleanAmount);
  }

  params.set("cu", "INR");

  const upiQuery = params.toString();

  return {
    generic: `upi://pay?${upiQuery}`,
    gpay: `upi://pay?${upiQuery}`,
    phonepe: `upi://pay?${upiQuery}`,
    paytm: `upi://pay?${upiQuery}`,
    androidIntentGeneric: `intent://pay?${upiQuery}#Intent;scheme=upi;end;`,
    androidIntentGpay: `intent://pay?${upiQuery}#Intent;scheme=upi;package=com.google.android.apps.nbu.paisa.user;end;`,
    androidIntentPhonepe: `intent://pay?${upiQuery}#Intent;scheme=upi;package=com.phonepe.app;end;`,
    androidIntentPaytm: `intent://pay?${upiQuery}#Intent;scheme=upi;package=net.one97.paytm;end;`,
  };
}

/**
 * Formats wedding date to auspicious display string
 */
export function formatWeddingDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
