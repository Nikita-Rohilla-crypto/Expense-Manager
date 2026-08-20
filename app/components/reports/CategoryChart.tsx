"use client";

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
  // ==========================================
  // PERIOD LABEL
  // ==========================================

  const periodLabel = {
    weekly: "this week",
    monthly: "this month",
    yearly: "this year",
  };

  // ==========================================
  // EMPTY STATE
  // ==========================================

  if (!categoryWise || categoryWise.length === 0) {
    return (
      <div className="overflow-hidden rounded-[24px] border border-[#DDD8EA] bg-[#FAF9FD] shadow-[0_10px_35px_rgba(38,31,70,0.06)]">

        {/* Header */}

        <div className="border-b border-[#E4E0ED] bg-[#ECE8F5] px-6 py-6">

          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5B3FA8] text-lg text-white shadow-md">
              📂
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#29243D]">
                Category-wise Expense
              </h2>

              <p className="mt-1 text-xs text-[#777286]">
                See where your money is going.
              </p>
            </div>

          </div>

        </div>

        {/* Empty State */}

        <div className="flex min-h-[300px] flex-col items-center justify-center px-6 text-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#ECE8F5] text-4xl">
            📂
          </div>

          <h3 className="mt-5 text-lg font-bold text-[#302B43]">
            No category data available
          </h3>

          <p className="mt-2 max-w-md text-sm leading-6 text-[#858091]">
            Add some expenses to see your
            category-wise spending analysis.
          </p>

        </div>

      </div>
    );
  }

  // ==========================================
  // TOTAL CATEGORY AMOUNT
  // ==========================================

  const calculatedTotal = categoryWise.reduce(
    (total, item) =>
      total + Number(item.amount || 0),
    0
  );

  const finalTotal =
    totalAmount > 0
      ? totalAmount
      : calculatedTotal;

  // ==========================================
  // TOP CATEGORY
  // ==========================================

  const topCategory = categoryWise[0];

  // ==========================================
  // TOP CATEGORY PERCENTAGE
  // ==========================================

  const topPercentage =
    finalTotal > 0
      ? (Number(topCategory.amount) /
          finalTotal) *
        100
      : 0;

  // ==========================================
  // CATEGORY ICON
  // ==========================================

  const getCategoryIcon = (index: number) => {
    if (index === 0) return "🔥";
    if (index === 1) return "💳";
    if (index === 2) return "🛍️";
    return "📌";
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#DDD8EA] bg-[#FAF9FD] shadow-[0_10px_35px_rgba(38,31,70,0.06)]">

      {/* =================================================
          HEADER
      ================================================== */}

      <div className="border-b border-[#E4E0ED] bg-[#ECE8F5] px-6 py-6">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          {/* Title */}

          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5B3FA8] text-lg text-white shadow-md shadow-[#5B3FA8]/20">
              📂
            </div>

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A70A2]">
                Spending Analytics
              </p>

              <h2 className="mt-1 text-xl font-bold text-[#29243D]">
                Category-wise Expense
              </h2>

              <p className="mt-1 text-xs text-[#777286]">
                Your spending by category for{" "}
                {periodLabel[period]}.
              </p>

            </div>

          </div>

          {/* Total */}

          <div className="rounded-2xl border border-[#D8D1E5] bg-[#FAF9FD] px-5 py-3 shadow-sm">

            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#858091]">
              Total Spending
            </p>

            <p className="mt-1 text-xl font-bold text-[#5B3FA8]">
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
          TOP CATEGORY
      ================================================== */}

      <div className="p-6">

        <div className="relative overflow-hidden rounded-2xl bg-[#182848] p-5 text-white shadow-[0_10px_30px_rgba(24,40,72,0.15)]">

          {/* Decorative Circle */}

          <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[#5B3FA8]/30 blur-xl" />

          <div className="absolute -bottom-12 left-1/3 h-24 w-24 rounded-full bg-[#7562B8]/20 blur-xl" />

          <div className="relative">

            <div className="flex items-center justify-between gap-4">

              <div className="min-w-0">

                <p className="text-xs font-medium text-[#C9C0E4]">
                  Highest Spending Category
                </p>

                <h3 className="mt-2 truncate text-xl font-bold">
                  {topCategory.category}
                </h3>

              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-xl backdrop-blur-sm">
                🔥
              </div>

            </div>

            <div className="mt-5 flex items-end justify-between gap-4">

              <div>

                <p className="text-xs text-[#D9D5E7]">
                  Amount spent
                </p>

                <p className="mt-1 text-2xl font-bold">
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

              <div className="text-right">

                <p className="text-2xl font-bold">
                  {topPercentage.toFixed(1)}%
                </p>

                <p className="text-[11px] text-[#D9D5E7]">
                  of total spending
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =================================================
          CATEGORY LIST
      ================================================== */}

      <div className="px-6 pb-6">

        <div className="mb-5 flex items-center justify-between">

          <div>

            <h3 className="text-sm font-bold text-[#302B43]">
              Spending Breakdown
            </h3>

            <p className="mt-1 text-xs text-[#858091]">
              Compare your expenses by category
            </p>

          </div>

          <div className="rounded-lg bg-[#ECE8F5] px-3 py-1.5">

            <span className="text-xs font-bold text-[#5B3FA8]">
              {categoryWise.length}{" "}
              {categoryWise.length === 1
                ? "Category"
                : "Categories"}
            </span>

          </div>

        </div>

        <div className="space-y-5">

          {categoryWise.map(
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
                  className="group rounded-2xl border border-[#E2DDEB] bg-[#F5F3F9] p-4 transition duration-300 hover:-translate-y-[1px] hover:border-[#CFC7E0] hover:bg-[#F1EFF7] hover:shadow-md"
                >

                  {/* Category Header */}

                  <div className="flex items-center justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-3">

                      {/* Icon */}

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECE8F5] text-lg shadow-sm">
                        {getCategoryIcon(index)}
                      </div>

                      {/* Name */}

                      <div className="min-w-0">

                        <p className="truncate text-sm font-bold text-[#302B43]">
                          {item.category}
                        </p>

                        <p className="mt-1 text-[11px] text-[#858091]">
                          {percentage.toFixed(1)}% of total
                        </p>

                      </div>

                    </div>

                    {/* Amount */}

                    <p className="whitespace-nowrap text-sm font-bold text-[#5B3FA8]">
                      ₹
                      {amount.toLocaleString(
                        "en-IN",
                        {
                          maximumFractionDigits: 2,
                        }
                      )}
                    </p>

                  </div>

                  {/* Progress */}

                  <div className="mt-4">

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#DCD7E7]">

                      <div
                        className="h-full rounded-full bg-[#5B3FA8] transition-all duration-700 ease-out group-hover:bg-[#4C3292]"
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
      ================================================== */}

      <div className="border-t border-[#E4E0ED] bg-[#ECE8F5] px-6 py-5">

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <p className="text-xs text-[#858091]">
              Total Categories
            </p>

            <p className="text-sm font-bold text-[#514B63]">
              {categoryWise.length}{" "}
              {categoryWise.length === 1
                ? "category"
                : "categories"}
            </p>

          </div>

          <div className="text-left sm:text-right">

            <p className="text-xs text-[#858091]">
              Total Expense
            </p>

            <p className="text-lg font-bold text-[#5B3FA8]">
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


