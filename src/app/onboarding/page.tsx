"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Sparkles, ArrowRight, Calendar } from "lucide-react";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { PhotoUploadStudio } from "@/components/PhotoUploadStudio";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { isValidUpiId } from "@/lib/utils";

export default function OnboardingPage() {
  const router = useRouter();
  const { update } = useSession();
  const { t } = useLanguage();

  const [partner1Name, setPartner1Name] = useState("");
  const [partner2Name, setPartner2Name] = useState("");
  const [weddingDate, setWeddingDate] = useState("2026-12-18");
  const [slug, setSlug] = useState("");
  const [upiId, setUpiId] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [sameAsUpiMobile, setSameAsUpiMobile] = useState(true);
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [theme, setTheme] = useState("royal-maroon");
  const [venue, setVenue] = useState("");
  const [story, setStory] = useState("");
  const [coverPhotoUrl, setCoverPhotoUrl] = useState("/themes/royal-maroon-bg.svg");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const dateInputRef = useRef<HTMLInputElement>(null);

  const handleNameChange = (p1: string, p2: string) => {
    if (!slug || slug === autoSlug(partner1Name, partner2Name)) {
      setSlug(autoSlug(p1, p2));
    }
  };

  const autoSlug = (p1: string, p2: string) => {
    const s1 = p1.trim().toLowerCase().split(" ")[0] || "";
    const s2 = p2.trim().toLowerCase().split(" ")[0] || "";
    if (s1 && s2) return `${s1}-and-${s2}`;
    if (s1) return s1;
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!isValidUpiId(upiId)) {
      setErrorMsg("Please enter a valid UPI VPA (e.g. name@okhdfcbank or 8961065824@ptaxis). Raw phone numbers without '@' are not allowed.");
      return;
    }

    const cleanMobile = mobileNumber.replace(/\D/g, "").slice(-10);
    if (cleanMobile.length !== 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number linked to your UPI.");
      return;
    }

    const effectiveWhatsapp = sameAsUpiMobile ? cleanMobile : whatsappNumber.replace(/\D/g, "").slice(-10);
    if (effectiveWhatsapp.length !== 10) {
      setErrorMsg("Please enter a valid 10-digit WhatsApp number.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partner1Name,
          partner2Name,
          weddingDate,
          slug,
          upiId,
          mobileNumber,
          whatsappNumber: sameAsUpiMobile ? mobileNumber : whatsappNumber,
          theme,
          coverPhotoUrl,
          venue,
          story,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to save profile");
      }

      await update();
      router.push("/dashboard");
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-gradient-to-b from-[#1b0307] via-[#2f050d] to-[#120205] text-[#fef3c7] relative">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>

      <div className="max-w-2xl mx-auto rounded-3xl bg-[#180306]/90 border border-[#f59e0b]/40 p-6 sm:p-10 shadow-[0_15px_50px_rgba(245,158,11,0.25)] backdrop-blur-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#781d1d]/60 text-[#fde047] border border-[#f59e0b]/40 mb-3">
            <Sparkles className="h-3.5 w-3.5 text-[#f59e0b]" />
            <span>{t.app_name}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#fef3c7]">
            {t.create_your_card}
          </h2>
          <p className="text-xs sm:text-sm text-[#fde047]/80 mt-1">
            {t.onboarding_subtitle}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 rounded-xl bg-red-950/80 border border-red-500/50 p-4 text-xs sm:text-sm text-red-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Couple Names */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.partner1_name}
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Rohan Sharma"
                value={partner1Name}
                onChange={(e) => {
                  setPartner1Name(e.target.value);
                  handleNameChange(e.target.value, partner2Name);
                }}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#f59e0b]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.partner2_name}
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Priya Verma"
                value={partner2Name}
                onChange={(e) => {
                  setPartner2Name(e.target.value);
                  handleNameChange(partner1Name, e.target.value);
                }}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#f59e0b]"
              />
            </div>
          </div>

          {/* Wedding Date & Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.wedding_date}
              </label>
              <div className="relative flex items-center">
                <input
                  ref={dateInputRef}
                  type="date"
                  required
                  value={weddingDate}
                  onChange={(e) => setWeddingDate(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 pl-4 pr-10 py-2.5 text-sm text-white focus:outline-none focus:border-[#f59e0b] [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-10 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => {
                    dateInputRef.current?.showPicker?.();
                    dateInputRef.current?.focus();
                  }}
                  aria-label="Open calendar"
                  className="absolute right-3 text-[#f59e0b] hover:text-[#fde047] transition pointer-events-none"
                >
                  <Calendar className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.public_url_slug}
              </label>
              <div className="flex items-center rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3 py-2 text-sm text-white focus-within:border-[#f59e0b]">
                <span className="text-neutral-500 text-xs mr-1 font-mono">/card/</span>
                <input
                  type="text"
                  required
                  placeholder="rohan-and-priya"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full bg-transparent text-sm text-[#fef08a] outline-none font-mono"
                />
              </div>
            </div>
          </div>

          {/* UPI ID & Mobile Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.receiving_upi} *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. name@okhdfcbank"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className={`w-full rounded-xl bg-black/40 border px-4 py-2.5 text-sm text-[#fef08a] font-mono focus:outline-none ${
                  upiId.trim().length > 0 && !isValidUpiId(upiId)
                    ? "border-amber-500/70 focus:border-amber-500"
                    : "border-[#f59e0b]/30 focus:border-[#f59e0b]"
                }`}
              />
              {upiId.trim().length > 0 && !isValidUpiId(upiId) ? (
                <p className="text-[11px] text-amber-300 mt-1">
                  ⚠️ Enter a full UPI ID containing @ (e.g. name@okhdfcbank).
                </p>
              ) : (
                <p className="text-[11px] text-[#fde047]/70 mt-1">
                  {t.upi_zero_fee_note}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                UPI Linked Mobile Number *
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. 9876543210"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-4 py-2.5 text-sm text-[#fef08a] font-mono focus:outline-none focus:border-[#f59e0b]"
              />
              <p className="text-[11px] text-[#fde047]/70 mt-1">
                Guests can also pay directly using this 10-digit UPI mobile number.
              </p>
            </div>
          </div>

          {/* WhatsApp Number */}
          <div className="rounded-2xl bg-black/25 border border-[#f59e0b]/20 p-4 space-y-3">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={sameAsUpiMobile}
                onChange={(e) => setSameAsUpiMobile(e.target.checked)}
                className="h-4 w-4 rounded border-[#f59e0b]/50 bg-black/60 text-[#f59e0b] focus:ring-[#f59e0b]"
              />
              <span className="text-xs font-semibold text-[#fef3c7]">
                WhatsApp number is same as UPI linked mobile number
              </span>
            </label>

            {!sameAsUpiMobile && (
              <div>
                <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-4 py-2.5 text-sm text-[#fef08a] font-mono focus:outline-none focus:border-[#f59e0b]"
                />
                <p className="text-[11px] text-[#fde047]/70 mt-1">
                  Guests can send their shagun confirmation to this WhatsApp number.
                </p>
              </div>
            )}
          </div>

          {/* Card Theme Selection with live preview color change */}
          <div>
            <label className="block text-xs font-semibold text-[#fef3c7] mb-2">
              {t.select_theme}
            </label>
            <ThemeSwitcher currentTheme={theme} onSelectTheme={setTheme} />
          </div>

          {/* Cover Photo with Frame & Crop Studio */}
          <div>
            <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
              {t.couple_photo}
            </label>
            <PhotoUploadStudio
              currentPhotoUrl={coverPhotoUrl}
              onPhotoUploaded={setCoverPhotoUrl}
              uploadLabel={t.upload_photo}
              uploadingLabel={t.uploading}
              onError={setErrorMsg}
            />
          </div>

          {/* Venue & Story */}
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.venue}
              </label>
              <input
                type="text"
                placeholder="e.g. Udaipur, Rajasthan"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-4 py-2 text-sm text-white focus:outline-none focus:border-[#f59e0b]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.welcome_message}
              </label>
              <textarea
                rows={2}
                placeholder="Share a sweet welcome note or a bit of your love story..."
                value={story}
                onChange={(e) => setStory(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-4 py-2 text-sm text-white focus:outline-none focus:border-[#f59e0b]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || !partner1Name.trim() || !partner2Name.trim() || !slug.trim() || !upiId.trim()}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#d97706] py-4 px-6 font-serif font-bold text-base text-[#3a060d] shadow-[0_4px_25px_rgba(245,158,11,0.35)] hover:brightness-110 active:scale-98 transition disabled:opacity-50"
          >
            {submitting ? (
              <span>{t.loading}</span>
            ) : (
              <>
                <span>{t.publish_card_button}</span>
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
