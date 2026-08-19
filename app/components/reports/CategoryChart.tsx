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
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#2E2910]">
            Category-wise Expense
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            See where your money is going.
          </p>
        </div>

        <div className="min-h-[280px] flex flex-col items-center justify-center text-center">
          <div className="text-5xl mb-4">
            📂
          </div>

          <h3 className="text-lg font-semibold text-gray-700">
            No category data available
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            Add some expenses to see category-wise spending.
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // TOTAL CATEGORY AMOUNT
  // ==========================================

  const calculatedTotal = categoryWise.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );

  const finalTotal =
    totalAmount > 0 ? totalAmount : calculatedTotal;

  // ==========================================
  // TOP CATEGORY
  // ==========================================

  const topCategory = categoryWise[0];

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      {/* ====================================== */}
      {/* HEADER */}
      {/* ====================================== */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#2E2910]">
            Category-wise Expense
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Your spending by category for {periodLabel[period]}.
          </p>
        </div>

        <div className="bg-blue-50 px-4 py-2 rounded-lg">
          <p className="text-xs text-blue-600 font-medium">
            Total
          </p>

          <p className="text-lg font-bold text-blue-800">
            ₹{finalTotal.toFixed(2)}
          </p>
        </div>
      </div>

      {/* ====================================== */}
      {/* TOP CATEGORY */}
      {/* ====================================== */}

      <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-500">
              Highest Spending Category
            </p>

            <h3 className="text-lg font-bold text-gray-800 mt-1">
              {topCategory.category}
            </h3>
          </div>

          <div className="text-right">
            <p className="text-lg font-bold text-blue-600">
              ₹{Number(topCategory.amount).toFixed(2)}
            </p>

            <p className="text-xs text-gray-500">
              {finalTotal > 0
                ? (
                    (Number(topCategory.amount) /
                      finalTotal) *
                    100
                  ).toFixed(1)
                : "0.0"}
              %
            </p>
          </div>
        </div>
      </div>

      {/* ====================================== */}
      {/* CATEGORY LIST */}
      {/* ====================================== */}

      <div className="space-y-5">
        {categoryWise.map((item, index) => {
          const amount = Number(item.amount) || 0;

          const percentage =
            finalTotal > 0
              ? (amount / finalTotal) * 100
              : 0;

          return (
            <div
              key={`${item.category}-${index}`}
              className="group"
            >
              {/* Category Name + Amount */}

              <div className="flex items-center justify-between gap-4 mb-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-lg shrink-0">
                    {index === 0
                      ? "🔥"
                      : index === 1
                      ? "💳"
                      : index === 2
                      ? "🛍️"
                      : "📌"}
                  </div>

                  <div className="min-w-0">
                    <p className="font-semibold text-gray-700 truncate">
                      {item.category}
                    </p>

                    <p className="text-xs text-gray-400">
                      {percentage.toFixed(1)}% of total
                    </p>
                  </div>
                </div>

                <p className="font-bold text-gray-800 whitespace-nowrap">
                  ₹{amount.toFixed(2)}
                </p>
              </div>

              {/* Progress Bar */}

              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all duration-500 group-hover:bg-blue-700"
                  style={{
                    width: `${Math.min(percentage, 100)}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* ====================================== */}
      {/* FOOTER */}
      {/* ====================================== */}

      <div className="border-t border-gray-100 mt-6 pt-5 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          {categoryWise.length}{" "}
          {categoryWise.length === 1
            ? "category"
            : "categories"}
        </p>

        <p className="text-sm font-semibold text-gray-700">
          ₹{finalTotal.toFixed(2)} Total
        </p>
      </div>
    </div>
  );
}