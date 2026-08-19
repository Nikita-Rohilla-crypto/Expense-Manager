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
  // ==========================================
  // PREPARE CHART DATA
  // ==========================================

  const chartData = useMemo<ChartItem[]>(() => {
    const now = new Date();

    // ==========================================
    // WEEKLY DATA
    // ==========================================

    if (period === "weekly") {
      const days = [
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
        "Sun",
      ];

      const result: ChartItem[] = days.map((day) => ({
        label: day,
        amount: 0,
      }));

      expenses.forEach((expense) => {
        const date = new Date(expense.date);

        const day = date.getDay();

        // Sunday = 0
        // Monday = 1
        const index = day === 0 ? 6 : day - 1;

        if (index >= 0 && index < 7) {
          result[index].amount += Number(expense.amount) || 0;
        }
      });

      return result;
    }

    // ==========================================
    // YEARLY DATA
    // ==========================================

    if (period === "yearly") {
      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      const result: ChartItem[] = months.map((month) => ({
        label: month,
        amount: 0,
      }));

      expenses.forEach((expense) => {
        const date = new Date(expense.date);

        if (date.getFullYear() === now.getFullYear()) {
          const month = date.getMonth();

          result[month].amount +=
            Number(expense.amount) || 0;
        }
      });

      return result;
    }

    // ==========================================
    // MONTHLY DATA
    // ==========================================

    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    const daysInMonth = new Date(
      currentYear,
      currentMonth + 1,
      0
    ).getDate();

    const result: ChartItem[] = Array.from(
      { length: daysInMonth },
      (_, index) => ({
        label: `${index + 1}`,
        amount: 0,
      })
    );

    expenses.forEach((expense) => {
      const date = new Date(expense.date);

      if (
        date.getFullYear() === currentYear &&
        date.getMonth() === currentMonth
      ) {
        const day = date.getDate();

        result[day - 1].amount +=
          Number(expense.amount) || 0;
      }
    });

    return result;
  }, [period, expenses]);

  // ==========================================
  // MAXIMUM VALUE
  // ==========================================

  const maxAmount = Math.max(
    ...chartData.map((item) => item.amount),
    0
  );

  // ==========================================
  // TOTAL
  // ==========================================

  const totalAmount = chartData.reduce(
    (total, item) => total + item.amount,
    0
  );

  // ==========================================
  // EMPTY STATE
  // ==========================================

  if (expenses.length === 0 || totalAmount === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#2E2910]">
            Expense Overview
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            {period === "weekly"
              ? "Your expenses for this week."
              : period === "monthly"
              ? "Your expenses for this month."
              : "Your expenses for this year."}
          </p>
        </div>

        <div className="h-72 flex flex-col items-center justify-center text-center">
          <div className="text-5xl mb-4">
            📊
          </div>

          <h3 className="text-lg font-semibold text-gray-700">
            No expense data available
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            Add some expenses to see your spending chart.
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // CHART
  // ==========================================

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      {/* ====================================== */}
      {/* HEADER */}
      {/* ====================================== */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-[#2E2910]">
            Expense Overview
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            {period === "weekly"
              ? "Daily spending for this week"
              : period === "monthly"
              ? "Daily spending for this month"
              : "Monthly spending for this year"}
          </p>
        </div>

        <div className="bg-blue-50 px-4 py-2 rounded-lg">
          <p className="text-xs text-blue-600 font-medium">
            Total
          </p>

          <p className="text-lg font-bold text-blue-800">
            ₹{totalAmount.toFixed(2)}
          </p>
        </div>
      </div>

      {/* ====================================== */}
      {/* CHART AREA */}
      {/* ====================================== */}

      <div className="relative w-full">

        {/* Y AXIS */}
        <div className="flex h-72">

          <div className="w-16 flex flex-col justify-between text-xs text-gray-400 pb-8">
            <span>
              ₹{maxAmount.toFixed(0)}
            </span>

            <span>
              ₹{(maxAmount * 0.75).toFixed(0)}
            </span>

            <span>
              ₹{(maxAmount * 0.5).toFixed(0)}
            </span>

            <span>
              ₹{(maxAmount * 0.25).toFixed(0)}
            </span>

            <span>
              ₹0
            </span>
          </div>

          {/* CHART */}
          <div className="flex-1 relative">

            {/* GRID LINES */}

            <div className="absolute inset-0 flex flex-col justify-between pb-8 pointer-events-none">
              <div className="border-t border-gray-200 w-full" />
              <div className="border-t border-gray-200 w-full" />
              <div className="border-t border-gray-200 w-full" />
              <div className="border-t border-gray-200 w-full" />
              <div className="border-t border-gray-300 w-full" />
            </div>

            {/* BARS */}

            <div className="absolute inset-0 flex items-end gap-1 sm:gap-2 pb-8 overflow-x-auto">

              {chartData.map((item, index) => {
                const height =
                  maxAmount > 0
                    ? (item.amount / maxAmount) * 100
                    : 0;

                return (
                  <div
                    key={`${item.label}-${index}`}
                    className="flex-1 min-w-[20px] h-full flex flex-col justify-end items-center group"
                  >
                    {/* VALUE */}

                    {item.amount > 0 && (
                      <div className="mb-1 opacity-0 group-hover:opacity-100 transition text-xs font-semibold text-gray-700 whitespace-nowrap">
                        ₹{item.amount.toFixed(0)}
                      </div>
                    )}

                    {/* BAR */}

                    <div
                      className="w-full max-w-[42px] bg-blue-600 rounded-t-md hover:bg-blue-700 transition-all duration-300"
                      style={{
                        height: `${Math.max(height, 2)}%`,
                      }}
                      title={`${item.label}: ₹${item.amount.toFixed(
                        2
                      )}`}
                    />
                  </div>
                );
              })}
            </div>

            {/* X AXIS */}

            <div className="absolute bottom-0 left-0 right-0 flex gap-1 sm:gap-2">
              {chartData.map((item, index) => (
                <div
                  key={`${item.label}-label-${index}`}
                  className="flex-1 min-w-[20px] text-center"
                >
                  <span className="text-xs text-gray-500">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ====================================== */}
      {/* FOOTER */}
      {/* ====================================== */}

      <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row sm:justify-between gap-2">
        <p className="text-sm text-gray-500">
          {period === "weekly"
            ? "Showing Monday to Sunday"
            : period === "monthly"
            ? "Showing all days of the current month"
            : "Showing January to December"}
        </p>

        <p className="text-sm font-semibold text-gray-700">
          {chartData.length}{" "}
          {period === "yearly" ? "months" : "days"}
        </p>
      </div>
    </div>
  );
}