"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Heart, LogOut, LayoutDashboard, LogIn } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function Navbar({ pendingCount = 0 }: { pendingCount?: number }) {
  const { data: session } = useSession();
  const { t } = useLanguage();

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-[#f59e0b]/20 bg-[#120205]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center space-x-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#f59e0b] to-[#b91c1c] shadow-[0_0_12px_rgba(245,158,11,0.35)] group-hover:scale-105 transition-transform">
            <Heart className="h-5 w-5 text-white fill-white" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight gold-gradient-text">
              {t.app_name}
            </span>
          </div>
        </Link>

        <div className="flex items-center space-x-2.5 sm:space-x-4">
          {/* Language Switcher */}
          <LanguageSwitcher />

          {session?.user ? (
            <>
              <span className="hidden md:inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-black/40 border border-[#f59e0b]/25 text-[#fde047]">
                Logged in as&nbsp;<strong className="text-white">{session.user.name || session.user.email}</strong>
              </span>

              <Link
                href="/dashboard"
                className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-[#881337] text-white border border-[#f43f5e]/40 hover:bg-[#9f1239] transition shadow-sm"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>{t.dashboard}</span>
                {pendingCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#f59e0b] text-[#451a03] text-[11px] font-bold shadow-md animate-pulse">
                    {pendingCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="inline-flex items-center gap-1 text-xs sm:text-sm text-[#fbcfe8]/70 hover:text-white px-2.5 py-1.5 rounded-md hover:bg-white/5 transition"
                title={t.logout}
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">{t.logout}</span>
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#d97706] to-[#b91c1c] text-white hover:brightness-110 transition shadow-sm"
            >
              <LogIn className="h-4 w-4" />
              <span>{t.login}</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
