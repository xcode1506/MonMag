import Link from "next/link";
import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { ArrowUpRight, PiggyBank, Plus, Wallet } from "lucide-react";
import {
  CashflowChart,
  CategoryRankingChart,
  NetTrendChart,
} from "@/components/charts/charts";
import { PageSkeleton } from "@/components/ui/page-skeleton";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SaaSCard, SaaSCardContent, SaaSCardHeader, SaaSCardTitle } from "@/components/ui/saa-s-template";
import { Progress } from "@/components/ui/progress";
import { requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/date";
import { nextActionFor } from "@/lib/dashboard-focus";
import {
  buildCashflowTrend,
  rankCategories,
} from "@/lib/finance/chart-view-models";
import { dateLocaleTag, t } from "@/lib/i18n";
import { getDashboardData } from "@/lib/services/dashboard";
import { amountInput, label, localeOf, money, percent } from "@/lib/ui";
import { AccountsCarousel } from "@/components/dashboard/accounts-carousel";
import { DetailCarousel } from "@/components/ui/detail-carousel";

function FocusFigure({
  index,
  label,
  value,
  hint,
  tone = "default",
}: {
  index: number;
  label: string;
  value: string;
  hint: string;
  tone?: "default" | "positive" | "negative";
}) {
  return (
    <div className="bg-card px-4 py-4 sm:px-5 sm:py-5">
      <div className="flex items-center justify-between gap-2">
        <p className="figure-index">{String(index).padStart(2, "0")}</p>
        <span className="h-px w-6 bg-border" aria-hidden="true" />
      </div>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </p>
      <p
        className={`numeric mt-2 truncate font-display text-2xl font-medium tracking-tight sm:text-3xl ${
          tone === "positive" ? "text-positive" : tone === "negative" ? "text-negative" : ""
        }`}
      >
        {value}
      </p>
      <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

async function DashboardContent() {
  "use cache: private";
  cacheLife({ stale: 300 });

  const user = await requireUser();
  const locale = localeOf(user.preferredLanguage);
  const currency = user.preferredCurrency;
  const timezone = user.timezone;
  const data = await getDashboardData(user.id);
  const nextAction = nextActionFor({
    accountCount: data.accounts.length,
    unreadNotifications: data.unreadNotifications,
    budgets: data.budgets,
    monthNet: data.monthSummary.net,
    monthTransactionCount: data.monthTransactionCount,
  });

  const monthLabel = new Intl.DateTimeFormat(dateLocaleTag(locale), {
    month: "short",
    timeZone: "UTC",
  });
  const trend = buildCashflowTrend(
    data.cashflow.map((point) => ({
      month: monthLabel.format(new Date(`${point.month}-01T00:00:00Z`)),
      income: amountInput(point.income, currency),
      expense: amountInput(point.expense, currency),
    })),
  );
  const spending = rankCategories(
    data.spendingByCategory.map((item) => ({
      name: item.name,
      value: amountInput(item.total, currency),
      color: item.color,
    })),
    6,
  );

  return (
    <div className="space-y-6">
      <PageHeader title={t(locale, "nav.dashboard")}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/transactions?new=1">
                <Plus aria-hidden="true" />
                {t(locale, "transactions.new")}
              </Link>
            </Button>
            <Button asChild>
              <Link href="/accounts">
                <Wallet aria-hidden="true" />
                {t(locale, "nav.accounts")}
              </Link>
            </Button>
          </>
        }
      />

      <section
        aria-label={t(locale, "dashboard.nextMove")}
        className="next-move-band"
      >
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center border border-current">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="muted-on-band text-xs font-medium uppercase tracking-[0.14em]">
              {t(locale, "dashboard.nextMove")}
            </p>
            <p className="truncate font-display text-base font-medium tracking-tight sm:text-lg">
              {t(locale, nextAction.labelKey)}
            </p>
          </div>
        </div>
        <Button asChild size="sm" variant="outline" className="button-on-band self-start sm:self-auto">
          <Link href={nextAction.href}>
            {t(locale, "dashboard.nextMove")}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </section>

            <section aria-label={t(locale, "dashboard.heading", { name: user.fullName.split(" ")[0] })}>
        <DetailCarousel ariaLabel={t(locale, "dashboard.heading", { name: user.fullName.split(" ")[0] })} itemClassName="w-[85%] sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]">
          <SaaSCard className="h-full"><SaaSCardContent className="p-0"><FocusFigure
            index={1}
            label={t(locale, "dashboard.onHand")}
            value={money(data.netWorth.total, currency, locale, currency)}
            hint={`${t(locale, "nav.debts")} ${money(data.totalDebt, currency, locale, currency)}`}
          /></SaaSCardContent></SaaSCard>
          <SaaSCard className="h-full"><SaaSCardContent className="p-0"><FocusFigure
            index={2}
            label={t(locale, "dashboard.earned")}
            value={money(data.monthSummary.income, currency, locale, currency)}
            hint={t(locale, "common.thisMonth")}
            tone="positive"
          /></SaaSCardContent></SaaSCard>
          <SaaSCard className="h-full"><SaaSCardContent className="p-0"><FocusFigure
            index={3}
            label={t(locale, "dashboard.spent")}
            value={money(data.monthSummary.expense, currency, locale, currency)}
            hint={t(locale, "common.thisMonth")}
            tone="negative"
          /></SaaSCardContent></SaaSCard>
          <SaaSCard className="h-full"><SaaSCardContent className="p-0"><FocusFigure
            index={4}
            label={t(locale, "dashboard.saved")}
            value={money(data.monthSummary.net, currency, locale, currency)}
            hint={`${t(locale, "dashboard.savingsRate")} ${data.monthSummary.savingsRate}%`}
            tone={data.monthSummary.net >= 0n ? "positive" : "negative"}
          /></SaaSCardContent></SaaSCard>
        </DetailCarousel>
      </section>

      <div className="chart-grid">
        <SaaSCard>
          <SaaSCardHeader>
            <SaaSCardTitle>{t(locale, "dashboard.cashflow")}</SaaSCardTitle>
          </SaaSCardHeader>
          <SaaSCardContent>
            {trend.length ? (
              <CashflowChart
                data={trend}
                currency={currency}
                locale={locale}
                displayCurrency={currency}
              />
            ) : (
              <EmptyState
                title={t(locale, "dashboard.emptyCashflowTitle")}
                description={t(locale, "dashboard.emptyCashflowDescription")}
                icon={ArrowUpRight}
                action={
                  <Button asChild>
                    <Link href="/transactions">{t(locale, "transactions.new")}</Link>
                  </Button>
                }
              />
            )}
          </SaaSCardContent>
        </SaaSCard>

        <SaaSCard>
          <SaaSCardHeader>
            <SaaSCardTitle>{t(locale, "dashboard.netFlow")}</SaaSCardTitle>
          </SaaSCardHeader>
          <SaaSCardContent>
            {trend.length ? (
              <NetTrendChart
                data={trend}
                currency={currency}
                locale={locale}
                displayCurrency={currency}
              />
            ) : (
              <EmptyState
                title={t(locale, "dashboard.emptyCashflowTitle")}
                description={t(locale, "dashboard.emptyCashflowDescription")}
              />
            )}
          </SaaSCardContent>
        </SaaSCard>

        <SaaSCard className="xl:col-span-2">
          <SaaSCardHeader>
            <SaaSCardTitle>{t(locale, "dashboard.categoryRank")}</SaaSCardTitle>
          </SaaSCardHeader>
          <SaaSCardContent>
            {spending.length ? (
              <CategoryRankingChart
                data={spending}
                currency={currency}
                locale={locale}
                displayCurrency={currency}
              />
            ) : (
              <EmptyState
                title={t(locale, "dashboard.emptySpendingTitle")}
                description={t(locale, "dashboard.emptySpendingDescription")}
              />
            )}
          </SaaSCardContent>
        </SaaSCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SaaSCard>
          <SaaSCardHeader className="flex-row items-center justify-between">
            <SaaSCardTitle>{t(locale, "nav.budgets")}</SaaSCardTitle>
            <Button asChild variant="link" size="sm">
              <Link href="/budgets">{t(locale, "dashboard.viewAll")}</Link>
            </Button>
          </SaaSCardHeader>
                    <SaaSCardContent>
            {data.budgets.length ? (
              <DetailCarousel ariaLabel={t(locale, "nav.budgets")} itemClassName="w-[88%] sm:w-[85%] lg:w-[85%]">
                {data.budgets.map((budget) => (
                  <div key={budget.id} className="space-y-3 rounded-lg border border-border bg-card/50 p-4 h-full">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium truncate">{budget.name}</span>
                      <span className="numeric text-muted-foreground text-xs shrink-0">
                        {money(budget.spent, currency, locale, currency)} / {money(budget.amount, currency, locale, currency)}
                      </span>
                    </div>
                    <Progress
                      value={budget.percent}
                      label={`${budget.name} usage`}
                      indicatorClassName={
                        budget.state === "exceeded"
                          ? "bg-negative"
                          : budget.state === "warning"
                            ? "bg-[#a67c2e]"
                            : undefined
                      }
                    />
                  </div>
                ))}
              </DetailCarousel>
            ) : (
              <EmptyState
                title={t(locale, "dashboard.emptyBudgetsTitle")}
                description={t(locale, "dashboard.emptyBudgetsDescription")}
                action={
                  <Button asChild>
                    <Link href="/budgets">{t(locale, "budgets.new")}</Link>
                  </Button>
                }
              />
            )}
          </SaaSCardContent>
        </SaaSCard>

        <SaaSCard>
          <SaaSCardHeader className="flex-row items-center justify-between">
            <SaaSCardTitle>{t(locale, "nav.goals")}</SaaSCardTitle>
            <Button asChild variant="link" size="sm">
              <Link href="/goals">{t(locale, "dashboard.viewAll")}</Link>
            </Button>
          </SaaSCardHeader>
                    <SaaSCardContent>
            {data.goals.length ? (
              <DetailCarousel ariaLabel={t(locale, "nav.goals")} itemClassName="w-[88%] sm:w-[85%] lg:w-[85%]">
                {data.goals.map((goal) => {
                  const ratio =
                    goal.targetAmount === 0n
                      ? 0
                      : Number((goal.currentAmount * 100n) / goal.targetAmount);
                  return (
                    <div key={goal.id} className="space-y-3 rounded-lg border border-border bg-card/50 p-4 h-full">
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="flex items-center gap-2 font-medium truncate">
                          <PiggyBank className="size-4 text-brand shrink-0" aria-hidden="true" />
                          <span className="truncate">{goal.name}</span>
                        </span>
                        <Badge variant={ratio >= 100 ? "positive" : "brand"} className="shrink-0">
                          {percent(ratio)}
                        </Badge>
                      </div>
                      <Progress value={ratio} label={`${goal.name} progress`} />
                      <p className="text-xs text-muted-foreground">
                        {money(goal.currentAmount, currency, locale, currency)} of {money(goal.targetAmount, currency, locale, currency)}
                      </p>
                    </div>
                  );
                })}
              </DetailCarousel>
            ) : (
              <EmptyState
                title={t(locale, "dashboard.emptyGoalsTitle")}
                description={t(locale, "dashboard.emptyGoalsDescription")}
                action={
                  <Button asChild>
                    <Link href="/goals">{t(locale, "goals.new")}</Link>
                  </Button>
                }
              />
            )}
          </SaaSCardContent>
        </SaaSCard>
      </div>

      <SaaSCard>
        <SaaSCardHeader className="flex-row items-center justify-between">
          <SaaSCardTitle>{t(locale, "nav.accounts")}</SaaSCardTitle>
          <Button asChild variant="link" size="sm">
            <Link href="/accounts">{t(locale, "dashboard.viewAll")}</Link>
          </Button>
        </SaaSCardHeader>
        <SaaSCardContent>
          {data.accounts.length ? (
            <AccountsCarousel
              accounts={data.accounts.map((account) => ({
                id: account.id,
                name: account.name,
                type: account.type,
                value: money(account.balance, account.currency, locale, currency),
                subtitle: label(account.type, locale),
              }))}
              editLabel={t(locale, "dashboard.viewAll")}
            />
          
          ) : (
            <EmptyState
              title={t(locale, "dashboard.emptyAccountsTitle")}
              description={t(locale, "dashboard.emptyAccountsDescription")}
              action={
                <Button asChild>
                  <Link href="/accounts">{t(locale, "accounts.new")}</Link>
                </Button>
              }
            />
          )}
        </SaaSCardContent>
      </SaaSCard>
      <p className="text-center text-xs text-muted-foreground">
        {formatDate(new Date(), locale, timezone)} · {t(locale, "settings.timezone")}: {timezone}
      </p>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}
