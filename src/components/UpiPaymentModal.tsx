"use client";

import { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import {
  X,
  Heart,
  Copy,
  Check,
  Upload,
  ShieldCheck,
  Sparkles,
  Smartphone,
  QrCode,
  CheckCircle2,
  Phone,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  MessageCircle,
} from "lucide-react";
import {
  buildUpiQrString,
  FINANCE_APPS,
  FinanceAppOption,
  formatINR,
  formatWhatsAppPhone,
} from "@/lib/utils";
import { fireFestiveConfetti } from "./FestiveConfetti";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface UpiPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  wish: {
    id: string;
    title: string;
    targetAmount: number;
    currentAmount: number;
  };
  couple: {
    partner1Name: string;
    partner2Name: string;
    upiId: string;
    mobileNumber?: string | null;
    whatsappNumber?: string | null;
  };
  onSuccessContribution?: () => void;
}

export function UpiPaymentModal({
  isOpen,
  onClose,
  wish,
  couple,
  onSuccessContribution,
}: UpiPaymentModalProps) {
  const { t } = useLanguage();

  // Step 0: Instruction Modal -> Step 1: 2-Grid Payment Screen -> Step 2: "I Have Paid" Form -> Step 3: Done
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  // Guest details (collected in Step 2 after paying)
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [amount, setAmount] = useState<number | string>("");
  const [blessingMessage, setBlessingMessage] = useState("");
  const [utrNumber, setUtrNumber] = useState("");
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);

  // WhatsApp confirmation state (Step 2)
  const coupleWhatsappRaw = couple.whatsappNumber || couple.mobileNumber || "";
  const coupleWhatsappFormatted = formatWhatsAppPhone(coupleWhatsappRaw);
  const hasCoupleWhatsapp = coupleWhatsappFormatted.length >= 11;

  const [sendWhatsapp, setSendWhatsapp] = useState(hasCoupleWhatsapp);
  const [whatsappEdited, setWhatsappEdited] = useState(false);
  const [whatsappMessage, setWhatsappMessage] = useState("");

  // UI State
  const [isAndroid, setIsAndroid] = useState(false);
  const [showOtherApps, setShowOtherApps] = useState(false);
  const [copiedField, setCopiedField] = useState<"upi" | "mobile" | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      setIsAndroid(/android/i.test(navigator.userAgent));
    }
  }, []);

  const parsedAmount = Math.max(
    1,
    typeof amount === "number" ? amount : parseInt(amount, 10) || 0
  );
  const coupleFullName = `${couple.partner1Name} & ${couple.partner2Name}`;

  // Keep default WhatsApp message synced with amount/name unless the guest manually edited it
  useEffect(() => {
    if (!whatsappEdited) {
      const senderPart = guestName.trim() ? ` from ${guestName.trim()}` : "";
      const blessingPart = blessingMessage.trim() ? ` "${blessingMessage.trim()}"` : "";
      setWhatsappMessage(
        `Hi ${coupleFullName}! I have paid ₹${parsedAmount.toLocaleString("en-IN")} as wedding shagun${senderPart} for "${wish.title}".${blessingPart}`
      );
    }
  }, [parsedAmount, guestName, blessingMessage, coupleFullName, wish.title, whatsappEdited]);

  if (!isOpen) return null;

  const primaryApps = FINANCE_APPS.slice(0, 3); // Google Pay, PhonePe, Paytm
  const otherFinanceApps = FINANCE_APPS.slice(3); // BHIM, CRED, Amazon Pay, WhatsApp Pay, Navi, Super.money

  // Pure P2P QR without fixed amount so guest can scan from another phone and enter any amount
  const upiQrString = buildUpiQrString({
    upiId: couple.upiId,
    name: coupleFullName,
  });

  const handleCopy = async (value: string, field: "upi" | "mobile", label: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedField(field);
      setToastMsg(`${label} copied: ${value}`);
      setTimeout(() => {
        setCopiedField(null);
        setToastMsg("");
      }, 3000);
    } catch (e) {
      console.error(e);
    }
  };

  // Opens finance/UPI app cleanly (Android intent:// with package name, or iOS root scheme)
  const handleOpenApp = (app: FinanceAppOption) => {
    const target = isAndroid ? app.androidIntent : app.iosScheme;
    window.location.href = target;
  };

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setScreenshotFile(file);
      setScreenshotPreview(URL.createObjectURL(file));
    }
  };

  const getWhatsappUrl = () => {
    return `https://wa.me/${coupleWhatsappFormatted}?text=${encodeURIComponent(
      whatsappMessage.trim()
    )}`;
  };

  const handleSubmitContribution = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || parsedAmount <= 0) return;

    setSubmitting(true);
    setErrorMsg("");

    try {
      let uploadedScreenshotPath = "";

      if (screenshotFile) {
        const formData = new FormData();
        formData.append("file", screenshotFile);
        formData.append("folder", "screenshots");
        formData.append("isPrivate", "true");

        const uploadRes = await fetch("/api/files/upload", {
          method: "POST",
          body: formData,
        });

        if (!uploadRes.ok) {
          const upErr = await uploadRes.json();
          throw new Error(upErr.error || "Failed to upload payment screenshot");
        }

        const upData = await uploadRes.json();
        uploadedScreenshotPath = upData.key;
      }

      const contribRes = await fetch("/api/contributions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wishId: wish.id,
          guestName: guestName.trim(),
          guestPhone: guestPhone.trim() || null,
          amount: parsedAmount,
          blessingMessage: blessingMessage.trim() || null,
          screenshotPath: uploadedScreenshotPath || null,
          utrNumber: utrNumber.trim() || null,
        }),
      });

      if (!contribRes.ok) {
        const cErr = await contribRes.json();
        throw new Error(cErr.error || "Failed to record blessing");
      }

      fireFestiveConfetti();
      setStep(3);
      if (onSuccessContribution) {
        onSuccessContribution();
      }

      if (sendWhatsapp && hasCoupleWhatsapp) {
        window.open(getWhatsappUrl(), "_blank", "noopener,noreferrer");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred while submitting.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className={`relative w-full rounded-2xl bg-[#1b0307] border border-[#f59e0b]/40 p-5 sm:p-6 shadow-[0_15px_50px_rgba(245,158,11,0.25)] text-white overflow-hidden max-h-[92vh] overflow-y-auto transition-all duration-300 ${
          step === 1 ? "max-w-2xl" : "max-w-lg"
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#881337] text-[#fef08a] border border-[#f59e0b]/30 mb-2">
            <Sparkles className="h-3 w-3 text-[#f59e0b]" />
            <span>{t.blessing_shagun_gift}</span>
          </span>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#fef3c7]">
            {wish.title}
          </h3>
          <p className="text-xs text-[#fde047]/80 mt-0.5">
            For {coupleFullName}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-lg bg-red-950/80 border border-red-500/50 p-3 text-xs text-red-200">
            {errorMsg}
          </div>
        )}

        {toastMsg && (
          <div className="mb-4 rounded-xl bg-emerald-950/90 border border-emerald-500/60 p-2.5 text-xs text-emerald-200 flex items-center justify-center gap-2 shadow-md">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
            <span className="font-semibold">{toastMsg}</span>
          </div>
        )}

        {/* STEP 0: Simple 2-Option Instruction Modal */}
        {step === 0 && (
          <div className="space-y-4">
            <div className="text-center">
              <h4 className="font-serif text-lg font-bold text-[#fef3c7]">
                How to Send Shagun
              </h4>
              <p className="text-xs text-neutral-400 mt-0.5">
                Choose either way on the next screen
              </p>
            </div>

            <div className="space-y-3">
              {/* Option 1: UPI Pay */}
              <div className="rounded-xl bg-black/45 border border-[#f59e0b]/30 p-4 flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-[#781d1d] border border-[#f59e0b]/40 flex items-center justify-center font-bold text-sm text-[#fef08a] flex-shrink-0">
                  1
                </div>
                <div>
                  <h5 className="text-sm font-bold text-[#fef08a] flex items-center gap-1.5">
                    <Smartphone className="h-4 w-4 text-[#f59e0b]" />
                    <span>UPI Pay (Mobile No. or UPI ID)</span>
                  </h5>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    Copy the couple&apos;s Mobile Number or UPI ID, open your UPI/finance app to pay, then <strong className="text-white">come back to this page</strong> and tap <strong className="text-[#fef08a]">I Have Paid</strong>.
                  </p>
                </div>
              </div>

              {/* Option 2: QR Pay */}
              <div className="rounded-xl bg-black/45 border border-[#f59e0b]/30 p-4 flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-[#781d1d] border border-[#f59e0b]/40 flex items-center justify-center font-bold text-sm text-[#fef08a] flex-shrink-0">
                  2
                </div>
                <div>
                  <h5 className="text-sm font-bold text-[#fef08a] flex items-center gap-1.5">
                    <QrCode className="h-4 w-4 text-[#f59e0b]" />
                    <span>QR Pay (Scan from Another Mobile)</span>
                  </h5>
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    Scan the QR code from another phone&apos;s camera to pay any amount, then tap <strong className="text-[#fef08a]">I Have Paid</strong> to record your blessing.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b91c1c] via-[#d97706] to-[#b91c1c] py-3.5 px-4 font-bold text-base text-white hover:brightness-110 transition shadow-lg active:scale-[0.99]"
            >
              <span>Proceed</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* STEP 1: Clean 2-Grid Payment Screen */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {/* GRID 1: Pay via Mobile Number or UPI ID */}
              <div className="rounded-2xl bg-black/50 border border-[#f59e0b]/35 p-4 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#fde047]">
                    <Smartphone className="h-4 w-4 text-[#f59e0b]" />
                    <span>Pay via Mobile or UPI ID</span>
                  </div>

                  {/* Clear Instructions with explicit Come Back step */}
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    <strong className="text-white">1.</strong> Copy number or UPI ID &rarr;{" "}
                    <strong className="text-white">2.</strong> Open app &amp; pay &rarr;{" "}
                    <strong className="text-white">3.</strong>{" "}
                    <span className="text-[#fef08a] font-semibold">
                      Come back to this page
                    </span>{" "}
                    &amp; tap <strong className="text-[#fef08a]">I Have Paid</strong>
                  </p>

                  {/* Mobile Number (Bold & Big Font) */}
                  {couple.mobileNumber && (
                    <div className="rounded-xl bg-[#2a050d] border border-[#f59e0b]/30 p-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase tracking-wider text-neutral-400 flex items-center gap-1">
                          <Phone className="h-3 w-3 text-[#f59e0b]" />
                          Mobile Number
                        </span>
                        <span className="block text-lg sm:text-xl font-mono font-extrabold text-white tracking-wide truncate mt-0.5">
                          {couple.mobileNumber}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(couple.mobileNumber!, "mobile", "Mobile Number")}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#781d1d] hover:bg-[#991b1b] text-white text-xs font-bold transition active:scale-95 flex-shrink-0"
                      >
                        {copiedField === "mobile" ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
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
                  )}

                  {/* UPI ID (Bold & Big Font) */}
                  <div className="rounded-xl bg-[#2a050d] border border-[#f59e0b]/30 p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-wider text-neutral-400 block">
                        UPI ID
                      </span>
                      <span className="block text-base sm:text-lg font-mono font-extrabold text-[#fef08a] break-all mt-0.5">
                        {couple.upiId}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(couple.upiId, "upi", "UPI ID")}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#781d1d] hover:bg-[#991b1b] text-white text-xs font-bold transition active:scale-95 flex-shrink-0"
                    >
                      {copiedField === "upi" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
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
                </div>

                {/* Open UPI / Finance App Buttons */}
                <div className="pt-1 space-y-2">
                  <span className="block text-[11px] font-semibold text-neutral-400">
                    Open UPI / Finance App:
                  </span>

                  <div className="grid grid-cols-3 gap-2">
                    {primaryApps.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => handleOpenApp(app)}
                        className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition active:scale-95 ${app.badgeColor}`}
                      >
                        {app.name}
                      </button>
                    ))}
                  </div>

                  {/* 4th Button: Other Finance Apps List */}
                  <button
                    type="button"
                    onClick={() => setShowOtherApps((prev) => !prev)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-black/50 hover:bg-black/70 border border-[#f59e0b]/30 text-xs font-semibold text-[#fde047] transition"
                  >
                    <span>Other Finance Apps (BHIM, CRED, Amazon...)</span>
                    {showOtherApps ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>

                  {showOtherApps && (
                    <div className="rounded-xl bg-[#120205] border border-[#f59e0b]/25 p-2.5 space-y-2 animate-fadeIn">
                      <div className="grid grid-cols-2 gap-1.5">
                        {otherFinanceApps.map((app) => (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => handleOpenApp(app)}
                            className={`py-2 px-2.5 rounded-lg border text-xs font-bold transition active:scale-95 text-center ${app.badgeColor}`}
                          >
                            {app.name}
                          </button>
                        ))}
                      </div>
                      <div className="rounded-xl bg-[#2a050d] border border-[#f59e0b]/50 p-2.5 text-center space-y-1 shadow-inner">
                        <p className="text-[11px] font-bold text-[#fef08a]">
                          Using any other bank or finance app (SBI YONO, HDFC, iMobile)?
                        </p>
                        <p className="text-xs font-extrabold text-white">
                          Copy the UPI ID or Mobile Number above &amp; pay in your app.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* GRID 2: QR Code (Scan from another mobile) */}
              <div className="rounded-2xl bg-black/50 border border-[#f59e0b]/35 p-4 flex flex-col items-center justify-center text-center space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#fde047]">
                  <QrCode className="h-4 w-4 text-[#f59e0b]" />
                  <span>Scan &amp; Pay</span>
                </div>

                <div className="p-3.5 bg-white rounded-2xl shadow-lg">
                  <QRCodeCanvas
                    id="shagun-qr-canvas"
                    value={upiQrString}
                    size={176}
                    level="M"
                    includeMargin={true}
                  />
                </div>

                <p className="text-xs font-semibold text-[#fef3c7] max-w-[220px]">
                  Scan this code from another mobile
                </p>
              </div>
            </div>

            {/* Primary "I Have Paid" CTA */}
            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d97706] via-[#b91c1c] to-[#d97706] py-3.5 px-4 font-bold text-base text-white hover:brightness-110 shadow-lg transition active:scale-[0.99]"
            >
              <ShieldCheck className="h-5 w-5" />
              <span>{t.i_have_paid}</span>
            </button>
          </div>
        )}

        {/* STEP 2: Post-Payment Guest Details Form + WhatsApp Confirmation */}
        {step === 2 && (
          <form onSubmit={handleSubmitContribution} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1">
                {t.guest_name_label}
              </label>
              <input
                type="text"
                required
                placeholder={t.guest_name_placeholder}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f59e0b]"
              />
            </div>

            {/* Amount Paid (Generic Input with examples) */}
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                Amount Paid (₹) *
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-neutral-400 font-bold text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  min="1"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-xl bg-black/50 border border-[#f59e0b]/40 pl-8 pr-3.5 py-2.5 text-base font-extrabold text-[#fef08a] focus:outline-none focus:border-[#f59e0b]"
                  placeholder="e.g. 501, 1101, 2500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1">
                {t.whatsapp_phone_label}
              </label>
              <input
                type="tel"
                placeholder="e.g. +91 9876543210"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f59e0b]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1">
                {t.your_blessing_label}
              </label>
              <textarea
                rows={2}
                placeholder={t.your_blessing_placeholder}
                value={blessingMessage}
                onChange={(e) => setBlessingMessage(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f59e0b]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#fef3c7] mb-1">
                  {t.utr_label}
                </label>
                <input
                  type="text"
                  placeholder="Optional UTR / Ref no."
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#f59e0b]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#fef3c7] mb-1">
                  {t.payment_screenshot_label}
                </label>
                <label className="flex items-center justify-center gap-2 border border-dashed border-[#f59e0b]/40 rounded-xl px-3 py-2 bg-black/20 hover:bg-black/40 cursor-pointer transition text-xs text-[#fde047] truncate">
                  <Upload className="h-3.5 w-3.5 flex-shrink-0" />
                  <span className="truncate">
                    {screenshotFile ? screenshotFile.name : "Upload Screenshot"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleScreenshotChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {screenshotPreview && (
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={screenshotPreview}
                  alt="Preview"
                  className="max-h-24 rounded-lg border border-[#f59e0b]/30 object-contain"
                />
              </div>
            )}

            {/* WhatsApp Confirmation Checkbox + Editable Message */}
            {hasCoupleWhatsapp && (
              <div className="rounded-xl bg-emerald-950/30 border border-emerald-500/35 p-3 space-y-2.5">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={sendWhatsapp}
                    onChange={(e) => setSendWhatsapp(e.target.checked)}
                    className="h-4 w-4 rounded border-emerald-500/60 bg-black/60 text-emerald-500 focus:ring-emerald-500"
                  />
                  <span className="text-xs font-semibold text-emerald-200 flex items-center gap-1.5">
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Send confirmation on WhatsApp to {coupleFullName}</span>
                  </span>
                </label>

                {sendWhatsapp && (
                  <div>
                    <label className="block text-[10px] text-emerald-300/80 mb-1">
                      Message (you can edit before sending):
                    </label>
                    <textarea
                      rows={2}
                      value={whatsappMessage}
                      onChange={(e) => {
                        setWhatsappEdited(true);
                        setWhatsappMessage(e.target.value);
                      }}
                      className="w-full rounded-lg bg-black/50 border border-emerald-500/30 px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-3 rounded-xl border border-neutral-700 text-xs font-semibold text-neutral-300 hover:bg-white/5 transition"
              >
                {t.back}
              </button>
              <button
                type="submit"
                disabled={submitting || !guestName.trim() || parsedAmount <= 0}
                className="w-2/3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#059669] via-[#10b981] to-[#047857] py-3 px-4 font-bold text-sm text-white hover:brightness-110 shadow-lg transition disabled:opacity-50"
              >
                {submitting ? (
                  <span>{t.submitting_blessing}</span>
                ) : (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{t.submit_blessing}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Success & Celebration */}
        {step === 3 && (
          <div className="text-center py-6 space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#f59e0b] to-[#b91c1c] text-white shadow-[0_0_25px_rgba(245,158,11,0.5)]">
              <Heart className="h-8 w-8 fill-white animate-bounce" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-[#fef08a]">
              {t.thank_you_title}
            </h3>

            <p className="text-sm text-[#fef3c7] max-w-sm mx-auto leading-relaxed">
              {t.thank_you_recorded} ({formatINR(parsedAmount)})
            </p>

            <div className="rounded-xl bg-black/40 border border-[#f59e0b]/30 p-4 text-xs text-neutral-300 max-w-sm mx-auto">
              {t.thank_you_hint}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              {sendWhatsapp && hasCoupleWhatsapp && (
                <a
                  href={getWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16a34a] hover:bg-[#15803d] py-3 px-6 font-bold text-sm text-white transition shadow-md"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send WhatsApp Message</span>
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#b91c1c] to-[#d97706] py-3 px-8 font-bold text-sm text-white hover:brightness-110 transition shadow-md"
              >
                {t.back_to_card}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
