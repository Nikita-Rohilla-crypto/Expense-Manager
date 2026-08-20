"use client";

import {
  FolderKanban,
  Flame,
  CreditCard,
  ShoppingBag,
  Pin,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

type CategoryReport = {
  category: string;
  amount: number;
};

interface CategoryChartProps {
  categoryWise: CategoryReport[];
  totalAmount: number;
  period: "weekly" | "monthly" | "yearly";
}

export default function CategoryChart({
  categoryWise,
  totalAmount,
  period,
}: CategoryChartProps) {
  const periodLabel = {
    weekly: "this week",
    monthly: "this month",
    yearly: "this year",
  };

  /* ==========================================
     EMPTY STATE
  ========================================== */

  if (!categoryWise || categoryWise.length === 0) {
    return (
      <div className="overflow-hidden rounded-[28px] border border-[#292929] bg-[#111111] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">

        {/* Header */}

        <div className="border-b border-[#292929] bg-[#151515] px-6 py-6 md:px-7">
          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#D4AF37]">
              <FolderKanban size={21} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                Spending Analytics
              </p>

              <h2 className="mt-1 text-xl font-bold tracking-tight text-white">
                Category-wise Expense
              </h2>

              <p className="mt-1 text-xs text-[#858585]">
                See where your money is going.
              </p>
            </div>

          </div>
        </div>

        {/* Empty */}

        <div className="flex min-h-[320px] flex-col items-center justify-center px-6 text-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-[#D4AF37]/15 bg-[#D4AF37]/10 text-[#D4AF37]">
            <FolderKanban size={34} />
          </div>

          <h3 className="mt-6 text-lg font-bold text-white">
            No category data yet
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-[#777777]">
            Add some expenses to see your category-wise
            spending analysis.
          </p>

        </div>

      </div>
    );
  }

  /* ==========================================
     TOTAL
  ========================================== */

  const calculatedTotal = categoryWise.reduce(
    (total, item) =>
      total + Number(item.amount || 0),
    0
  );

  const finalTotal =
    totalAmount > 0
      ? totalAmount
      : calculatedTotal;

  /* ==========================================
     SORT
  ========================================== */

  const sortedCategories = [...categoryWise].sort(
    (a, b) =>
      Number(b.amount) - Number(a.amount)
  );

  const topCategory = sortedCategories[0];

  const topPercentage =
    finalTotal > 0
      ? (Number(topCategory.amount) /
          finalTotal) *
        100
      : 0;

  /* ==========================================
     ICON
  ========================================== */

  const getCategoryIcon = (index: number) => {
    if (index === 0)
      return <Flame size={18} />;

    if (index === 1)
      return <CreditCard size={18} />;

    if (index === 2)
      return <ShoppingBag size={18} />;

    return <Pin size={17} />;
  };

  /* ==========================================
     MAIN UI
  ========================================== */

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#292929] bg-[#111111] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="border-b border-[#292929] bg-[#151515] px-6 py-6 md:px-7">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          {/* Title */}

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.08)]">
              <FolderKanban size={21} />
            </div>

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
                Spending Analytics
              </p>

              <h2 className="mt-1 text-xl font-bold tracking-tight text-white">
                Category-wise Expense
              </h2>

              <p className="mt-1 text-xs text-[#777777]">
                Your spending by category for{" "}
                {periodLabel[period]}.
              </p>

            </div>

          </div>

          {/* Total */}

          <div className="rounded-2xl border border-[#2C2C2C] bg-[#0D0D0D] px-5 py-3">

            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#777777]">
              Total Spending
            </p>

            <p className="mt-1 text-xl font-bold text-[#D4AF37]">
              ₹
              {finalTotal.toLocaleString(
                "en-IN",
                {
                  maximumFractionDigits: 2,
                }
              )}
            </p>

          </div>

        </div>

      </div>

      {/* =================================================
          TOP CATEGORY HERO
      ================================================= */}

      <div className="p-6 md:p-7">

        <div className="relative overflow-hidden rounded-[24px] border border-[#2B2B2B] bg-[#080808] p-6 text-white shadow-[0_20px_50px_rgba(0,0,0,0.45)] md:p-7">

          {/* Gold Glow */}

          <div className="absolute -right-20 -top-24 h-60 w-60 rounded-full bg-[#D4AF37]/10 blur-3xl" />

          <div className="absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-[#D4AF37]/5 blur-3xl" />

          {/* Decorative Circle */}

          <div className="absolute right-10 top-8 h-20 w-20 rounded-full border border-[#D4AF37]/10" />

          <div className="relative">

            {/* Top */}

            <div className="flex items-start justify-between gap-5">

              <div className="min-w-0">

                <div className="flex items-center gap-2">

                  <span className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.8)]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
                    Top Category
                  </p>

                </div>

                <h3 className="mt-3 truncate text-2xl font-bold tracking-tight md:text-3xl">
                  {topCategory.category}
                </h3>

              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#D4AF37]">
                <Flame size={22} />
              </div>

            </div>

            {/* Bottom */}

            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">

              <div>

                <p className="text-xs text-[#666666]">
                  Amount spent
                </p>

                <p className="mt-1 text-3xl font-bold text-white">
                  ₹
                  {Number(
                    topCategory.amount
                  ).toLocaleString(
                    "en-IN",
                    {
                      maximumFractionDigits: 2,
                    }
                  )}
                </p>

              </div>

              <div className="sm:text-right">

                <div className="flex items-center gap-2 sm:justify-end">

                  <TrendingUp
                    size={16}
                    className="text-[#D4AF37]"
                  />

                  <span className="text-2xl font-bold text-[#D4AF37]">
                    {topPercentage.toFixed(1)}%
                  </span>

                </div>

                <p className="mt-1 text-xs text-[#666666]">
                  of total spending
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =================================================
          BREAKDOWN
      ================================================= */}

      <div className="px-6 pb-7 md:px-7">

        <div className="mb-5 flex items-center justify-between gap-4">

          <div>

            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
              Breakdown
            </p>

            <h3 className="mt-1 text-lg font-bold text-white">
              Spending by Category
            </h3>

            <p className="mt-1 text-xs text-[#707070]">
              Compare where your money is being spent.
            </p>

          </div>

          <div className="rounded-xl border border-[#D4AF37]/15 bg-[#D4AF37]/10 px-3 py-2">

            <span className="text-xs font-bold text-[#D4AF37]">
              {sortedCategories.length}{" "}
              {sortedCategories.length === 1
                ? "Category"
                : "Categories"}
            </span>

          </div>

        </div>

        {/* Category Cards */}

        <div className="space-y-3">

          {sortedCategories.map(
            (item, index) => {

              const amount =
                Number(item.amount) || 0;

              const percentage =
                finalTotal > 0
                  ? (amount /
                      finalTotal) *
                    100
                  : 0;

              return (
                <div
                  key={`${item.category}-${index}`}
                  className="group rounded-2xl border border-[#292929] bg-[#161616] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/30 hover:bg-[#191919] hover:shadow-[0_15px_35px_rgba(0,0,0,0.30)]"
                >

                  {/* Category Header */}

                  <div className="flex items-center justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-3">

                      {/* Icon */}

                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition ${
                          index === 0
                            ? "border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#D4AF37]"
                            : "border border-[#292929] bg-[#0F0F0F] text-[#777777]"
                        }`}
                      >
                        {getCategoryIcon(index)}
                      </div>

                      {/* Name */}

                      <div className="min-w-0">

                        <p className="truncate text-sm font-bold text-white">
                          {item.category}
                        </p>

                        <p className="mt-1 text-[11px] text-[#666666]">
                          {percentage.toFixed(1)}% of total
                        </p>

                      </div>

                    </div>

                    {/* Amount */}

                    <div className="flex items-center gap-2">

                      <p className="whitespace-nowrap text-sm font-bold text-white">
                        ₹
                        {amount.toLocaleString(
                          "en-IN",
                          {
                            maximumFractionDigits: 2,
                          }
                        )}
                      </p>

                      <ArrowUpRight
                        size={15}
                        className="text-[#444444] transition group-hover:text-[#D4AF37]"
                      />

                    </div>

                  </div>

                  {/* Progress */}

                  <div className="mt-4">

                    <div className="mb-2 flex items-center justify-between">

                      <span className="text-[10px] font-medium text-[#555555]">
                        Spending share
                      </span>

                      <span className="text-[10px] font-bold text-[#777777]">
                        {percentage.toFixed(1)}%
                      </span>

                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#292929]">

                      <div
                        className={`h-full rounded-full transition-all duration-700 ease-out ${
                          index === 0
                            ? "bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.25)]"
                            : "bg-[#555555] group-hover:bg-[#D4AF37]"
                        }`}
                        style={{
                          width: `${Math.min(
                            percentage,
                            100
                          )}%`,
                        }}
                      />

                    </div>

                  </div>

                </div>
              );
            }
          )}

        </div>

      </div>

      {/* =================================================
          FOOTER
      ================================================= */}

      <div className="border-t border-[#292929] bg-[#151515] px-6 py-5 md:px-7">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555555]">
              Total Categories
            </p>

            <p className="mt-1 text-sm font-bold text-white">
              {sortedCategories.length}{" "}
              {sortedCategories.length === 1
                ? "category"
                : "categories"}
            </p>

          </div>

          <div className="sm:text-right">

            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#555555]">
              Total Expense
            </p>

            <p className="mt-1 text-xl font-bold text-[#D4AF37]">
              ₹
              {finalTotal.toLocaleString(
                "en-IN",
                {
                  maximumFractionDigits: 2,
                }
              )}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}







