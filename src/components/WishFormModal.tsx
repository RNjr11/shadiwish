"use client";

import { useState, useEffect } from "react";
import { X, Lock, Upload, Gift, AlertTriangle } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface WishData {
  id?: string;
  title: string;
  category: string;
  description: string;
  targetAmount: number;
  photoUrl?: string | null;
  isLocked?: boolean;
}

interface WishFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  initialWish?: WishData | null;
}

export function WishFormModal({
  isOpen,
  onClose,
  onSave,
  initialWish,
}: WishFormModalProps) {
  const { t } = useLanguage();
  const isEditing = Boolean(initialWish?.id);
  const isLocked = Boolean(initialWish?.isLocked);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [targetAmount, setTargetAmount] = useState<number | string>("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (initialWish) {
      setTitle(initialWish.title);
      setCategory(initialWish.category);
      setDescription(initialWish.description || "");
      setTargetAmount(initialWish.targetAmount);
      setPhotoUrl(initialWish.photoUrl || "");
    } else {
      setTitle("");
      setCategory("");
      setDescription("");
      setTargetAmount("");
      setPhotoUrl("");
    }
  }, [initialWish, isOpen]);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadingPhoto(true);
      setErrorMsg("");
      try {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", "wishes");
        formData.append("isPrivate", "false");

        const res = await fetch("/api/files/upload", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || "Upload failed");
        }
        const data = await res.json();
        setPhotoUrl(data.url);
      } catch (err: any) {
        setErrorMsg(err.message || "Failed to upload image");
      } finally {
        setUploadingPhoto(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSaving(true);

    try {
      const parsedAmount = parseInt(String(targetAmount), 10);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        throw new Error("Target budget must be a positive amount in ₹.");
      }

      if (isLocked && initialWish && parsedAmount < initialWish.targetAmount) {
        throw new Error(
          `Target budget for a locked wish can only be increased (Current: ${formatINR(
            initialWish.targetAmount
          )}).`
        );
      }

      const payload = {
        title,
        category,
        description,
        targetAmount: parsedAmount,
        photoUrl: photoUrl || null,
      };

      const endpoint = isEditing ? `/api/wishes/${initialWish!.id}` : "/api/wishes";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to save wish");
      }

      onSave();
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#1b0307] border border-[#f59e0b]/40 p-6 shadow-[0_15px_50px_rgba(245,158,11,0.25)] text-white max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center mb-6">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b]/20 text-[#f59e0b]">
            <Gift className="h-6 w-6" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#fef3c7]">
            {isEditing ? "Edit Wishlist Milestone" : t.add_milestone}
          </h3>
          <p className="text-xs text-[#fde047]/80 mt-0.5">
            {t.milestones_subtitle}
          </p>
        </div>

        {/* Locking Rule Notice */}
        {isLocked && (
          <div className="mb-4 rounded-xl bg-amber-950/80 border border-amber-500/50 p-3.5 flex items-start gap-2.5 text-amber-200 text-xs">
            <Lock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-300">
                {t.locked} (Approved Contributions Exist)
              </p>
              <p className="mt-0.5 text-neutral-300 leading-relaxed">
                As guests have already contributed to this milestone, its core title and category cannot be altered. You can still increase the budget target, update the description, or change the photo.
              </p>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 rounded-xl bg-red-950/80 border border-red-500/50 p-3 text-xs text-red-200 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-[#fef3c7] mb-1 flex items-center justify-between">
              <span>Milestone / Shagun Title *</span>
              {isLocked && (
                <span className="text-[11px] text-amber-400 flex items-center gap-1">
                  <Lock className="h-3 w-3" /> {t.locked}
                </span>
              )}
            </label>
            <input
              type="text"
              required
              disabled={isLocked}
              placeholder="e.g. Honeymoon Flights, First Home Coffee Machine, Shagun Fund"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={`w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#f59e0b] ${
                isLocked ? "opacity-60 cursor-not-allowed bg-neutral-900" : ""
              }`}
            />
          </div>

          {/* Category & Budget in a Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1">
                {t.category}
              </label>
              <input
                type="text"
                disabled={isLocked}
                placeholder="e.g. Travel, Home, Shagun"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#f59e0b] ${
                  isLocked ? "opacity-60 cursor-not-allowed bg-neutral-900" : ""
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#fef3c7] mb-1">
                Target Budget (₹) *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-neutral-400 font-bold text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  min="500"
                  required
                  placeholder="e.g. 25000"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 pl-7 pr-3 py-2.5 text-sm font-bold text-[#fef08a] focus:outline-none focus:border-[#f59e0b]"
                />
              </div>
              {isLocked && initialWish && (
                <span className="text-[10px] text-amber-400/90 mt-1 block">
                  Must be ≥ {formatINR(initialWish.targetAmount)}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-[#fef3c7] mb-1">
              Description / Note for Guests
            </label>
            <textarea
              rows={2}
              placeholder="Tell your guests why this milestone is special to you both..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-[#f59e0b]/30 px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#f59e0b]"
            />
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-xs font-semibold text-[#fef3c7] mb-1">
              Milestone Photo (Optional)
            </label>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 rounded-xl border border-dashed border-[#f59e0b]/40 bg-black/30 px-4 py-2.5 text-xs text-[#fde047] hover:bg-black/50 cursor-pointer transition">
                <Upload className="h-4 w-4" />
                <span>{uploadingPhoto ? t.uploading : t.upload_photo}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={uploadingPhoto}
                />
              </label>
              {photoUrl && (
                <div className="relative h-10 w-14 rounded-lg overflow-hidden border border-[#f59e0b]/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photoUrl} alt="Preview" className="h-full w-full object-cover" />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="w-1/3 py-3 rounded-xl border border-neutral-700 text-xs font-semibold text-neutral-300 hover:bg-white/5 transition"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              disabled={saving || !title.trim()}
              className="w-2/3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b91c1c] via-[#d97706] to-[#b91c1c] py-3 px-4 font-bold text-sm text-white hover:brightness-110 shadow-lg transition disabled:opacity-50"
            >
              {saving ? <span>{t.loading}</span> : <span>{isEditing ? t.save_changes : t.add_milestone}</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
