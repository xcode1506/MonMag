"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { t } from "@/lib/i18n";

const DEMO_DATA = [
  { month: "Jan", income: 4200, expense: 3100 },
  { month: "Feb", income: 4500, expense: 2900 },
  { month: "Mar", income: 4800, expense: 3300 },
  { month: "Apr", income: 5100, expense: 3200 },
  { month: "May", income: 5400, expense: 3600 },
  { month: "Jun", income: 5800, expense: 3400 },
];

const tooltipStyle = {
  background: "var(--card)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-card)",
  color: "var(--foreground)",
  fontSize: "0.8125rem",
} as const;

const subscribeReducedMotion = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener?.("change", cb);
  return () => mq.removeEventListener?.("change", cb);
};
const getReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReducedMotion(): boolean {
  return React.useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
}

/** Modern minimal animated chart demo for the landing hero. */
export function HeroChartDemo({ locale = "en" }: { locale?: string }) {
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  return (
    <div className="console-preview-panel hero-chart-panel">
      <div className="hero-chart-header">
        <div>
          <p className="hero-chart-label">{t(locale, "landing.overview")}</p>
          <p className="hero-chart-value numeric">$24,860.50</p>
        </div>
        <span className="hero-chart-badge">+12.4%</span>
      </div>

      <div className="hero-chart-figure" role="img" aria-label={t(locale, "landing.previewAria")}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={DEMO_DATA} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="heroIncomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--positive)" stopOpacity={0.22} />
                <stop offset="100%" stopColor="var(--positive)" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="heroExpenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--negative)" stopOpacity={0.18} />
                <stop offset="100%" stopColor="var(--negative)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.12} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} tickMargin={8} />
            <YAxis tickLine={false} axisLine={false} fontSize={11} width={44} tickFormatter={(v: number) => `$${(v / 1000).toFixed(1)}k`} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--brand-soft)" }} formatter={(v) => `$${Number(v ?? 0).toLocaleString()}`} />
            <Legend />
            <Area
              type="monotone"
              dataKey="income"
              name={t(locale, "transactions.income")}
              stroke="var(--positive)"
              fill="url(#heroIncomeGrad)"
              fillOpacity={1}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0, fill: "var(--positive)" }}
              isAnimationActive={mounted && !reducedMotion}
              animationDuration={1000}
              animationEasing="ease-out"
            />
            <Area
              type="monotone"
              dataKey="expense"
              name={t(locale, "dashboard.expense")}
              stroke="var(--negative)"
              fill="url(#heroExpenseGrad)"
              fillOpacity={1}
              strokeWidth={2}
              strokeDasharray="4 3"
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0, fill: "var(--negative)" }}
              isAnimationActive={mounted && !reducedMotion}
              animationDuration={1000}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="hero-chart-footer">
        <span className="numeric">{t(locale, "landing.totalBalance")}</span>
        <span className="numeric">{t(locale, "landing.sampleData")}</span>
      </div>
    </div>
  );
}