"use client";

import { useState } from "react";
import {
  Check,
  X,
  Eye,
  MessageCircle,
  Copy,
  ShieldCheck,
} from "lucide-react";
import { formatINR, formatWhatsAppPhone } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface ContributionItem {
  id: string;
  guestName: string;
  guestPhone?: string | null;
  amount: number;
  blessingMessage?: string | null;
  screenshotPath?: string | null;
  utrNumber?: string | null;
  status: string;
  thankYouNote?: string | null;
  createdAt: string | Date;
  wish: {
    id: string;
    title: string;
  };
}

interface ApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  pendingContributions: ContributionItem[];
  coupleNames: string;
  onUpdate: () => void;
}

export function ApprovalModal({
  isOpen,
  onClose,
  pendingContributions,
  coupleNames,
  onUpdate,
}: ApprovalModalProps) {
  const { t } = useLanguage();

  const [viewScreenshotUrl, setViewScreenshotUrl] = useState<string | null>(null);

  // Thank You Flow State
  const [showThankYouPrompt, setShowThankYouPrompt] = useState(false);
  const [justApprovedContrib, setJustApprovedContrib] =
    useState<ContributionItem | null>(null);
  const [customThankYouNote, setCustomThankYouNote] = useState("");
  const [copiedThanks, setCopiedThanks] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  if (!isOpen) return null;

  const handleApprove = async (c: ContributionItem) => {
    setActionLoading(true);
    try {
      const defaultNote = `Dear ${c.guestName}, thank you so much for your generous Shagun of ${formatINR(
        c.amount
      )} and your warm blessing towards our "${
        c.wish.title
      }"! Your love means the world to us. Warm regards, ${coupleNames}`;

      const res = await fetch(`/api/contributions/${c.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "APPROVED",
          thankYouNote: defaultNote,
        }),
      });

      if (!res.ok) throw new Error("Approval failed");

      // Set up prompt for thank-you note
      setJustApprovedContrib(c);
      setCustomThankYouNote(defaultNote);
      setShowThankYouPrompt(true);
      onUpdate();
    } catch (err: any) {
      alert(err.message || "Failed to approve");
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async (c: ContributionItem) => {
    if (!confirm(`Are you sure you want to reject this contribution from ${c.guestName}?`)) {
      return;
    }
    setActionLoading(true);
    try {
      const res = await fetch(`/api/contributions/${c.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "REJECTED" }),
      });
      if (!res.ok) throw new Error("Rejection failed");
      onUpdate();
    } catch (err: any) {
      alert(err.message || "Failed to reject");
    } finally {
      setActionLoading(false);
    }
  };

  const handleSaveCustomNote = async () => {
    if (!justApprovedContrib) return;
    try {
      await fetch(`/api/contributions/${justApprovedContrib.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          thankYouNote: customThankYouNote,
          markThankYouSent: true,
        }),
      });
      setShowThankYouPrompt(false);
      setJustApprovedContrib(null);
      onUpdate();
    } catch (e) {
      console.error(e);
    }
  };

  const handleCopyThanks = async () => {
    try {
      await navigator.clipboard.writeText(customThankYouNote);
      setCopiedThanks(true);
      setTimeout(() => setCopiedThanks(false), 2500);
    } catch (e) {
      console.error(e);
    }
  };

  const getWhatsAppThankUrl = () => {
    if (!justApprovedContrib) return "#";
    const encoded = encodeURIComponent(customThankYouNote);
    const phone = formatWhatsAppPhone(justApprovedContrib.guestPhone);
    return phone ? `https://wa.me/${phone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#1a0408] border border-[#f59e0b]/40 p-6 shadow-[0_15px_50px_rgba(245,158,11,0.25)] text-white max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Thank You Note Drawer / Modal (Shown right after approval) */}
        {showThankYouPrompt && justApprovedContrib ? (
          <div className="space-y-4 animate-fadeIn">
            <div className="text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/40">
                <Check className="h-6 w-6 stroke-[3]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#fef08a]">
                {t.approval_success_title}
              </h3>
              <p className="text-xs text-[#fde047]/80 mt-1">
                {t.say_thanks_to} {justApprovedContrib.guestName} ({formatINR(justApprovedContrib.amount)})
              </p>
            </div>

            <div className="rounded-xl bg-black/40 border border-[#f59e0b]/30 p-4">
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1.5">
                {t.personalized_thanks}
              </label>
              <textarea
                rows={4}
                value={customThankYouNote}
                onChange={(e) => setCustomThankYouNote(e.target.value)}
                className="w-full rounded-lg bg-black/60 border border-neutral-700 p-3 text-xs sm:text-sm text-neutral-200 focus:outline-none focus:border-[#f59e0b]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={getWhatsAppThankUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSaveCustomNote}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white py-3 px-4 font-bold text-sm transition shadow-md"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.send_thanks_whatsapp}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyThanks}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#d97706] hover:bg-[#b45309] text-white py-3 px-4 font-bold text-sm transition shadow-md"
              >
                {copiedThanks ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{t.copied_thanks}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{t.copy_thanks}</span>
                  </>
                )}
              </button>
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowThankYouPrompt(false);
                  setJustApprovedContrib(null);
                }}
                className="text-xs text-neutral-400 hover:text-white underline"
              >
                {t.skip_now}
              </button>
            </div>
          </div>
        ) : (
          /* Normal Pending List */
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f59e0b]/20 text-[#f59e0b]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#fef3c7]">
                  {t.pending_approvals_title} ({pendingContributions.length})
                </h3>
                <p className="text-xs text-[#fde047]/80">
                  {t.click_to_approve}
                </p>
              </div>
            </div>

            {pendingContributions.length === 0 ? (
              <div className="py-12 text-center text-neutral-400">
                <Check className="h-10 w-10 mx-auto text-[#10b981] mb-2" />
                <p className="text-sm font-semibold text-white">{t.all_caught_up}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingContributions.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-xl border border-[#f59e0b]/30 bg-black/40 p-4 transition hover:border-[#f59e0b]/60"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-base text-[#fef08a]">
                            {c.guestName}
                          </h4>
                          {c.guestPhone && (
                            <span className="text-[11px] text-neutral-400">
                              ({c.guestPhone})
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-neutral-300 mt-0.5">
                          Gifted for:{" "}
                          <strong className="text-white">{c.wish.title}</strong>
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <span className="font-serif text-xl font-extrabold text-[#22c55e]">
                          {formatINR(c.amount)}
                        </span>
                        {c.utrNumber && (
                          <div className="text-[10px] text-neutral-400 font-mono">
                            Ref: {c.utrNumber}
                          </div>
                        )}
                      </div>
                    </div>

                    {c.blessingMessage && (
                      <p className="text-xs text-neutral-200 italic my-3 pl-2 border-l-2 border-[#f59e0b]/40">
                        &ldquo;{c.blessingMessage}&rdquo;
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div>
                        {c.screenshotPath ? (
                          <button
                            type="button"
                            onClick={() =>
                              setViewScreenshotUrl(
                                `/api/files/private?key=${encodeURIComponent(
                                  c.screenshotPath!
                                )}`
                              )
                            }
                            className="inline-flex items-center gap-1.5 text-xs text-[#fde047] hover:underline"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>{t.view_screenshot}</span>
                          </button>
                        ) : (
                          <span className="text-[11px] text-neutral-500">
                            No screenshot attached
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={actionLoading}
                          onClick={() => handleReject(c)}
                          className="px-3 py-1.5 rounded-lg border border-red-500/40 text-red-400 hover:bg-red-500/10 text-xs font-semibold transition"
                        >
                          {t.reject}
                        </button>
                        <button
                          type="button"
                          disabled={actionLoading}
                          onClick={() => handleApprove(c)}
                          className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#059669] to-[#10b981] hover:brightness-110 text-white text-xs font-bold shadow-md transition"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                          <span>{t.approve_thank}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Payment Screenshot Lightbox */}
        {viewScreenshotUrl && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90">
            <div className="relative max-w-xl max-h-[85vh] bg-[#1a0408] rounded-xl p-4 border border-[#f59e0b]/40 text-center">
              <button
                type="button"
                onClick={() => setViewScreenshotUrl(null)}
                className="absolute right-3 top-3 p-1 rounded-full bg-black/60 text-white hover:bg-black"
              >
                <X className="h-5 w-5" />
              </button>
              <h4 className="text-xs font-semibold text-[#fef08a] mb-2">
                {t.view_screenshot}
              </h4>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={viewScreenshotUrl}
                alt="Payment proof"
                className="max-h-[70vh] rounded-lg mx-auto object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
