"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Copy, Check, Share2, MessageCircle, ExternalLink, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  slug: string;
  coupleNames: string;
}

export function ShareModal({
  isOpen,
  onClose,
  slug,
  coupleNames,
}: ShareModalProps) {
  const { t, language } = useLanguage();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const publicUrl = typeof window !== "undefined"
    ? `${window.location.origin}/card/${slug}`
    : `http://localhost:3000/card/${slug}`;

  const getGreeting = () => {
    if (language === "bn") {
      return `🌸 নমস্কার! আমরা আনন্দের সাথে আমাদের বিবাহ উইশলিস্ট ও শগুন কার্ড শেয়ার করছি। আপনাদের আন্তরিক আশীর্বাদ ও শুভেচ্ছা আমাদের কাছে অত্যন্ত মূল্যবান: ${publicUrl}`;
    }
    if (language === "hi") {
      return `🌸 सादर नमस्कार! हम अत्यंत प्रसन्नता के साथ अपनी शादी की विशलिस्ट व शगुन कार्ड साझा कर रहे हैं। आपका आशीर्वाद और स्नेह हमारे लिए अनमोल है: ${publicUrl}`;
    }
    return `🌸 Warm Greetings! We are delighted to share our Wedding Wishlist & Shagun Card. Your blessings and presence mean the world to us: ${publicUrl}`;
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(getGreeting())}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${coupleNames} - ${t.wedding_wishlist_card}`,
          text: `Celebrate with us! Check out our wedding wishlist & shagun card.`,
          url: publicUrl,
        });
      } catch (err) {
        // user cancelled
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md rounded-2xl bg-[#1a0408] border border-[#f59e0b]/40 p-6 shadow-[0_10px_40px_rgba(245,158,11,0.2)] text-white">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center mb-6">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b]/20 border border-[#f59e0b]/40 text-[#f59e0b]">
            <Share2 className="h-6 w-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#fef3c7]">
            {t.share_card}
          </h3>
          <p className="text-xs text-[#fde047]/80 mt-1">
            Send to friends &amp; family or print QR on wedding invitations
          </p>
        </div>

        {/* Dynamic QR Code */}
        <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl mb-5 shadow-inner">
          <QRCodeSVG
            value={publicUrl}
            size={180}
            level="H"
            includeMargin={true}
          />
          <p className="text-xs font-semibold text-neutral-700 mt-2">
            Scan to view {coupleNames}&apos;s Card
          </p>
        </div>

        {/* Link input with copy button */}
        <div className="flex items-center gap-2 rounded-lg bg-black/40 border border-[#f59e0b]/30 p-2 mb-4">
          <input
            type="text"
            readOnly
            value={publicUrl}
            className="w-full bg-transparent text-xs text-[#fef08a] outline-none font-mono px-2"
          />
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#d97706] hover:bg-[#b45309] text-white text-xs font-semibold transition shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>{t.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{t.copy}</span>
              </>
            )}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white py-3 px-4 font-semibold text-sm transition shadow-md"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleNativeShare}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b91c1c] to-[#d97706] hover:brightness-110 text-white py-3 px-4 font-semibold text-sm transition shadow-md"
          >
            <Share2 className="h-4 w-4" />
            <span>{t.share_card}</span>
          </button>
        </div>

        <div className="mt-4 text-center">
          <a
            href={`/card/${slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs text-[#fde047]/80 hover:text-[#fef08a] transition underline underline-offset-4"
          >
            <ExternalLink className="h-3 w-3" />
            <span>{t.view_public_card}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
