"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import ReportFilter from "@/app/components/reports/ReportFilter";
import ReportSummary from "@/app/components/reports/ReportSummary";
import ExpenseChart from "@/app/components/reports/ExpenseChart";
import CategoryChart from "@/app/components/reports/CategoryChart";
type ReportPeriod = "weekly" | "monthly" | "yearly";

type CategoryReport = {
  category: string;
  amount: number;
};

type PaymentReport = {
  paymentMethod: string;
  amount: number;
};

type ExpenseForChart = {
  amount: number;
  date: string;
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

  // ExpenseChart ke liye
  expenses: ExpenseForChart[];
};

const emptyReport: ReportData = {
  totalExpenses: 0,
  totalAmount: 0,
  todayExpense: 0,
  monthlyExpense: 0,
  averageExpense: 0,
  highestExpense: 0,
  categoryWise: [],
  paymentMethodWise: [],
  expenses: [],
};

export default function ReportsPage() {
  // =====================================================
  // SELECTED REPORT PERIOD
  // =====================================================

  const [selectedPeriod, setSelectedPeriod] =
    useState<ReportPeriod>("monthly");

  // =====================================================
  // REPORT DATA
  // =====================================================

  const [report, setReport] =
    useState<ReportData>(emptyReport);

  // =====================================================
  // LOADING / ERROR
  // =====================================================

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // PERIOD LABEL
  // =====================================================

  const periodLabel: Record<
    ReportPeriod,
    string
  > = {
    weekly: "Weekly",
    monthly: "Monthly",
    yearly: "Yearly",
  };

  // =====================================================
  // GET REPORTS
  // =====================================================

  const getReports = async (
    period: ReportPeriod = selectedPeriod
  ) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `/api/reports?type=${period}`,
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Failed to load reports."
        );

        return;
      }

      if (!data.report) {
        setError(
          "Report data is not available."
        );

        return;
      }

      // =================================================
      // SET REPORT DATA
      // =================================================

      setReport({
        totalExpenses:
          Number(
            data.report.totalExpenses
          ) || 0,

        totalAmount:
          Number(
            data.report.totalAmount
          ) || 0,

        todayExpense:
          Number(
            data.report.todayExpense
          ) || 0,

        monthlyExpense:
          Number(
            data.report.monthlyExpense
          ) || 0,

        averageExpense:
          Number(
            data.report.averageExpense
          ) || 0,

        highestExpense:
          Number(
            data.report.highestExpense
          ) || 0,

        categoryWise:
          Array.isArray(
            data.report.categoryWise
          )
            ? data.report.categoryWise
            : [],

        paymentMethodWise:
          Array.isArray(
            data.report.paymentMethodWise
          )
            ? data.report.paymentMethodWise
            : [],

        // ExpenseChart ke liye
        expenses:
          Array.isArray(
            data.report.expenses
          )
            ? data.report.expenses
            : [],
      });
    } catch (error) {
      console.error(
        "Reports Error:",
        error
      );

      setError(
        "Something went wrong while loading reports."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // INITIAL REPORT
  // =====================================================

  useEffect(() => {
    getReports("monthly");
  }, []);

  // =====================================================
  // FILTER CHANGE
  // =====================================================

  const handlePeriodChange = (
    period: ReportPeriod
  ) => {
    setSelectedPeriod(period);
    getReports(period);
  };

  // =====================================================
  // LOADING SCREEN
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">

          <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>

          <p className="text-xl font-semibold text-gray-700">
            Loading{" "}
            {periodLabel[selectedPeriod]}{" "}
            Reports...
          </p>

          <p className="text-sm text-gray-500 mt-2">
            Please wait while we analyze
            your expenses.
          </p>

        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR SCREEN
  // =====================================================

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-6 md:p-8">

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">

          <div className="text-5xl mb-4">
            ⚠️
          </div>

          <h1 className="text-2xl font-bold text-red-600 mb-3">
            Unable to Load Reports
          </h1>

          <p className="text-gray-600 mb-6">
            {error}
          </p>

          <button
            onClick={() =>
              getReports(selectedPeriod)
            }
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Try Again
          </button>

        </div>
      </div>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      <div className="max-w-7xl mx-auto">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#2E2910]">
              Expense Reports 📊
            </h1>

            <p className="text-gray-600 mt-2">
              Analyze your spending and
              understand where your money goes.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <Link href="/pages/dashboard">
              <button
                type="button"
                className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-3 rounded-lg font-semibold transition"
              >
                ← Dashboard
              </button>
            </Link>

            <Link href="/pages/expenses/add-expense">
              <button
                type="button"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition"
              >
                ➕ Add Expense
              </button>
            </Link>

          </div>
        </div>

        {/* ================================================= */}
        {/* REPORT FILTER */}
        {/* ================================================= */}

        <div className="bg-white rounded-2xl shadow-lg p-5 md:p-6 mb-8">

          <ReportFilter
            selectedPeriod={selectedPeriod}
            onPeriodChange={handlePeriodChange}
          />

        </div>

        {/* ================================================= */}
        {/* ACTIVE REPORT INFO */}
        {/* ================================================= */}

        <div className="mb-8">

          <div className="bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4">

            <p className="text-sm text-blue-600 font-medium">
              Currently Viewing
            </p>

            <h2 className="text-2xl font-bold text-blue-900 mt-1">
              {periodLabel[selectedPeriod]}{" "}
              Expense Report
            </h2>

            <p className="text-sm text-blue-700 mt-1">
              Showing your{" "}
              {selectedPeriod} spending
              summary.
            </p>

          </div>

        </div>

        {/* ================================================= */}
        {/* REPORT SUMMARY */}
        {/* ================================================= */}

        <ReportSummary
          period={selectedPeriod}
          totalExpenses={
            report.totalExpenses
          }
          totalAmount={
            report.totalAmount
          }
          todayExpense={
            report.todayExpense
          }
          monthlyExpense={
            report.monthlyExpense
          }
          averageExpense={
            report.averageExpense
          }
          highestExpense={
            report.highestExpense
          }
        />

        {/* ================================================= */}
        {/* EXPENSE CHART */}
        {/* ================================================= */}

        <div className="mt-8">

          <ExpenseChart
            period={selectedPeriod}
            expenses={report.expenses}
          />

        </div>

        {/* ================================================= */}
        {/* CATEGORY CHART */}
        {/* ================================================= */}

        <div className="mt-8">

          <CategoryChart
            categoryWise={
              report.categoryWise
            }
            totalAmount={
              report.totalAmount
            }
            period={selectedPeriod}
          />

        </div>

        {/* ================================================= */}
        {/* PAYMENT METHOD */}
        {/* ================================================= */}

        <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">

          <div className="mb-6">

            <h2 className="text-2xl font-bold text-[#2E2910]">
              Payment Method
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Understand which payment
              methods you use most.
            </p>

          </div>

          {report.paymentMethodWise
            .length === 0 ? (

            <div className="text-center py-10">

              <div className="text-4xl mb-3">
                💳
              </div>

              <p className="text-gray-500">
                No payment method data
                available.
              </p>

            </div>

          ) : (

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {report.paymentMethodWise.map(
                (item, index) => {

                  const amount =
                    Number(item.amount) || 0;

                  const percentage =
                    report.totalAmount > 0
                      ? (amount /
                          report.totalAmount) *
                        100
                      : 0;

                  return (
                    <div
                      key={`${item.paymentMethod}-${index}`}
                      className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
                    >

                      <div className="flex justify-between items-center gap-4">

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                            💳
                          </div>

                          <div>
                            <p className="font-semibold text-gray-700">
                              {item.paymentMethod}
                            </p>

                            <p className="text-xs text-gray-500">
                              {percentage.toFixed(
                                1
                              )}
                              % of total
                            </p>
                          </div>

                        </div>

                        <p className="font-bold text-gray-800">
                          ₹{amount.toFixed(2)}
                        </p>

                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-2 mt-4 overflow-hidden">

                        <div
                          className="bg-purple-600 h-2 rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.min(
                              percentage,
                              100
                            )}%`,
                          }}
                        />

                      </div>

                    </div>
                  );
                }
              )}

            </div>
          )}

        </div>

        {/* ================================================= */}
        {/* REPORT INSIGHTS */}
        {/* ================================================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

          {/* Highest Category */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-11 h-11 bg-orange-50 rounded-xl flex items-center justify-center text-xl">
                🔥
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  Top Spending Category
                </h3>

                <p className="text-sm text-gray-500">
                  Your highest spending category
                </p>
              </div>

            </div>

            {report.categoryWise.length >
            0 ? (

              <div className="flex justify-between items-center">

                <span className="font-semibold text-gray-700">
                  {
                    report.categoryWise[0]
                      .category
                  }
                </span>

                <span className="font-bold text-blue-600">
                  ₹
                  {Number(
                    report.categoryWise[0]
                      .amount
                  ).toFixed(2)}
                </span>

              </div>

            ) : (

              <p className="text-gray-500 text-sm">
                No category data available.
              </p>

            )}

          </div>

          {/* Highest Expense */}

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center text-xl">
                💸
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  Highest Expense
                </h3>

                <p className="text-sm text-gray-500">
                  Maximum spending in this report
                </p>
              </div>

            </div>

            <div className="flex justify-between items-center">

              <span className="font-semibold text-gray-700">
                Maximum Amount
              </span>

              <span className="font-bold text-red-600">
                ₹
                {report.highestExpense.toFixed(
                  2
                )}
              </span>

            </div>

          </div>

        </div>

        {/* ================================================= */}
        {/* QUICK ACTIONS */}
        {/* ================================================= */}

        <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">

          <h2 className="text-2xl font-bold text-[#2E2910] mb-5">
            Quick Report Actions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            {/* Weekly */}

            <button
              type="button"
              onClick={() =>
                handlePeriodChange("weekly")
              }
              className={`text-left border rounded-xl p-5 transition ${
                selectedPeriod === "weekly"
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:bg-gray-50 hover:shadow-md"
              }`}
            >

              <h3 className="text-lg font-bold text-gray-800">
                📅 Weekly
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                View this week&apos;s expenses.
              </p>

            </button>

            {/* Monthly */}

            <button
              type="button"
              onClick={() =>
                handlePeriodChange("monthly")
              }
              className={`text-left border rounded-xl p-5 transition ${
                selectedPeriod === "monthly"
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:bg-gray-50 hover:shadow-md"
              }`}
            >

              <h3 className="text-lg font-bold text-gray-800">
                📊 Monthly
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                View this month&apos;s expenses.
              </p>

            </button>

            {/* Yearly */}

            <button
              type="button"
              onClick={() =>
                handlePeriodChange("yearly")
              }
              className={`text-left border rounded-xl p-5 transition ${
                selectedPeriod === "yearly"
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:bg-gray-50 hover:shadow-md"
              }`}
            >

              <h3 className="text-lg font-bold text-gray-800">
                📈 Yearly
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                View this year&apos;s expenses.
              </p>

            </button>

          </div>

        </div>

        {/* ================================================= */}
        {/* FOOTER */}
        {/* ================================================= */}

        <div className="text-center text-gray-500 mt-8 pb-5">

          <p>
            Expense Manager • Reports &
            Analytics
          </p>

        </div>

      </div>
    </div>
  );
}