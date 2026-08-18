"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type CategoryReport = {
  category: string;
  amount: number;
};

type PaymentReport = {
  paymentMethod: string;
  amount: number;
};

type ReportData = {
  totalExpenses: number;
  totalAmount: number;
  todayExpense: number;
  monthlyExpense: number;
  averageExpense: number;
  highestExpense: number;
  categoryWise: CategoryReport[];
  paymentMethodWise: PaymentReport[];
};

export default function ReportsPage() {
  const [report, setReport] = useState<ReportData>({
    totalExpenses: 0,
    totalAmount: 0,
    todayExpense: 0,
    monthlyExpense: 0,
    averageExpense: 0,
    highestExpense: 0,
    categoryWise: [],
    paymentMethodWise: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getReports = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/reports", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to load reports");
        return;
      }

      setReport(data.report);
    } catch (error) {
      console.error("Reports Error:", error);
      setError("Something went wrong while loading reports.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReports();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-md">
          <p className="text-xl font-semibold text-gray-700">
            Loading Reports...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-3">
            Unable to Load Reports
          </h1>

          <p className="text-gray-600 mb-6">{error}</p>

          <button
            onClick={getReports}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      {/* ================= HEADER ================= */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#2E2910]">
              Expense Reports 📊
            </h1>

            <p className="text-gray-600 mt-2">
              Analyze your spending and understand where your money goes.
            </p>
          </div>

          <div className="flex gap-3">
            <Link href="/dashboard">
              <button className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-3 rounded-lg font-semibold transition">
                ← Dashboard
              </button>
            </Link>

            <Link href="/pages/expenses/add-expense">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition">
                ➕ Add Expense
              </button>
            </Link>
          </div>
        </div>

        {/* ================= SUMMARY CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Total Expense */}
          <div className="bg-blue-600 text-white rounded-xl p-6 shadow-lg">
            <p className="text-blue-100 text-sm font-medium">
              Total Expense
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{report.totalAmount.toFixed(2)}
            </h2>

            <p className="mt-2 text-blue-100">
              {report.totalExpenses} Transactions
            </p>
          </div>

          {/* Today's Expense */}
          <div className="bg-green-600 text-white rounded-xl p-6 shadow-lg">
            <p className="text-green-100 text-sm font-medium">
              Today's Expense
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{report.todayExpense.toFixed(2)}
            </h2>
          </div>

          {/* Monthly Expense */}
          <div className="bg-purple-600 text-white rounded-xl p-6 shadow-lg">
            <p className="text-purple-100 text-sm font-medium">
              This Month
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{report.monthlyExpense.toFixed(2)}
            </h2>
          </div>

          {/* Average */}
          <div className="bg-orange-500 text-white rounded-xl p-6 shadow-lg">
            <p className="text-orange-100 text-sm font-medium">
              Average Expense
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{report.averageExpense.toFixed(2)}
            </h2>

            <p className="mt-2 text-orange-100">
              Per Transaction
            </p>
          </div>

          {/* Highest */}
          <div className="bg-red-500 text-white rounded-xl p-6 shadow-lg">
            <p className="text-red-100 text-sm font-medium">
              Highest Expense
            </p>

            <h2 className="text-3xl font-bold mt-2">
              ₹{report.highestExpense.toFixed(2)}
            </h2>

            <p className="mt-2 text-red-100">
              Maximum spending
            </p>
          </div>

          {/* Transaction Count */}
          <div className="bg-indigo-600 text-white rounded-xl p-6 shadow-lg">
            <p className="text-indigo-100 text-sm font-medium">
              Total Transactions
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {report.totalExpenses}
            </h2>

            <p className="mt-2 text-indigo-100">
              All recorded expenses
            </p>
          </div>
        </div>

        {/* ================= CATEGORY REPORT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-[#2E2910]">
                  Category-wise Expense
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  See how much you spend in each category.
                </p>
              </div>
            </div>

            {report.categoryWise.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-500">
                  No category data available.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {report.categoryWise.map((item, index) => {
                  const percentage =
                    report.totalAmount > 0
                      ? (item.amount / report.totalAmount) * 100
                      : 0;

                  return (
                    <div key={index}>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-700">
                          {item.category}
                        </span>

                        <span className="font-semibold text-gray-800">
                          ₹{item.amount.toFixed(2)}
                        </span>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-blue-600 h-3 rounded-full transition-all"
                          style={{
                            width: `${Math.min(percentage, 100)}%`,
                          }}
                        ></div>
                      </div>

                      <p className="text-sm text-gray-500 mt-1">
                        {percentage.toFixed(1)}% of total expense
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ================= PAYMENT METHOD ================= */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-[#2E2910]">
              Payment Method
            </h2>

            <p className="text-gray-500 text-sm mt-1 mb-6">
              Understand which payment methods you use most.
            </p>

            {report.paymentMethodWise.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-500">
                  No payment method data available.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {report.paymentMethodWise.map((item, index) => {
                  const percentage =
                    report.totalAmount > 0
                      ? (item.amount / report.totalAmount) * 100
                      : 0;

                  return (
                    <div
                      key={index}
                      className="border rounded-lg p-4"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-700">
                          {item.paymentMethod}
                        </span>

                        <span className="font-bold text-gray-800">
                          ₹{item.amount.toFixed(2)}
                        </span>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                        <div
                          className="bg-purple-600 h-2 rounded-full"
                          style={{
                            width: `${Math.min(percentage, 100)}%`,
                          }}
                        ></div>
                      </div>

                      <p className="text-sm text-gray-500 mt-2">
                        {percentage.toFixed(1)}%
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* ================= QUICK ACTIONS ================= */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
          <h2 className="text-2xl font-bold text-[#2E2910] mb-5">
            More Reports
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/reports/monthly">
              <div className="border border-gray-200 rounded-xl p-5 hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                <h3 className="text-lg font-bold text-gray-800">
                  📅 Monthly Report
                </h3>

                <p className="text-gray-500 mt-1">
                  Check your expenses month by month.
                </p>
              </div>
            </Link>

            <Link href="/reports/category">
              <div className="border border-gray-200 rounded-xl p-5 hover:bg-gray-50 hover:shadow-md transition cursor-pointer">
                <h3 className="text-lg font-bold text-gray-800">
                  📂 Category Report
                </h3>

                <p className="text-gray-500 mt-1">
                  Analyze spending category by category.
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        <div className="text-center text-gray-500 mt-8 pb-5">
          <p>
            Expense Manager • Reports & Analytics
          </p>
        </div>
      </div>
    </div>
  );
}