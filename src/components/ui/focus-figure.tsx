import { cn } from "@/lib/utils";

export function FocusFigure({
  index,
  label,
  value,
  hint,
  tone = "default",
  className,
}: {
  index: number | string;
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "positive" | "negative";
  className?: string;
}) {
  const indexStr = typeof index === "number" ? String(index).padStart(2, "0") : index;

  return (
    <div className={cn("min-w-0 bg-card px-4 py-4 sm:px-5 sm:py-5", className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="figure-index">{indexStr}</p>
        <span className="h-px w-6 bg-border" aria-hidden="true" />
      </div>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </p>
      <p
        className={cn(
          "numeric mt-2 truncate font-display text-2xl font-medium tracking-tight sm:text-3xl",
          tone === "positive" ? "text-positive" : tone === "negative" ? "text-negative" : "",
        )}
      >
        {value}
      </p>
      {hint ? <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
