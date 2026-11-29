"use client";

import { useState, useRef, useEffect } from "react";
import {
  Upload,
  X,
  ZoomIn,
  ZoomOut,
  RotateCw,
  RotateCcw,
  Check,
  Move,
  Circle,
  Square,
  Sparkles,
} from "lucide-react";

export type FrameShape = "circle" | "arch" | "rounded";

interface PhotoUploadStudioProps {
  currentPhotoUrl?: string;
  onPhotoUploaded: (url: string) => void;
  uploadLabel: string;
  uploadingLabel: string;
  onError?: (msg: string) => void;
}

export function PhotoUploadStudio({
  currentPhotoUrl,
  onPhotoUploaded,
  uploadLabel,
  uploadingLabel,
  onError,
}: PhotoUploadStudioProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
  const [imgNatural, setImgNatural] = useState({ width: 1, height: 1 });

  // Frame & transform controls
  const [frame, setFrame] = useState<FrameShape>("circle");
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, origX: 0, origY: 0 });

  const [uploading, setUploading] = useState(false);

  const PREVIEW_SIZE = 240; // px square viewport

  // Clean up object URL when editor closes
  useEffect(() => {
    return () => {
      if (rawImageSrc && rawImageSrc.startsWith("blob:")) {
        URL.revokeObjectURL(rawImageSrc);
      }
    };
  }, [rawImageSrc]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      setImgNatural({ width: img.naturalWidth, height: img.naturalHeight });
      setRawImageSrc(objectUrl);
      setZoom(1);
      setRotation(0);
      setOffset({ x: 0, y: 0 });
      setFrame("circle");
      setIsEditorOpen(true);
    };
    img.onerror = () => {
      if (onError) onError("Could not load selected image.");
    };
    img.src = objectUrl;

    // Allow selecting the same file again
    e.target.value = "";
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({
      x: dragStartRef.current.origX + dx,
      y: dragStartRef.current.origY + dy,
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleReset = () => {
    setZoom(1);
    setRotation(0);
    setOffset({ x: 0, y: 0 });
  };

  /**
   * Renders the adjusted & framed image to a crisp 600x600 canvas and uploads it
   */
  const handleApplyAndUpload = async () => {
    if (!imgRef.current) return;
    setUploading(true);
    if (onError) onError("");

    try {
      const OUTPUT_SIZE = 600;
      const scaleFactor = OUTPUT_SIZE / PREVIEW_SIZE;
      const canvas = document.createElement("canvas");
      canvas.width = OUTPUT_SIZE;
      canvas.height = OUTPUT_SIZE;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context unavailable");

      ctx.clearRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

      // Apply selected frame clipping path
      ctx.save();
      ctx.beginPath();
      if (frame === "circle") {
        ctx.arc(OUTPUT_SIZE / 2, OUTPUT_SIZE / 2, OUTPUT_SIZE / 2, 0, Math.PI * 2);
      } else if (frame === "arch") {
        // Jharokha Arch: half-circle top, rounded bottom corners
        const r = OUTPUT_SIZE / 2;
        const bottomR = 48;
        ctx.moveTo(0, r);
        ctx.arc(r, r, r, Math.PI, 0, false);
        ctx.lineTo(OUTPUT_SIZE, OUTPUT_SIZE - bottomR);
        ctx.quadraticCurveTo(OUTPUT_SIZE, OUTPUT_SIZE, OUTPUT_SIZE - bottomR, OUTPUT_SIZE);
        ctx.lineTo(bottomR, OUTPUT_SIZE);
        ctx.quadraticCurveTo(0, OUTPUT_SIZE, 0, OUTPUT_SIZE - bottomR);
        ctx.closePath();
      } else {
        // Classic rounded square
        const r = 72;
        ctx.moveTo(r, 0);
        ctx.lineTo(OUTPUT_SIZE - r, 0);
        ctx.quadraticCurveTo(OUTPUT_SIZE, 0, OUTPUT_SIZE, r);
        ctx.lineTo(OUTPUT_SIZE, OUTPUT_SIZE - r);
        ctx.quadraticCurveTo(OUTPUT_SIZE, OUTPUT_SIZE, OUTPUT_SIZE - r, OUTPUT_SIZE);
        ctx.lineTo(r, OUTPUT_SIZE);
        ctx.quadraticCurveTo(0, OUTPUT_SIZE, 0, OUTPUT_SIZE - r);
        ctx.lineTo(0, r);
        ctx.quadraticCurveTo(0, 0, r, 0);
        ctx.closePath();
      }
      ctx.clip();

      // Compute cover dimensions
      const img = imgRef.current;
      const isSwapped = rotation % 180 !== 0;
      const effW = isSwapped ? img.naturalHeight : img.naturalWidth;
      const effH = isSwapped ? img.naturalWidth : img.naturalHeight;
      const baseScale = Math.max(OUTPUT_SIZE / effW, OUTPUT_SIZE / effH);

      const drawW = img.naturalWidth * baseScale * zoom;
      const drawH = img.naturalHeight * baseScale * zoom;

      ctx.translate(
        OUTPUT_SIZE / 2 + offset.x * scaleFactor,
        OUTPUT_SIZE / 2 + offset.y * scaleFactor
      );
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), "image/png", 0.92)
      );

      if (!blob) throw new Error("Failed to process image");

      const formData = new FormData();
      formData.append("file", new File([blob], "couple-portrait.png", { type: "image/png" }));
      formData.append("folder", "covers");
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
      onPhotoUploaded(data.url);
      setIsEditorOpen(false);
    } catch (err: any) {
      if (onError) onError(err.message || "Failed to upload photo");
    } finally {
      setUploading(false);
    }
  };

  // Compute preview CSS dimensions to match cover sizing
  const isSwapped = rotation % 180 !== 0;
  const effW = isSwapped ? imgNatural.height : imgNatural.width;
  const effH = isSwapped ? imgNatural.width : imgNatural.height;
  const basePreviewScale = Math.max(PREVIEW_SIZE / effW, PREVIEW_SIZE / effH);
  const previewW = imgNatural.width * basePreviewScale;
  const previewH = imgNatural.height * basePreviewScale;

  const getFrameClass = (shape: FrameShape) => {
    if (shape === "circle") return "rounded-full";
    if (shape === "arch") return "rounded-t-full rounded-b-2xl";
    return "rounded-2xl";
  };

  return (
    <div>
      {/* Trigger Row */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-2 rounded-xl border border-dashed border-[#f59e0b]/40 bg-black/30 px-4 py-3 text-xs text-[#fde047] hover:bg-black/50 cursor-pointer transition"
        >
          <Upload className="h-4 w-4" />
          <span>{uploading ? uploadingLabel : uploadLabel}</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
          disabled={uploading}
        />

        {currentPhotoUrl && (
          <div className="relative h-14 w-14 rounded-full overflow-hidden border-2 border-[#f59e0b]/60 bg-black/40 shadow-md flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentPhotoUrl}
              alt="Couple preview"
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </div>

      {/* Interactive Frame & Adjust Modal */}
      {isEditorOpen && rawImageSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md rounded-2xl bg-[#1b0307] border border-[#f59e0b]/45 p-5 sm:p-6 shadow-2xl text-white">
            <button
              type="button"
              onClick={() => setIsEditorOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#781d1d] text-[#fef08a] border border-[#f59e0b]/30 mb-1.5">
                <Sparkles className="h-3 w-3 text-[#f59e0b]" />
                <span>Photo Frame Studio</span>
              </span>
              <h3 className="font-serif text-lg font-bold text-[#fef3c7]">
                Choose Frame &amp; Adjust Photo
              </h3>
              <p className="text-[11px] text-neutral-400 flex items-center justify-center gap-1 mt-0.5">
                <Move className="h-3 w-3 text-[#f59e0b]" />
                <span>Drag photo to center faces inside the frame</span>
              </p>
            </div>

            {/* 1. Frame Shape Selector */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <button
                type="button"
                onClick={() => setFrame("circle")}
                className={`flex flex-col items-center gap-1 py-2 px-2 rounded-xl border text-[11px] font-semibold transition ${
                  frame === "circle"
                    ? "bg-[#781d1d]/80 border-[#f59e0b] text-[#fef08a] shadow-md"
                    : "bg-black/40 border-[#f59e0b]/25 text-neutral-300 hover:border-[#f59e0b]/50"
                }`}
              >
                <Circle className="h-4 w-4" />
                <span>Royal Circle</span>
              </button>

              <button
                type="button"
                onClick={() => setFrame("arch")}
                className={`flex flex-col items-center gap-1 py-2 px-2 rounded-xl border text-[11px] font-semibold transition ${
                  frame === "arch"
                    ? "bg-[#781d1d]/80 border-[#f59e0b] text-[#fef08a] shadow-md"
                    : "bg-black/40 border-[#f59e0b]/25 text-neutral-300 hover:border-[#f59e0b]/50"
                }`}
              >
                <div className="h-4 w-3.5 border-2 border-current rounded-t-full rounded-b-sm" />
                <span>Jharokha Arch</span>
              </button>

              <button
                type="button"
                onClick={() => setFrame("rounded")}
                className={`flex flex-col items-center gap-1 py-2 px-2 rounded-xl border text-[11px] font-semibold transition ${
                  frame === "rounded"
                    ? "bg-[#781d1d]/80 border-[#f59e0b] text-[#fef08a] shadow-md"
                    : "bg-black/40 border-[#f59e0b]/25 text-neutral-300 hover:border-[#f59e0b]/50"
                }`}
              >
                <Square className="h-4 w-4" />
                <span>Classic Frame</span>
              </button>
            </div>

            {/* 2. Interactive Pan & Zoom Preview Viewport */}
            <div className="flex justify-center mb-4">
              <div
                className={`relative p-1.5 bg-gradient-to-tr from-[#f59e0b] via-[#ef4444] to-[#fbbf24] shadow-[0_0_25px_rgba(245,158,11,0.3)] ${getFrameClass(
                  frame
                )}`}
              >
                <div
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  style={{ width: PREVIEW_SIZE, height: PREVIEW_SIZE }}
                  className={`relative overflow-hidden bg-neutral-900 border-2 border-white/50 select-none touch-none ${
                    dragging ? "cursor-grabbing" : "cursor-grab"
                  } ${getFrameClass(frame)}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={rawImageSrc}
                    alt="Adjust crop"
                    draggable={false}
                    style={{
                      width: previewW,
                      height: previewH,
                      maxWidth: "none",
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg) scale(${zoom})`,
                      transformOrigin: "center center",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* 3. Zoom, Rotate & Reset Controls */}
            <div className="space-y-3 mb-5">
              <div className="flex items-center gap-2.5 bg-black/40 border border-[#f59e0b]/25 rounded-xl px-3 py-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))}
                  aria-label="Zoom out"
                  className="p-1 text-[#fde047] hover:text-white transition"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <input
                  type="range"
                  min={1}
                  max={2.5}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="flex-1 accent-[#f59e0b] cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.15).toFixed(2)))}
                  aria-label="Zoom in"
                  className="p-1 text-[#fde047] hover:text-white transition"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/40 border border-[#f59e0b]/25 text-xs text-[#fde047] hover:bg-black/60 transition"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>Rotate 90°</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/40 border border-neutral-700 text-xs text-neutral-300 hover:bg-white/5 transition"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* 4. Actions */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                disabled={uploading}
                className="w-1/3 py-2.5 rounded-xl border border-neutral-700 text-xs font-semibold text-neutral-300 hover:bg-white/5 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplyAndUpload}
                disabled={uploading}
                className="w-2/3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#d97706] py-2.5 px-4 font-bold text-sm text-[#3a060d] hover:brightness-110 transition shadow-lg disabled:opacity-50"
              >
                <Check className="h-4 w-4" />
                <span>{uploading ? uploadingLabel : "Apply & Upload"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
