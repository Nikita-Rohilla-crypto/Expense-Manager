"use client";

type ReportPeriod = "weekly" | "monthly" | "yearly";

interface ReportSummaryProps {
  period: ReportPeriod;
  totalExpenses: number;
  totalAmount: number;
  todayExpense: number;
  monthlyExpense: number;
  averageExpense: number;
  highestExpense: number;
}

export default function ReportSummary({
  period,
  totalExpenses,
  totalAmount,
  todayExpense,
  monthlyExpense,
  averageExpense,
  highestExpense,
}: ReportSummaryProps) {
  const periodLabel = {
    weekly: "Weekly",
    monthly: "Monthly",
    yearly: "Yearly",
  };

  const currentPeriod = periodLabel[period];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {/* ========================================= */}
      {/* TOTAL EXPENSE */}
      {/* ========================================= */}

      <div className="bg-blue-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium">
              {currentPeriod} Expense
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{totalAmount.toFixed(2)}
            </h2>

            <p className="text-blue-100 text-sm mt-2">
              Total spending
            </p>
          </div>

          <div className="bg-white/20 rounded-full p-3 text-2xl">
            💰
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* TRANSACTIONS */}
      {/* ========================================= */}

      <div className="bg-indigo-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-indigo-100 text-sm font-medium">
              Total Transactions
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {totalExpenses}
            </h2>

            <p className="text-indigo-100 text-sm mt-2">
              {currentPeriod} transactions
            </p>
          </div>

          <div className="bg-white/20 rounded-full p-3 text-2xl">
            🧾
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* AVERAGE EXPENSE */}
      {/* ========================================= */}

      <div className="bg-orange-500 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-orange-100 text-sm font-medium">
              Average Expense
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{averageExpense.toFixed(2)}
            </h2>

            <p className="text-orange-100 text-sm mt-2">
              Per transaction
            </p>
          </div>

          <div className="bg-white/20 rounded-full p-3 text-2xl">
            📊
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* HIGHEST EXPENSE */}
      {/* ========================================= */}

      <div className="bg-red-500 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-red-100 text-sm font-medium">
              Highest Expense
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{highestExpense.toFixed(2)}
            </h2>

            <p className="text-red-100 text-sm mt-2">
              Maximum spending
            </p>
          </div>

          <div className="bg-white/20 rounded-full p-3 text-2xl">
            🔥
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* TODAY'S EXPENSE */}
      {/* ========================================= */}

      <div className="bg-green-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm font-medium">
              Today&apos;s Expense
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{todayExpense.toFixed(2)}
            </h2>

            <p className="text-green-100 text-sm mt-2">
              Spending today
            </p>
          </div>

          <div className="bg-white/20 rounded-full p-3 text-2xl">
            📅
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* MONTHLY EXPENSE */}
      {/* ========================================= */}

      <div className="bg-purple-600 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm font-medium">
              This Month
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{monthlyExpense.toFixed(2)}
            </h2>

            <p className="text-purple-100 text-sm mt-2">
              Current month spending
            </p>
          </div>

          <div className="bg-white/20 rounded-full p-3 text-2xl">
            🗓️
          </div>
        </div>
      </div>

    </div>
  );
}