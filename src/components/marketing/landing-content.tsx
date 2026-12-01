"use client";

import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  CalendarRange,
  Globe2,
  HandCoins,
  Landmark,
  PiggyBank,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroChartDemo } from "@/components/marketing/hero-chart-demo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useClientLocale } from "@/lib/client-locale";
import { t } from "@/lib/i18n";

const FEATURES = [
  { icon: ArrowLeftRight, title: "landing.feature1Title", text: "landing.feature1Text" },
  { icon: Wallet, title: "landing.feature2Title", text: "landing.feature2Text" },
  { icon: HandCoins, title: "landing.feature3Title", text: "landing.feature3Text" },
  { icon: PiggyBank, title: "landing.feature4Title", text: "landing.feature4Text" },
  { icon: CalendarRange, title: "landing.feature5Title", text: "landing.feature5Text" },
  { icon: BarChart3, title: "landing.feature6Title", text: "landing.feature6Text" },
] as const;

const GLOBAL_FACTS = [
  { icon: Globe2, label: "landing.factLanguages" },
  { icon: Landmark, label: "landing.factCurrencies" },
  { icon: CalendarRange, label: "landing.factTimezone" },
] as const;

export function LandingContent() {
  const locale = useClientLocale();

  return (
    <div className="landing-page">
      <header className="landing-masthead relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6">
        <Link href="/" className="group flex items-center gap-3">
          <img src="/monmag-logo.png" alt="MonMag" width={32} height={32} className="system-seal" />
          <span className="block font-display text-xl font-semibold leading-none tracking-[-0.02em]">
            MonMag
          </span>
        </Link>
        <nav
          aria-label={t(locale, "landing.accountNavAria")}
          className="flex items-center gap-2 sm:gap-3"
        >
          <ThemeToggle />
          <Button asChild variant="ghost" className="min-h-11">
            <Link href="/sign-in">{t(locale, "landing.navSignIn")}</Link>
          </Button>
        </nav>
      </header>
      <div className="console-rule" aria-hidden="true" />

      <section
        className="hero-grid relative z-10 mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 lg:py-24"
        aria-labelledby="hero-title"
      >
        <div className="max-w-2xl space-y-6">
          <p className="hero-eyebrow">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            {t(locale, "landing.privateChip")}
          </p>

          <h1 id="hero-title" className="hero-display">
            {t(locale, "landing.heroTitleBefore")}{" "}
            <span className="hero-display-accent">{t(locale, "landing.heroTitleAccent")}</span>
          </h1>

          <p className="hero-lead max-w-xl">
            {t(locale, "landing.heroLead")}
          </p>

          <ul className="flex flex-wrap gap-2" aria-label={t(locale, "landing.globalAria")}>
            {GLOBAL_FACTS.map((fact) => (
              <li
                key={fact.label}
                className="inline-flex items-center gap-2 rounded-[var(--radius-tag)] border border-border bg-indigo-surface px-3 py-1.5 text-xs font-normal text-fog"
              >
                <fact.icon className="size-3.5 text-brand-accent" aria-hidden="true" />
                {t(locale, fact.label)}
              </li>
            ))}
          </ul>

          <p className="max-w-xl border-l-2 border-brand/60 pl-4 text-xs leading-relaxed text-fog">
            {t(locale, "landing.displayNote")}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild size="lg" className="min-h-11">
              <Link href="/sign-up">
                {t(locale, "landing.ctaStart")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-h-11">
              <Link href="/sign-in">{t(locale, "landing.navSignIn")}</Link>
            </Button>
          </div>

          <p className="text-xs text-mist">{t(locale, "landing.dataScoped")}</p>
        </div>

        <div className="hero-preview">
          

          <HeroChartDemo locale={locale} />
      </div>
      <p className="mt-4 text-center text-xs leading-relaxed text-mist">{t(locale, "landing.sampleData")} {t(locale, "landing.previewDisclaimer")}</p>
    </section>

      <section
        className="midnight-band-alt relative z-10 border-t border-border"
        aria-labelledby="features-title"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">{t(locale, "landing.workspaceEyebrow")}</p>
            <h2 id="features-title" className="section-title mt-3">
              {t(locale, "landing.featuresTitle")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-fog sm:text-base">
              {t(locale, "landing.featuresLead")}
            </p>
          </div>

          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="feature-card vault-panel">
                <div className="flex items-start justify-between gap-3">
                  <span className="feature-glyph">
                    <feature.icon className="size-5" aria-hidden="true" />
                  </span>
                  
                </div>
                <h3 className="mt-4 font-display text-lg">{t(locale, feature.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fog">
                  {t(locale, feature.text)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="midnight-band relative z-10" aria-labelledby="cta-title">
        <div className="mx-auto w-full max-w-6xl px-5 pb-14 sm:px-8 sm:pb-20">
          <div className="console-cta-band">
            <div>
              <p className="eyebrow">{t(locale, "app.name")}</p>
              <h2 id="cta-title" className="section-title mt-3">
                {t(locale, "landing.ctaTitle")}
              </h2>
              <p className="muted-on-band mt-2 max-w-xl text-sm leading-relaxed">
                {t(locale, "landing.ctaText")}
              </p>
            </div>
            <Button asChild size="lg" variant="outline" className="button-on-band min-h-11 shrink-0">
              <Link href="/sign-up">
                {t(locale, "landing.ctaStart")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-center gap-2 px-5 py-6 text-xs text-fog sm:px-8">
          <img src="/monmag-logo.png" alt="MonMag" width={20} height={20} className="h-5 w-5 object-contain" />
          <p>@ MonMag, 2026</p>
        </div>
      </footer>
    </div>
  );
}
