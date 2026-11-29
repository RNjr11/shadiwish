"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Sparkles,
  Gift,
  Share2,
  Plus,
  ShieldCheck,
  Lock,
  Edit2,
  Trash2,
  Settings,
  ExternalLink,
  Coins,
  Heart,
  ArrowRight,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ShareModal } from "@/components/ShareModal";
import { WishFormModal } from "@/components/WishFormModal";
import { ApprovalModal } from "@/components/ApprovalModal";
import { formatINR } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface WishItem {
  id: string;
  title: string;
  description?: string | null;
  category: string;
  targetAmount: number;
  photoUrl?: string | null;
  isLocked: boolean;
  displayOrder: number;
  contributions: {
    id: string;
    amount: number;
    status: string;
  }[];
}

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
  createdAt: string;
  wish: {
    id: string;
    title: string;
  };
}

export default function DashboardPage() {
  const { status } = useSession();
  const router = useRouter();
  const { t } = useLanguage();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [allContributions, setAllContributions] = useState<ContributionItem[]>([]);

  // Modals
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isWishModalOpen, setIsWishModalOpen] = useState(false);
  const [editingWish, setEditingWish] = useState<any | null>(null);
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState(false);

  const fetchDashboardData = useCallback(async () => {
    try {
      const res = await fetch("/api/profile");
      if (!res.ok) {
        if (res.status === 401) {
          router.push("/login");
          return;
        }
      }
      const data = await res.json();
      if (!data.profile) {
        // User logged in but hasn't created card yet
        setProfile(null);
        setWishes([]);
        setAllContributions([]);
        setLoading(false);
        return;
      }

      setProfile(data.profile);
      setWishes(data.profile.wishes || []);

      const contribs: ContributionItem[] = [];
      data.profile.wishes?.forEach((w: any) => {
        w.contributions?.forEach((c: any) => {
          contribs.push({
            ...c,
            wish: { id: w.id, title: w.title },
          });
        });
      });
      setAllContributions(contribs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchDashboardData();
    }
  }, [status, fetchDashboardData, router]);

  const pendingContribs = allContributions.filter((c) => c.status === "PENDING");
  const approvedContribs = allContributions.filter((c) => c.status === "APPROVED");
  const totalApprovedShagun = approvedContribs.reduce((acc, c) => acc + c.amount, 0);

  const coupleFullName = profile
    ? `${profile.partner1Name} & ${profile.partner2Name}`
    : "Couple";

  const handleDeleteWish = async (wish: WishItem) => {
    if (wish.isLocked) {
      alert("This wish is locked because guests have already contributed. It cannot be deleted.");
      return;
    }

    if (!confirm(`Are you sure you want to delete "${wish.title}"?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/wishes/${wish.id}`, { method: "DELETE" });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to delete wish");
      }
      fetchDashboardData();
    } catch (err: any) {
      alert(err.message || "Failed to delete wish");
    }
  };

  if (loading || status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#120205] text-[#fef3c7]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 border-4 border-[#f59e0b] border-t-transparent rounded-full animate-spin" />
          <span className="font-serif text-sm tracking-wider text-[#fde047]">
            {t.loading}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#1b0307] via-[#2a040b] to-[#120205] text-[#fef3c7]">
      <Navbar pendingCount={pendingContribs.length} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 sm:px-6">
        {/* CASE A: USER LOGGED IN BUT HAS NOT CREATED A CARD YET */}
        {!profile ? (
          <div className="max-w-2xl mx-auto my-12 rounded-3xl bg-[#180306]/90 border border-[#f59e0b]/40 p-8 sm:p-12 text-center shadow-2xl backdrop-blur-md">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#f59e0b] to-[#b91c1c] text-white shadow-[0_0_25px_rgba(245,158,11,0.4)]">
              <Heart className="h-8 w-8 fill-white" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#fef3c7]">
              {t.no_card_title}
            </h2>
            <p className="text-xs sm:text-sm text-[#fde047]/80 mt-2 max-w-md mx-auto leading-relaxed">
              {t.no_card_subtitle}
            </p>

            <div className="mt-8">
              <Link
                href="/onboarding"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#d97706] px-8 py-4 font-bold text-base text-[#3a060d] shadow-[0_4px_25px_rgba(245,158,11,0.35)] hover:scale-105 active:scale-95 transition"
              >
                <Sparkles className="h-5 w-5 text-[#3a060d]" />
                <span>{t.create_card_now}</span>
                <ArrowRight className="h-5 w-5 text-[#3a060d]" />
              </Link>
            </div>
          </div>
        ) : (
          /* CASE B: PROFILE EXISTS - FULL DASHBOARD */
          <>
            {/* Top Header & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#f59e0b]/20">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-serif text-2xl sm:text-3xl font-extrabold text-[#fef3c7]">
                    {coupleFullName}
                  </span>
                </div>
                <p className="text-xs text-[#fde047]/80 mt-1">
                  Public link:{" "}
                  <Link
                    href={`/card/${profile?.slug}`}
                    target="_blank"
                    className="underline hover:text-white font-mono"
                  >
                    /card/{profile?.slug}
                  </Link>
                </p>
              </div>

              {/* Action buttons: Single View Public Card button + Share Card + Settings */}
              <div className="flex items-center gap-2.5">
                <Link
                  href={`/card/${profile?.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-[#f59e0b]/40 bg-black/40 hover:bg-black/60 text-[#fef08a] transition shadow-sm"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{t.view_public_card}</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setIsShareOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-[#d97706] to-[#b91c1c] text-white hover:brightness-110 transition shadow-md"
                >
                  <Share2 className="h-4 w-4" />
                  <span>{t.share_card}</span>
                </button>

                <Link
                  href="/dashboard/settings"
                  className="p-2 rounded-xl border border-neutral-700 bg-black/30 hover:bg-black/50 text-neutral-300 hover:text-white transition"
                  title={t.settings}
                >
                  <Settings className="h-5 w-5" />
                </Link>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
              {/* Total Shagun Received (Links to Approved Contributions page) */}
              <Link
                href="/dashboard/contributions"
                className="rounded-2xl border border-[#f59e0b]/30 bg-[#1e0307]/80 p-5 backdrop-blur-md hover:border-[#f59e0b] hover:scale-[1.01] transition block"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#fde047]/80">
                    {t.approved_shagun_received}
                  </span>
                  <div className="p-2 rounded-lg bg-[#10b981]/20 text-[#10b981]">
                    <Coins className="h-5 w-5" />
                  </div>
                </div>
                <p className="font-serif text-3xl font-black text-[#22c55e]">
                  {formatINR(totalApprovedShagun)}
                </p>
                <p className="text-[11px] text-[#fde047]/80 mt-1 flex items-center justify-between gap-2">
                  <span className="truncate">
                    {t.direct_to_upi} <span className="font-mono text-white">{profile?.upiId}</span>
                  </span>
                  <span className="font-semibold text-[#fef08a] whitespace-nowrap">
                    View All &rarr;
                  </span>
                </p>
              </Link>

              {/* Pending Approvals */}
              <div
                onClick={() => setIsApprovalModalOpen(true)}
                className={`rounded-2xl border p-5 backdrop-blur-md cursor-pointer transition hover:scale-[1.01] ${
                  pendingContribs.length > 0
                    ? "border-[#f59e0b] bg-[#35050c]/90 shadow-[0_0_20px_rgba(245,158,11,0.25)]"
                    : "border-[#f59e0b]/30 bg-[#1e0307]/80"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#fde047]">
                    {t.pending_shagun_approvals}
                  </span>
                  <div className="relative p-2 rounded-lg bg-[#f59e0b]/20 text-[#f59e0b]">
                    <ShieldCheck className="h-5 w-5" />
                    {pendingContribs.length > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#f59e0b] text-[#3a060d] text-[10px] font-black animate-pulse">
                        !
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <p className="font-serif text-3xl font-black text-[#fef08a]">
                    {pendingContribs.length}
                  </p>
                  <span className="text-xs text-neutral-300">{t.awaiting_review}</span>
                </div>
                <p className="text-[11px] text-[#fde047]/80 mt-1 flex items-center gap-1 font-medium">
                  <span>{t.click_to_approve}</span>
                </p>
              </div>

              {/* Wishes Count */}
              <div className="rounded-2xl border border-[#f59e0b]/30 bg-[#1e0307]/80 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#fde047]/80">
                    {t.milestones_wishes}
                  </span>
                  <div className="p-2 rounded-lg bg-[#f43f5e]/20 text-[#f43f5e]">
                    <Gift className="h-5 w-5" />
                  </div>
                </div>
                <p className="font-serif text-3xl font-black text-[#fef3c7]">
                  {wishes.length}
                </p>
                <p className="text-[11px] text-neutral-400 mt-1">
                  {wishes.filter((w) => w.isLocked).length} {t.locked_with_active}
                </p>
              </div>
            </div>

            {/* Pending Approvals Alert Banner */}
            {pendingContribs.length > 0 && (
              <div className="mb-8 rounded-2xl bg-gradient-to-r from-[#4d0711] via-[#781d1d] to-[#4d0711] border border-[#f59e0b]/50 p-4 sm:p-5 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-full bg-[#f59e0b] text-[#3b0207] shrink-0 mt-0.5">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#fef08a]">
                      {pendingContribs.length} {t.new_gifts_banner}
                    </h4>
                    <p className="text-xs text-[#fde047]/80 mt-0.5">
                      {pendingContribs[0].guestName} ({formatINR(pendingContribs[0].amount)})
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsApprovalModalOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#f59e0b] to-[#d97706] text-[#3b0207] font-bold text-xs sm:text-sm hover:brightness-110 shadow-md transition shrink-0"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{t.review_approve_now}</span>
                </button>
              </div>
            )}

            {/* Wishes Management Section */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#fef3c7]">
                    {t.your_wedding_milestones}
                  </h3>
                  <p className="text-xs text-[#fde047]/80 mt-0.5">
                    {t.milestones_subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setEditingWish(null);
                    setIsWishModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#b91c1c] via-[#d97706] to-[#b91c1c] hover:brightness-110 text-white font-bold text-xs sm:text-sm shadow-md transition"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                  <span>{t.add_milestone}</span>
                </button>
              </div>

              {wishes.length === 0 ? (
                <div className="rounded-2xl border border-[#f59e0b]/30 bg-black/40 p-10 text-center">
                  <Gift className="h-10 w-10 text-[#f59e0b] mx-auto mb-2 opacity-60" />
                  <p className="text-sm font-semibold text-[#fef3c7]">{t.no_milestones}</p>
                  <p className="text-xs text-neutral-400 mt-1">
                    {t.no_milestones_hint}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {wishes.map((w) => {
                    const approvedAmt = w.contributions
                      .filter((c) => c.status === "APPROVED")
                      .reduce((sum, c) => sum + c.amount, 0);
                    const pct = Math.min(100, Math.round((approvedAmt / w.targetAmount) * 100));

                    return (
                      <div
                        key={w.id}
                        className="rounded-2xl border border-[#f59e0b]/30 bg-[#180306]/80 p-5 backdrop-blur-md flex flex-col justify-between transition hover:border-[#f59e0b]/60"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-serif font-bold text-base sm:text-lg text-[#fef08a]">
                                  {w.title}
                                </h4>
                                {w.isLocked && (
                                  <span
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-950 text-amber-300 border border-amber-500/40"
                                    title={t.locked_tooltip}
                                  >
                                    <Lock className="h-3 w-3" /> {t.locked}
                                  </span>
                                )}
                              </div>
                              <span className="text-[11px] text-neutral-400">
                                {t.category}: {w.category}
                              </span>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingWish(w);
                                  setIsWishModalOpen(true);
                                }}
                                className="p-1.5 rounded-lg border border-neutral-700 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white transition"
                                title={w.isLocked ? "Edit locked wish" : "Edit wish"}
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteWish(w)}
                                disabled={w.isLocked}
                                className={`p-1.5 rounded-lg border text-neutral-300 transition ${
                                  w.isLocked
                                    ? "border-neutral-800 opacity-30 cursor-not-allowed"
                                    : "border-red-500/30 hover:bg-red-500/10 hover:text-red-300"
                                }`}
                                title={w.isLocked ? "Cannot delete locked wish" : "Delete wish"}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          {w.description && (
                            <p className="text-xs text-neutral-300 line-clamp-2 mt-1">
                              {w.description}
                            </p>
                          )}
                        </div>

                        {/* Progress Details */}
                        <div className="mt-4 pt-3 border-t border-white/10">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-[#22c55e] font-bold">
                              {formatINR(approvedAmt)}{" "}
                              <span className="text-neutral-400 font-normal">{t.approved}</span>
                            </span>
                            <span className="text-[#fef08a] font-bold">
                              {formatINR(w.targetAmount)} ({pct}%)
                            </span>
                          </div>

                          <div className="w-full h-2 rounded-full bg-black/60 overflow-hidden border border-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#d97706] to-[#22c55e]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-2">
                            <span>
                              {w.contributions.filter((c) => c.status === "APPROVED").length}{" "}
                              {t.approved}
                            </span>
                            {w.contributions.filter((c) => c.status === "PENDING").length > 0 && (
                              <span className="text-[#f59e0b] font-medium">
                                {w.contributions.filter((c) => c.status === "PENDING").length} {t.pending}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* Share Modal */}
      {profile && (
        <ShareModal
          isOpen={isShareOpen}
          onClose={() => setIsShareOpen(false)}
          slug={profile.slug}
          coupleNames={coupleFullName}
        />
      )}

      {/* Wish Add / Edit Modal */}
      <WishFormModal
        isOpen={isWishModalOpen}
        onClose={() => {
          setIsWishModalOpen(false);
          setEditingWish(null);
        }}
        onSave={fetchDashboardData}
        initialWish={editingWish}
      />

      {/* Approval & Thank-You Modal */}
      <ApprovalModal
        isOpen={isApprovalModalOpen}
        onClose={() => setIsApprovalModalOpen(false)}
        pendingContributions={pendingContribs}
        coupleNames={coupleFullName}
        onUpdate={fetchDashboardData}
      />
    </div>
  );
}
