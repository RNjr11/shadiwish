"use client";

import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { ArrowLeft, Save, Check, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { PhotoUploadStudio } from "@/components/PhotoUploadStudio";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { isValidUpiId } from "@/lib/utils";

export default function SettingsPage() {
  const { status } = useSession();
  const { t } = useLanguage();

  const [loading, setLoading] = useState(true);
  const [partner1Name, setPartner1Name] = useState("");
  const [partner2Name, setPartner2Name] = useState("");
  const [weddingDate, setWeddingDate] = useState("");
  const [slug, setSlug] = useState("");
  const [upiId, setUpiId] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [sameAsUpiMobile, setSameAsUpiMobile] = useState(true);
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [theme, setTheme] = useState("royal-maroon");
  const [venue, setVenue] = useState("");
  const [story, setStory] = useState("");
  const [coverPhotoUrl, setCoverPhotoUrl] = useState("");

  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const data = await res.json();
          if (data.profile) {
            const p = data.profile;
            setPartner1Name(p.partner1Name);
            setPartner2Name(p.partner2Name);
            setWeddingDate(
              p.weddingDate ? new Date(p.weddingDate).toISOString().split("T")[0] : ""
            );
            setSlug(p.slug);
            setUpiId(p.upiId);
            setMobileNumber(p.mobileNumber || "");
            setWhatsappNumber(p.whatsappNumber || p.mobileNumber || "");
            setSameAsUpiMobile(
              !p.whatsappNumber || p.whatsappNumber === p.mobileNumber
            );
            setTheme(p.theme || "royal-maroon");
            setVenue(p.venue || "");
            setStory(p.story || "");
            setCoverPhotoUrl(p.coverPhotoUrl || "");
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    if (status === "authenticated") {
      loadProfile();
    }
  }, [status]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setStatusMsg("");

    if (upiId && !isValidUpiId(upiId)) {
      setErrorMsg("Please enter a valid UPI VPA (e.g. name@okhdfcbank or 8961065824@ptaxis). Raw phone numbers without '@' are not allowed.");
      return;
    }

    setSaving(true);

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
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
        throw new Error(err.error || "Failed to save settings");
      }

      setStatusMsg(t.copied);
      setTimeout(() => setStatusMsg(""), 3000);
    } catch (err: any) {
      setErrorMsg(err.message || "Error saving profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#120205] text-[#fef3c7]">
        <div className="h-8 w-8 border-4 border-[#f59e0b] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#1b0307] via-[#2a040b] to-[#120205] text-[#fef3c7]">
      <Navbar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs text-[#fde047] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.back_to_dashboard}</span>
          </Link>
          <h2 className="font-serif text-2xl font-bold text-[#fef3c7]">
            {t.settings}
          </h2>
        </div>

        {statusMsg && (
          <div className="mb-6 rounded-xl bg-green-950/80 border border-green-500/50 p-4 text-xs font-semibold text-green-200 flex items-center gap-2">
            <Check className="h-4 w-4" />
            <span>{statusMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 rounded-xl bg-red-950/80 border border-red-500/50 p-4 text-xs text-red-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6 rounded-3xl bg-[#180306]/90 border border-[#f59e0b]/40 p-6 sm:p-8 backdrop-blur-md">
          {/* Couple Names */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.partner1_name}
              </label>
              <input
                type="text"
                required
                value={partner1Name}
                onChange={(e) => setPartner1Name(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#f59e0b]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.partner2_name}
              </label>
              <input
                type="text"
                required
                value={partner2Name}
                onChange={(e) => setPartner2Name(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#f59e0b]"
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
                  className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 pl-3.5 pr-10 py-2 text-sm text-white focus:outline-none focus:border-[#f59e0b] [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:w-10 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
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
              <div className="flex items-center rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3 py-2 text-sm text-white">
                <span className="text-neutral-500 text-xs mr-1 font-mono">/card/</span>
                <input
                  type="text"
                  required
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
                {t.receiving_upi}
              </label>
              <input
                type="text"
                required
                placeholder="e.g. name@okhdfcbank or 8961065824@ptaxis"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className={`w-full rounded-xl bg-black/40 border px-3.5 py-2 text-sm text-[#fef08a] font-mono focus:outline-none ${
                  upiId.trim().length > 0 && !isValidUpiId(upiId)
                    ? "border-amber-500/70 focus:border-amber-500"
                    : "border-[#f59e0b]/30 focus:border-[#f59e0b]"
                }`}
              />
              {upiId.trim().length > 0 && !isValidUpiId(upiId) && (
                <p className="text-[11px] text-amber-300 mt-1">
                  ⚠️ Enter a full UPI ID containing @ (e.g. name@okhdfcbank or 8961065824@ptaxis). Phone number alone is not allowed.
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                UPI Linked Mobile Number
              </label>
              <input
                type="tel"
                placeholder="e.g. 9876543210"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2 text-sm text-[#fef08a] font-mono focus:outline-none focus:border-[#f59e0b]"
              />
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
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2 text-sm text-[#fef08a] font-mono focus:outline-none focus:border-[#f59e0b]"
                />
              </div>
            )}
          </div>

          {/* Theme Selection */}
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
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.venue}
              </label>
              <input
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g. Udaipur, Rajasthan"
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#f59e0b]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.welcome_message}
              </label>
              <textarea
                rows={3}
                value={story}
                onChange={(e) => setStory(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#f59e0b]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#d97706] to-[#b91c1c] py-3.5 px-6 font-serif font-bold text-sm text-white hover:brightness-110 shadow-lg transition"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? t.loading : t.save_changes}</span>
          </button>
        </form>
      </main>
    </div>
  );
}
