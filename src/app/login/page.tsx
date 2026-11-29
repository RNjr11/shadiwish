"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function LoginPage() {
  const { status } = useSession();
  const router = useRouter();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signin");

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/dashboard");
    }
  }, [status, router]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-12 bg-gradient-to-b from-[#1b0307] via-[#2f050d] to-[#120205] text-[#fef3c7] relative">
      {/* Top Language Switcher */}
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>

      <div className="w-full max-w-md rounded-3xl bg-[#180306]/90 border border-[#f59e0b]/40 p-6 sm:p-8 shadow-[0_15px_50px_rgba(245,158,11,0.2)] backdrop-blur-md">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 mb-3 group">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#f59e0b] to-[#b91c1c] shadow-[0_0_15px_rgba(245,158,11,0.4)]">
              <Heart className="h-6 w-6 text-white fill-white" />
            </div>
          </Link>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#fef3c7]">
            {t.login}
          </h2>
          <p className="text-xs text-[#fde047]/80 mt-1">
            {activeTab === "signin" ? t.sign_in_subtitle : t.sign_up_subtitle}
          </p>
        </div>

        {/* Tab Switcher: Sign In vs Sign Up */}
        <div className="flex rounded-xl bg-black/50 p-1 border border-[#f59e0b]/30 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab("signin")}
            className={`w-1/2 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === "signin"
                ? "bg-gradient-to-r from-[#d97706] to-[#b91c1c] text-white shadow-md"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            {t.sign_in_tab}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("signup")}
            className={`w-1/2 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === "signup"
                ? "bg-gradient-to-r from-[#d97706] to-[#b91c1c] text-white shadow-md"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            {t.sign_up_tab}
          </button>
        </div>

        {/* Sign In View */}
        {activeTab === "signin" && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
              className="w-full flex items-center justify-center gap-3 rounded-xl bg-white hover:bg-neutral-100 text-neutral-800 py-3 px-4 font-semibold text-sm transition shadow-md active:scale-98"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>{t.continue_google}</span>
            </button>
          </div>
        )}

        {/* Sign Up View */}
        {activeTab === "signup" && (
          <div className="space-y-4">
            <div className="rounded-xl bg-black/40 border border-[#f59e0b]/30 p-3.5 space-y-2 text-xs text-neutral-200">
              <div className="flex items-center gap-2 text-[#fde047] font-semibold">
                <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                <span>1. Sign up with Google</span>
              </div>
              <div className="flex items-center gap-2 text-[#fde047] font-semibold">
                <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                <span>2. Create your card &amp; milestones on Dashboard</span>
              </div>
              <div className="flex items-center gap-2 text-[#fde047] font-semibold">
                <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                <span>3. Share link with friends &amp; family</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
              className="w-full flex items-center justify-center gap-3 rounded-xl bg-white hover:bg-neutral-100 text-neutral-800 py-3 px-4 font-semibold text-sm transition shadow-md active:scale-98"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>{t.continue_google}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
