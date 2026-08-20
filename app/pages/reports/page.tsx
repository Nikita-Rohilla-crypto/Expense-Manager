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
  const [selectedPeriod, setSelectedPeriod] =
    useState<ReportPeriod>("monthly");

  const [report, setReport] =
    useState<ReportData>(emptyReport);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const periodLabel: Record<ReportPeriod, string> = {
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
          data.message || "Failed to load reports."
        );
        return;
      }

      if (!data.report) {
        setError("Report data is not available.");
        return;
      }

      setReport({
        totalExpenses:
          Number(data.report.totalExpenses) || 0,

        totalAmount:
          Number(data.report.totalAmount) || 0,

        todayExpense:
          Number(data.report.todayExpense) || 0,

        monthlyExpense:
          Number(data.report.monthlyExpense) || 0,

        averageExpense:
          Number(data.report.averageExpense) || 0,

        highestExpense:
          Number(data.report.highestExpense) || 0,

        categoryWise:
          Array.isArray(data.report.categoryWise)
            ? data.report.categoryWise
            : [],

        paymentMethodWise:
          Array.isArray(
            data.report.paymentMethodWise
          )
            ? data.report.paymentMethodWise
            : [],

        expenses:
          Array.isArray(data.report.expenses)
            ? data.report.expenses
            : [],
      });
    } catch (error) {
      console.error("Reports Error:", error);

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
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6">

        <div className="w-full max-w-md rounded-[28px] border border-white/10 bg-[#111111] p-8 text-center shadow-2xl shadow-black/50">

          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-500/20 border-t-indigo-500" />

          <h2 className="mt-6 text-xl font-bold text-white">
            Loading {periodLabel[selectedPeriod]} Reports...
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Please wait while we analyze your expenses.
          </p>

        </div>

      </main>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] p-6">

        <div className="w-full max-w-2xl rounded-[28px] border border-white/10 bg-[#111111] p-8 text-center shadow-2xl shadow-black/50">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-red-500/10 bg-red-500/5 text-4xl">
            ⚠️
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-indigo-400">
            Expense Manager
          </p>

          <h1 className="mt-2 text-2xl font-bold text-white">
            Unable to Load Reports
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            {error}
          </p>

          <button
            onClick={() =>
              getReports(selectedPeriod)
            }
            className="mt-7 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-900/30 transition hover:from-indigo-500 hover:to-violet-500"
          >
            Try Again
          </button>

        </div>

      </main>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-6 sm:px-6 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* =================================================
            HEADER
        ================================================== */}

        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <div className="mb-4 flex items-center gap-3">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-2xl text-white shadow-lg shadow-indigo-900/30">
                📊
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-400">
                  Expense Manager
                </p>

                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Expense Reports
                </h1>

              </div>

            </div>

            <p className="max-w-2xl text-sm leading-6 text-gray-500">
              Analyze your spending patterns, understand
              where your money goes, and make better
              financial decisions.
            </p>

          </div>

          {/* HEADER ACTIONS */}

          <div className="flex flex-col gap-3 sm:flex-row">

            <Link href="/pages/dashboard">

              <button
                type="button"
                className="w-full rounded-xl border border-white/10 bg-[#151515] px-5 py-3 text-sm font-bold text-gray-300 transition hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-indigo-400 sm:w-auto"
              >
                ← Dashboard
              </button>

            </Link>

            <Link href="/pages/expenses/add-expense">

              <button
                type="button"
                className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-900/30 transition hover:from-indigo-500 hover:to-violet-500 sm:w-auto"
              >
                ＋ Add Expense
              </button>

            </Link>

          </div>

        </div>

        {/* =================================================
            REPORT FILTER
        ================================================== */}

        <section className="mb-8 overflow-hidden rounded-[24px] border border-white/10 bg-[#0D0D0D] shadow-xl shadow-black/30">

          <div className="border-b border-white/10 bg-[#111111] px-6 py-5">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                ⚙️
              </div>

              <div>

                <h2 className="font-bold text-white">
                  Report Period
                </h2>

                <p className="text-xs text-gray-600">
                  Choose the period you want to analyze
                </p>

              </div>

            </div>

          </div>

          <div className="p-5 md:p-6">

            <ReportFilter
              selectedPeriod={selectedPeriod}
              onPeriodChange={handlePeriodChange}
            />

          </div>

        </section>

        {/* =================================================
            ACTIVE REPORT
        ================================================== */}

        <section className="mb-8">

          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B0B0B] via-[#111827] to-[#1E1B4B] p-6 text-white shadow-2xl shadow-black/50 md:p-8">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-600/10 blur-3xl" />

            <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-violet-600/10 blur-3xl" />

            <div className="absolute right-20 top-10 h-24 w-24 rounded-full border border-indigo-500/10" />

            <div className="relative">

              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                <div>

                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-400">
                    Currently Viewing
                  </p>

                  <h2 className="mt-2 text-2xl font-bold md:text-3xl">
                    {periodLabel[selectedPeriod]} Expense Report
                  </h2>

                  <p className="mt-2 max-w-xl text-sm text-gray-500">
                    Showing your {selectedPeriod} spending
                    summary and detailed expense analytics.
                  </p>

                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">

                  <p className="text-xs text-gray-500">
                    Total Spending
                  </p>

                  <p className="mt-1 text-2xl font-bold text-white">
                    ₹
                    {report.totalAmount.toLocaleString(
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

        </section>

        {/* =================================================
            SUMMARY
        ================================================== */}

        <section>

          <ReportSummary
            period={selectedPeriod}
            totalExpenses={report.totalExpenses}
            totalAmount={report.totalAmount}
            todayExpense={report.todayExpense}
            monthlyExpense={report.monthlyExpense}
            averageExpense={report.averageExpense}
            highestExpense={report.highestExpense}
          />

        </section>

        {/* =================================================
            EXPENSE CHART
        ================================================== */}

        <section className="mt-8">

          <ExpenseChart
            period={selectedPeriod}
            expenses={report.expenses}
          />

        </section>

        {/* =================================================
            CATEGORY CHART
        ================================================== */}

        <section className="mt-8">

          <CategoryChart
            categoryWise={report.categoryWise}
            totalAmount={report.totalAmount}
            period={selectedPeriod}
          />

        </section>

        {/* =================================================
            PAYMENT METHOD
        ================================================== */}

        <section className="mt-8 overflow-hidden rounded-[24px] border border-white/10 bg-[#0D0D0D] shadow-xl shadow-black/30">

          <div className="border-b border-white/10 bg-[#111111] px-6 py-6">

            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-lg text-indigo-400">
                💳
              </div>

              <div>

                <h2 className="text-xl font-bold text-white">
                  Payment Method
                </h2>

                <p className="mt-1 text-xs text-gray-600">
                  Understand which payment methods you use most.
                </p>

              </div>

            </div>

          </div>

          <div className="p-6">

            {report.paymentMethodWise.length === 0 ? (

              <div className="py-10 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/10 text-3xl">
                  💳
                </div>

                <p className="mt-4 text-sm font-medium text-gray-600">
                  No payment method data available.
                </p>

              </div>

            ) : (

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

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
                        className="rounded-2xl border border-white/10 bg-[#151515] p-5 transition hover:border-indigo-500/20 hover:bg-[#181818] hover:shadow-lg hover:shadow-black/20"
                      >

                        <div className="flex items-center justify-between gap-4">

                          <div className="flex min-w-0 items-center gap-4">

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-xl">
                              💳
                            </div>

                            <div className="min-w-0">

                              <p className="truncate text-sm font-bold text-gray-200">
                                {item.paymentMethod}
                              </p>

                              <p className="mt-1 text-xs text-gray-600">
                                {percentage.toFixed(1)}% of total
                              </p>

                            </div>

                          </div>

                          <p className="shrink-0 text-sm font-bold text-indigo-400">
                            ₹
                            {amount.toLocaleString(
                              "en-IN",
                              {
                                maximumFractionDigits: 2,
                              }
                            )}
                          </p>

                        </div>

                        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">

                          <div
                            className="h-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-700"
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

        </section>

        {/* =================================================
            REPORT INSIGHTS
        ================================================== */}

        <section className="mt-8">

          <div className="mb-5">

            <p className="text-xs font-bold uppercase tracking-[0.15em] text-indigo-400">
              Analytics
            </p>

            <h2 className="mt-1 text-2xl font-bold text-white">
              Spending Insights
            </h2>

          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* TOP CATEGORY */}

            <div className="rounded-[24px] border border-white/10 bg-[#0D0D0D] p-6 shadow-xl shadow-black/30">

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-xl">
                    🔥
                  </div>

                  <div>

                    <h3 className="font-bold text-gray-200">
                      Top Spending Category
                    </h3>

                    <p className="mt-1 text-xs text-gray-600">
                      Your highest spending category
                    </p>

                  </div>

                </div>

              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl border border-white/5 bg-[#151515] px-4 py-4">

                {report.categoryWise.length > 0 ? (

                  <>

                    <span className="text-sm font-bold text-gray-300">
                      {report.categoryWise[0].category}
                    </span>

                    <span className="text-lg font-bold text-indigo-400">
                      ₹
                      {Number(
                        report.categoryWise[0].amount
                      ).toLocaleString(
                        "en-IN",
                        {
                          maximumFractionDigits: 2,
                        }
                      )}
                    </span>

                  </>

                ) : (

                  <p className="text-sm text-gray-600">
                    No category data available.
                  </p>

                )}

              </div>

            </div>

            {/* HIGHEST EXPENSE */}

            <div className="rounded-[24px] border border-white/10 bg-[#0D0D0D] p-6 shadow-xl shadow-black/30">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-xl">
                  💸
                </div>

                <div>

                  <h3 className="font-bold text-gray-200">
                    Highest Expense
                  </h3>

                  <p className="mt-1 text-xs text-gray-600">
                    Maximum spending in this report
                  </p>

                </div>

              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl border border-white/5 bg-[#151515] px-4 py-4">

                <span className="text-sm font-bold text-gray-400">
                  Maximum Amount
                </span>

                <span className="text-lg font-bold text-indigo-400">
                  ₹
                  {report.highestExpense.toLocaleString(
                    "en-IN",
                    {
                      maximumFractionDigits: 2,
                    }
                  )}
                </span>

              </div>

            </div>

          </div>

        </section>

        {/* =================================================
            QUICK ACTIONS
        ================================================== */}

        <section className="mt-8 overflow-hidden rounded-[24px] border border-white/10 bg-[#0D0D0D] shadow-xl shadow-black/30">

          <div className="border-b border-white/10 bg-[#111111] px-6 py-6">

            <h2 className="text-xl font-bold text-white">
              Quick Report Actions
            </h2>

            <p className="mt-1 text-xs text-gray-600">
              Quickly switch between different reporting periods.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-3">

            {/* WEEKLY */}

            <button
              type="button"
              onClick={() =>
                handlePeriodChange("weekly")
              }
              className={`rounded-2xl border p-5 text-left transition ${
                selectedPeriod === "weekly"
                  ? "border-indigo-500/40 bg-indigo-500/10 shadow-lg shadow-indigo-900/10"
                  : "border-white/10 bg-[#151515] hover:border-indigo-500/20 hover:bg-[#181818] hover:shadow-lg"
              }`}
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-xl">
                  📅
                </div>

                {selectedPeriod === "weekly" && (
                  <span className="text-xs font-bold text-indigo-400">
                    ACTIVE
                  </span>
                )}

              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-200">
                Weekly
              </h3>

              <p className="mt-1 text-sm leading-5 text-gray-600">
                View this week&apos;s expenses.
              </p>

            </button>

            {/* MONTHLY */}

            <button
              type="button"
              onClick={() =>
                handlePeriodChange("monthly")
              }
              className={`rounded-2xl border p-5 text-left transition ${
                selectedPeriod === "monthly"
                  ? "border-indigo-500/40 bg-indigo-500/10 shadow-lg shadow-indigo-900/10"
                  : "border-white/10 bg-[#151515] hover:border-indigo-500/20 hover:bg-[#181818] hover:shadow-lg"
              }`}
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-xl">
                  📊
                </div>

                {selectedPeriod === "monthly" && (
                  <span className="text-xs font-bold text-indigo-400">
                    ACTIVE
                  </span>
                )}

              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-200">
                Monthly
              </h3>

              <p className="mt-1 text-sm leading-5 text-gray-600">
                View this month&apos;s expenses.
              </p>

            </button>

            {/* YEARLY */}

            <button
              type="button"
              onClick={() =>
                handlePeriodChange("yearly")
              }
              className={`rounded-2xl border p-5 text-left transition ${
                selectedPeriod === "yearly"
                  ? "border-indigo-500/40 bg-indigo-500/10 shadow-lg shadow-indigo-900/10"
                  : "border-white/10 bg-[#151515] hover:border-indigo-500/20 hover:bg-[#181818] hover:shadow-lg"
              }`}
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-xl">
                  📈
                </div>

                {selectedPeriod === "yearly" && (
                  <span className="text-xs font-bold text-indigo-400">
                    ACTIVE
                  </span>
                )}

              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-200">
                Yearly
              </h3>

              <p className="mt-1 text-sm leading-5 text-gray-600">
                View this year&apos;s expenses.
              </p>

            </button>

          </div>

        </section>

        {/* =================================================
            FOOTER
        ================================================== */}

        <div className="pb-6 pt-8 text-center">

          <p className="text-xs font-medium text-gray-700">
            Expense Manager • Reports & Analytics
          </p>

        </div>

      </div>

    </main>
  );
}





