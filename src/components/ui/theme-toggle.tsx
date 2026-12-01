"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { useClientLocale } from "@/lib/client-locale";
import { t, type Locale } from "@/lib/i18n";
import { themeActionKey } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  /** Supplied inside the authenticated shell, where the stored preference is authoritative. */
  locale?: Locale;
  className?: string;
}

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

/** Hydration-safe mount flag without a setState-in-effect render cascade. */
function useMounted(): boolean {
  return React.useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
}

/**
 * Day/night switch built on next-themes.
 *
 * Adapted from the Watermelon "Switch Mode" animated toggle (spring knob +
 * sliding icons) and recolored to match MonMag (brand blue knob, muted track,
 * border tokens). Smaller footprint than the original large variant.
 */
export function ThemeToggle({ locale, className }: ThemeToggleProps) {
  const browserLocale = useClientLocale();
  const activeLocale = locale ?? browserLocale;
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = mounted && resolvedTheme === "dark";
  const label = t(
    activeLocale,
    mounted ? themeActionKey(resolvedTheme) : "theme.toggleAria",
  );

  const width = 64;
  const height = 36;
  const knob = height - 4; // border-2 on knob, slight bleed like original
  const iconSize = Math.round(height * 0.42);

  if (!mounted) {
    return (
      <div
        className={cn("rounded-full border border-border bg-muted", className)}
        style={{ width, height }}
        aria-hidden="true"
      />
    );
  }

  return (
    <motion.button
      type="button"
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      data-state={isDark ? "dark" : "light"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative inline-flex shrink-0 items-center rounded-full border-2 transition-colors",
        "border-border hover:border-brand/60",
        className,
      )}
      style={{ width, height }}
    >
      {/* TRACK */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{ backgroundColor: isDark ? "var(--muted)" : "var(--surface)" }}
        transition={{ duration: 0.4 }}
      />

      {/* SLIDING KNOB (MonMag brand blue) */}
      <motion.div
        layout
        layoutId="monmag-switch-knob"
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="absolute z-20 rounded-full border-2"
        style={{
          width: knob,
          height: knob,
          top: 2,
          right: isDark ? 2 : undefined,
          left: isDark ? undefined : 2,
          backgroundColor: "var(--brand)",
          borderColor: "var(--brand-foreground)",
        }}
      />

      {/* SUN */}
      <motion.div
        className="relative z-30 flex items-center justify-center"
        style={{ width: height, height }}
        animate={{ rotate: isDark ? 45 : 0 }}
      >
        <Sun
          aria-hidden="true"
          style={{ width: iconSize, height: iconSize }}
          className={cn("transition-colors duration-200", isDark ? "text-muted-foreground" : "text-brand-foreground")}
        />
      </motion.div>

      {/* MOON */}
      <motion.div
        className="relative z-30 ml-auto flex items-center justify-center"
        style={{ width: height, height }}
        animate={{ rotate: isDark ? 0 : 15 }}
      >
        <Moon
          aria-hidden="true"
          style={{ width: iconSize, height: iconSize }}
          className={cn("transition-colors duration-200", isDark ? "text-foreground" : "text-muted-foreground")}
        />
      </motion.div>
    </motion.button>
  );
}
