import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function FocusFigure({
  index,
  label,
  value,
  hint,
  tone = "default",
  icon,
  iconClassName,
  className,
}: {
  index: number | string;
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "positive" | "negative";
  icon?: ReactNode;
  iconClassName?: string;
  className?: string;
}) {
  const indexStr = typeof index === "number" ? String(index).padStart(2, "0") : index;

  return (
    <div
      className={cn(
        "min-w-0 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="figure-index">{indexStr}</p>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
              {label}
            </p>
          </div>
          <p
            className={cn(
              "numeric mt-2 truncate font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]",
              tone === "positive" ? "text-positive" : tone === "negative" ? "text-negative" : "text-foreground",
            )}
          >
            {value}
          </p>
          {hint ? (
            <p className="mt-1.5 truncate text-xs text-muted-foreground">{hint}</p>
          ) : null}
        </div>
        {icon ? (
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full",
              iconClassName ?? "bg-brand/10 text-brand",
            )}
          >
            {icon}
          </div>
        ) : null}
      </div>
    </div>
  );
}
