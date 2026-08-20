"use client";

import { useMemo } from "react";
import {
  BarChart3,
  TrendingUp,
  Wallet,
  CalendarDays,
} from "lucide-react";

type ReportPeriod = "weekly" | "monthly" | "yearly";

interface Expense {
  amount: number;
  date: string | Date;
}

interface ExpenseChartProps {
  period: ReportPeriod;
  expenses: Expense[];
}

interface ChartItem {
  label: string;
  amount: number;
}

export default function ExpenseChart({
  period,
  expenses,
}: ExpenseChartProps) {
  // =====================================================
  // PERIOD LABEL
  // =====================================================

  const periodLabel: Record<ReportPeriod, string> = {
    weekly: "This Week",
    monthly: "This Month",
    yearly: "This Year",
  };

  // =====================================================
  // CHART DATA
  // =====================================================

  const chartData = useMemo<ChartItem[]>(() => {
    const grouped: Record<string, number> = {};

    expenses.forEach((expense) => {
      const date = new Date(expense.date);

      let label = "";

      if (period === "weekly") {
        label = date.toLocaleDateString("en-US", {
          weekday: "short",
        });
      } else if (period === "monthly") {
        label = date.toLocaleDateString("en-US", {
          day: "numeric",
        });
      } else {
        label = date.toLocaleDateString("en-US", {
          month: "short",
        });
      }

      grouped[label] =
        (grouped[label] || 0) + Number(expense.amount || 0);
    });

    return Object.entries(grouped).map(([label, amount]) => ({
      label,
      amount,
    }));
  }, [expenses, period]);

  // =====================================================
  // STATISTICS
  // =====================================================

  const totalAmount = useMemo(() => {
    return chartData.reduce(
      (total, item) => total + item.amount,
      0
    );
  }, [chartData]);

  const averageAmount =
    chartData.length > 0
      ? totalAmount / chartData.length
      : 0;

  const maxAmount =
    chartData.length > 0
      ? Math.max(
          ...chartData.map((item) => item.amount)
        )
      : 0;

  const highestExpense =
    chartData.length > 0
      ? chartData.reduce((highest, current) =>
          current.amount > highest.amount
            ? current
            : highest
        )
      : null;

  // =====================================================
  // EMPTY STATE
  // =====================================================

  if (chartData.length === 0) {
    return (
      <section className="overflow-hidden rounded-[26px] border border-[#202A43] bg-[#11182D] shadow-[0_20px_60px_rgba(11,16,38,0.20)]">

        {/* Header */}

        <div className="border-b border-white/[0.07] bg-[#151D35] px-6 py-6">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37] text-[#0B1026] shadow-lg shadow-[#D4AF37]/10">
              <BarChart3 size={22} />
            </div>

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                Spending Analytics
              </p>

              <h2 className="mt-1 text-xl font-bold text-white">
                Expense Overview
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Your spending trend for {periodLabel[period].toLowerCase()}.
              </p>

            </div>

          </div>

        </div>

        {/* Empty */}

        <div className="flex min-h-[320px] flex-col items-center justify-center px-6 text-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-[#D4AF37]/10 bg-[#D4AF37]/5">

            <BarChart3
              size={34}
              className="text-[#D4AF37]"
            />

          </div>

          <h3 className="mt-6 text-lg font-bold text-white">
            No expense data available
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
            Add some expenses to see your spending
            trend and financial activity here.
          </p>

        </div>

      </section>
    );
  }

  // =====================================================
  // MAIN CHART
  // =====================================================

  return (
    <section className="overflow-hidden rounded-[26px] border border-[#202A43] bg-[#11182D] shadow-[0_20px_60px_rgba(11,16,38,0.20)]">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="border-b border-white/[0.07] bg-[#151D35] px-6 py-6 md:px-7">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          {/* Title */}

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37] text-[#0B1026] shadow-lg shadow-[#D4AF37]/10">
              <BarChart3 size={22} />
            </div>

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                Spending Analytics
              </p>

              <h2 className="mt-1 text-xl font-bold text-white">
                Expense Overview
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Your spending trend for{" "}
                {periodLabel[period].toLowerCase()}.
              </p>

            </div>

          </div>

          {/* Period Badge */}

          <div className="flex items-center gap-2 self-start rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 lg:self-auto">

            <CalendarDays
              size={15}
              className="text-[#D4AF37]"
            />

            <span className="text-xs font-semibold text-slate-300">
              {periodLabel[period]}
            </span>

          </div>

        </div>

      </div>

      {/* =================================================
          STAT CARDS
      ================================================= */}

      <div className="grid grid-cols-1 gap-3 border-b border-white/[0.07] p-5 sm:grid-cols-3 md:p-6">

        {/* Total */}

        <div className="rounded-2xl border border-white/[0.07] bg-[#151D35] p-4">

          <div className="flex items-center justify-between">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/10">
              <Wallet
                size={17}
                className="text-[#D4AF37]"
              />
            </div>

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Total
            </span>

          </div>

          <p className="mt-4 text-xl font-bold text-white">
            ₹
            {totalAmount.toLocaleString("en-IN", {
              maximumFractionDigits: 2,
            })}
          </p>

          <p className="mt-1 text-[11px] text-slate-500">
            Total spending
          </p>

        </div>

        {/* Average */}

        <div className="rounded-2xl border border-white/[0.07] bg-[#151D35] p-4">

          <div className="flex items-center justify-between">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10">
              <TrendingUp
                size={17}
                className="text-blue-400"
              />
            </div>

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Average
            </span>

          </div>

          <p className="mt-4 text-xl font-bold text-white">
            ₹
            {averageAmount.toLocaleString("en-IN", {
              maximumFractionDigits: 2,
            })}
          </p>

          <p className="mt-1 text-[11px] text-slate-500">
            Average per period
          </p>

        </div>

        {/* Highest */}

        <div className="rounded-2xl border border-white/[0.07] bg-[#151D35] p-4">

          <div className="flex items-center justify-between">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/10">
              <TrendingUp
                size={17}
                className="text-red-400"
              />
            </div>

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Highest
            </span>

          </div>

          <p className="mt-4 text-xl font-bold text-white">
            ₹
            {maxAmount.toLocaleString("en-IN", {
              maximumFractionDigits: 2,
            })}
          </p>

          <p className="mt-1 text-[11px] text-slate-500">
            {highestExpense?.label || "Highest spending"}
          </p>

        </div>

      </div>

      {/* =================================================
          CHART AREA
      ================================================= */}

      <div className="p-6 md:p-7">

        <div className="mb-6 flex items-end justify-between">

          <div>

            <p className="text-sm font-bold text-white">
              Spending Trend
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Track how your expenses change over time.
            </p>

          </div>

          <div className="hidden items-center gap-2 sm:flex">

            <span className="h-2.5 w-2.5 rounded-full bg-[#D4AF37]" />

            <span className="text-[11px] font-medium text-slate-400">
              Expense
            </span>

          </div>

        </div>

        {/* Chart */}

        <div className="relative overflow-x-auto rounded-2xl border border-white/[0.06] bg-[#0D1428] p-5">

          <div className="flex min-h-[340px] min-w-[520px] items-end gap-3 sm:gap-4 md:gap-5">

            {chartData.map((item, index) => {

              const height =
                maxAmount > 0
                  ? Math.max(
                      (item.amount / maxAmount) * 230,
                      12
                    )
                  : 12;

              const isHighest =
                item.amount === maxAmount;

              return (
                <div
                  key={`${item.label}-${index}`}
                  className="group flex min-w-[45px] flex-1 flex-col items-center justify-end"
                >

                  {/* Amount */}

                  <div className="mb-3 min-h-[18px]">

                    <span
                      className={`text-[10px] font-bold transition ${
                        isHighest
                          ? "text-[#D4AF37]"
                          : "text-slate-500 group-hover:text-slate-300"
                      }`}
                    >
                      ₹
                      {item.amount.toLocaleString(
                        "en-IN"
                      )}
                    </span>

                  </div>

                  {/* Bar */}

                  <div
                    className="relative flex w-full max-w-[46px] items-end justify-center"
                    style={{
                      height: `${height}px`,
                    }}
                  >

                    <div
                      className={`relative h-full w-full overflow-hidden rounded-t-xl transition-all duration-500 group-hover:-translate-y-1 ${
                        isHighest
                          ? "bg-[#D4AF37]"
                          : "bg-[#26324F]"
                      }`}
                      title={`₹${item.amount.toLocaleString(
                        "en-IN"
                      )}`}
                    >

                      {/* Inner highlight */}

                      <div
                        className={`absolute inset-x-0 top-0 h-1 ${
                          isHighest
                            ? "bg-white/60"
                            : "bg-[#D4AF37]/60"
                        }`}
                      />

                      {/* Shine */}

                      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.08] to-transparent" />

                    </div>

                  </div>

                  {/* Label */}

                  <div className="mt-3">

                    <span
                      className={`text-[11px] font-semibold ${
                        isHighest
                          ? "text-[#D4AF37]"
                          : "text-slate-500"
                      }`}
                    >
                      {item.label}
                    </span>

                  </div>

                </div>
              );
            })}

          </div>

          {/* Bottom line */}

          <div className="mt-4 h-px bg-white/[0.07]" />

        </div>

      </div>

      {/* =================================================
          FOOTER
      ================================================= */}

      <div className="border-t border-white/[0.07] bg-[#151D35] px-6 py-5">

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Report Period
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-300">
              {periodLabel[period]}
            </p>

          </div>

          <div className="text-left sm:text-right">

            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Data Points
            </p>

            <p className="mt-1 text-sm font-semibold text-[#D4AF37]">
              {chartData.length}{" "}
              {chartData.length === 1
                ? "period"
                : "periods"}
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}




