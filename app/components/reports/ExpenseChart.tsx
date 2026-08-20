"use client";

import { useMemo } from "react";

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

      grouped[label] = (grouped[label] || 0) + Number(expense.amount);
    });

    return Object.entries(grouped).map(([label, amount]) => ({
      label,
      amount,
    }));
  }, [expenses, period]);

  const maxAmount =
    chartData.length > 0
      ? Math.max(...chartData.map((item) => item.amount))
      : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900">
          Expense Overview
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Your spending trend for this {period} period.
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="flex min-h-[280px] items-center justify-center">
          <p className="text-sm text-slate-500">
            No expense data available for this period.
          </p>
        </div>
      ) : (
        <div className="flex min-h-[280px] items-end gap-3 overflow-x-auto pb-2">
          {chartData.map((item, index) => {
            const height =
              maxAmount > 0
                ? Math.max((item.amount / maxAmount) * 220, 10)
                : 10;

            return (
              <div
                key={`${item.label}-${index}`}
                className="flex min-w-[50px] flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs font-semibold text-slate-600">
                  ₹{item.amount.toLocaleString("en-IN")}
                </span>

                <div
                  className="w-full max-w-[42px] rounded-t-xl bg-blue-600 transition-all duration-300 hover:bg-blue-700"
                  style={{
                    height: `${height}px`,
                  }}
                  title={`₹${item.amount.toLocaleString("en-IN")}`}
                />

                <span className="text-xs font-medium text-slate-500">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

