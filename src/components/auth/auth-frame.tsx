"use client";

import * as React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useClientLocale } from "@/lib/client-locale";
import { t } from "@/lib/i18n";

/** Minimal midnight shell: Clerk owns the entire sign-in/sign-up card. */
export function AuthFrame({ children }: { children: React.ReactNode }) {
  const locale = useClientLocale();

  return (
    <main className="auth-page flex min-h-dvh flex-col bg-background">
      <header className="auth-masthead mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8" style={{ background: "var(--brand)", borderBottom: "none" }}>
        <Link href="/" className="group flex items-center gap-3 text-white">
          <img src="/monmag-logo.png" alt="MonMag" width={32} height={32} className="system-seal" />
          <span>
            <span className="block font-display text-xl font-semibold leading-none tracking-[-0.02em]">
              MonMag
            </span>
          </span>
        </Link>
        <ThemeToggle />
      </header>

      <div className="mx-auto flex w-full flex-1 items-center justify-center px-5 pb-16 pt-8 sm:px-8">
        {children}
      </div>

      <footer className="mx-auto w-full max-w-6xl px-5 py-4 text-center text-sm text-white sm:px-8" style={{ background: "var(--brand)" }}>
        <p>© MonMag, 2026</p>
      </footer>
    </main>
  );
}
