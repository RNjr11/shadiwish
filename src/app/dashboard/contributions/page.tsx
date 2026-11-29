"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Coins,
  ExternalLink,
  Heart,
  MessageCircle,
  Phone,
  Receipt,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { formatINR, formatWhatsAppPhone } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface ApprovedContribution {
  id: string;
  wishTitle: string;
  guestName: string;
  guestPhone?: string | null;
  amount: number;
  blessingMessage?: string | null;
  utrNumber?: string | null;
  screenshotPath?: string | null;
  thankYouNote?: string | null;
  createdAt: string;
}

export default function ApprovedContributionsPage() {
  const { status } = useSession();
  const router = useRouter();
  const { t } = useLanguage();

  const [loading, setLoading] = useState(true);
  const [coupleNames, setCoupleNames] = useState("");
  const [contributions, setContributions] = useState<ApprovedContribution[]>([]);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const data = await res.json();
          const profile = data.profile;
          if (profile) {
            setCoupleNames(`${profile.partner1Name} & ${profile.partner2Name}`);
            const approved: ApprovedContribution[] = [];
            let pending = 0;

            (profile.wishes || []).forEach((w: any) => {
              (w.contributions || []).forEach((c: any) => {
                if (c.status === "APPROVED") {
                  approved.push({
                    id: c.id,
                    wishTitle: w.title,
                    guestName: c.guestName,
                    guestPhone: c.guestPhone,
                    amount: c.amount,
                    blessingMessage: c.blessingMessage,
                    utrNumber: c.utrNumber,
                    screenshotPath: c.screenshotPath,
                    thankYouNote: c.thankYouNote,
                    createdAt: c.createdAt,
                  });
                } else if (c.status === "PENDING") {
                  pending += 1;
                }
              });
            });

            approved.sort(
              (a, b) =>
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
            setContributions(approved);
            setPendingCount(pending);
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }

    if (status === "authenticated") {
      loadData();
    }
  }, [status]);

  const totalAmount = contributions.reduce((sum, c) => sum + c.amount, 0);

  const getWhatsAppThanksUrl = (c: ApprovedContribution) => {
    const note =
      c.thankYouNote ||
      `Dear ${c.guestName}, thank you so much for your generous wedding shagun of ${formatINR(
        c.amount
      )} towards "${c.wishTitle}"! Warm regards, ${coupleNames}`;
    const phone = formatWhatsAppPhone(c.guestPhone);
    const encoded = encodeURIComponent(note);
    return phone
      ? `https://wa.me/${phone}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  };

  if (loading || status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#120205] text-[#fef3c7]">
        <div className="h-8 w-8 border-4 border-[#f59e0b] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#1b0307] via-[#2a040b] to-[#120205] text-[#fef3c7]">
      <Navbar pendingCount={pendingCount} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs text-[#fde047] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.back_to_dashboard}</span>
          </Link>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#fef3c7]">
            Approved Contributions
          </h1>
        </div>

        {/* Summary Banner */}
        <div className="rounded-2xl border border-[#f59e0b]/35 bg-[#180306]/90 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#10b981]/20 text-[#10b981]">
              <Coins className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs text-neutral-400">Total Approved Shagun</p>
              <p className="font-serif text-2xl sm:text-3xl font-black text-[#22c55e]">
                {formatINR(totalAmount)}
              </p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs text-neutral-400">Total Blessings</p>
            <p className="font-serif text-xl font-bold text-[#fef08a]">
              {contributions.length}{" "}
              {contributions.length === 1 ? "Contribution" : "Contributions"}
            </p>
          </div>
        </div>

        {/* Contributions List */}
        {contributions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#f59e0b]/30 bg-black/30 p-12 text-center space-y-3">
            <Heart className="h-10 w-10 text-[#f59e0b]/50 mx-auto" />
            <p className="font-serif text-lg font-semibold text-[#fef3c7]">
              No approved contributions yet
            </p>
            <p className="text-xs text-neutral-400">
              Once you approve guest shagun submissions from your dashboard, they will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {contributions.map((c) => (
              <div
                key={c.id}
                className="rounded-2xl border border-[#f59e0b]/30 bg-[#180306]/90 p-5 space-y-3 shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-serif text-lg font-bold text-[#fef3c7]">
                        {c.guestName}
                      </h3>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                        <CheckCircle2 className="h-3 w-3" />
                        Approved
                      </span>
                    </div>
                    <p className="text-xs text-[#fde047]/80 mt-0.5">
                      For: <span className="font-semibold text-white">{c.wishTitle}</span>
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <span className="font-serif text-2xl font-black text-[#22c55e]">
                      {formatINR(c.amount)}
                    </span>
                    <p className="text-[11px] text-neutral-400">
                      {new Date(c.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                {c.blessingMessage && (
                  <p className="text-xs sm:text-sm italic text-neutral-200 bg-black/35 rounded-xl p-3 border border-white/5">
                    &ldquo;{c.blessingMessage}&rdquo;
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                  <div className="flex flex-wrap items-center gap-3 text-neutral-300">
                    {c.guestPhone && (
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Phone className="h-3.5 w-3.5 text-[#f59e0b]" />
                        {c.guestPhone}
                      </span>
                    )}
                    {c.utrNumber && (
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Receipt className="h-3.5 w-3.5 text-[#f59e0b]" />
                        UTR: {c.utrNumber}
                      </span>
                    )}
                    {c.screenshotPath && (
                      <a
                        href={`/api/files/private?key=${encodeURIComponent(c.screenshotPath)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#fde047] hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>View Screenshot</span>
                      </a>
                    )}
                  </div>

                  <a
                    href={getWhatsAppThanksUrl(c)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16a34a] hover:bg-[#15803d] text-white text-xs font-semibold transition"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Send Thanks on WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
