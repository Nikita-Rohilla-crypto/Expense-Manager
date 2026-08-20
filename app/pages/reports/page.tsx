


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
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F3F0FA] px-6">

        <div className="w-full max-w-md rounded-[28px] border border-[#DDD8EA] bg-[#FAF9FD] p-8 text-center shadow-[0_15px_50px_rgba(38,31,70,0.10)]">

          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#D9D4E8] border-t-[#5B3FA8]" />

          <h2 className="mt-6 text-xl font-bold text-[#29243D]">
            Loading {periodLabel[selectedPeriod]} Reports...
          </h2>

          <p className="mt-2 text-sm text-[#777286]">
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
      <main className="flex min-h-screen items-center justify-center bg-[#F3F0FA] p-6">

        <div className="w-full max-w-2xl rounded-[28px] border border-[#DDD8EA] bg-[#FAF9FD] p-8 text-center shadow-[0_15px_50px_rgba(38,31,70,0.10)]">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#ECE8F5] text-4xl">
            ⚠️
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#7A70A2]">
            Expense Manager
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#29243D]">
            Unable to Load Reports
          </h1>

          <p className="mt-3 text-sm text-[#777286]">
            {error}
          </p>

          <button
            onClick={() =>
              getReports(selectedPeriod)
            }
            className="mt-7 rounded-xl bg-[#5B3FA8] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#5B3FA8]/20 transition hover:bg-[#4C3292]"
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
    <main className="min-h-screen bg-[#F3F0FA] px-4 py-6 sm:px-6 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* =================================================
            HEADER
        ================================================== */}

        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <div className="mb-4 flex items-center gap-3">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#182848] text-2xl text-white shadow-lg shadow-[#182848]/20">
                📊
              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7A70A2]">
                  Expense Manager
                </p>

                <h1 className="text-3xl font-bold tracking-tight text-[#24213A] sm:text-4xl">
                  Expense Reports
                </h1>

              </div>

            </div>

            <p className="max-w-2xl text-sm leading-6 text-[#777286]">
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
                className="w-full rounded-xl border border-[#D2CDDD] bg-[#ECE8F5] px-5 py-3 text-sm font-bold text-[#514B63] transition hover:bg-[#E3DEEF] sm:w-auto"
              >
                ← Dashboard
              </button>
            </Link>

            <Link href="/pages/expenses/add-expense">
              <button
                type="button"
                className="w-full rounded-xl bg-[#5B3FA8] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#5B3FA8]/20 transition hover:bg-[#4C3292] sm:w-auto"
              >
                ＋ Add Expense
              </button>
            </Link>

          </div>

        </div>

        {/* =================================================
            REPORT FILTER
        ================================================== */}

        <section className="mb-8 overflow-hidden rounded-[24px] border border-[#DDD8EA] bg-[#FAF9FD] shadow-[0_10px_35px_rgba(38,31,70,0.06)]">

          <div className="border-b border-[#E4E0ED] bg-[#ECE8F5] px-6 py-5">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5B3FA8] text-white">
                ⚙️
              </div>

              <div>

                <h2 className="font-bold text-[#29243D]">
                  Report Period
                </h2>

                <p className="text-xs text-[#777286]">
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

          <div className="relative overflow-hidden rounded-[24px] bg-[#182848] p-6 text-white shadow-[0_15px_40px_rgba(24,40,72,0.18)] md:p-8">

            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#5B3FA8]/30 blur-2xl" />

            <div className="absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-[#7562B8]/20 blur-3xl" />

            <div className="relative">

              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                <div>

                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9C0E4]">
                    Currently Viewing
                  </p>

                  <h2 className="mt-2 text-2xl font-bold md:text-3xl">
                    {periodLabel[selectedPeriod]} Expense Report
                  </h2>

                  <p className="mt-2 max-w-xl text-sm text-[#D9D5E7]">
                    Showing your {selectedPeriod} spending
                    summary and detailed expense analytics.
                  </p>

                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-sm">

                  <p className="text-xs text-[#D9D5E7]">
                    Total Spending
                  </p>

                  <p className="mt-1 text-2xl font-bold">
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

        <section className="mt-8 overflow-hidden rounded-[24px] border border-[#DDD8EA] bg-[#FAF9FD] shadow-[0_10px_35px_rgba(38,31,70,0.06)]">

          <div className="border-b border-[#E4E0ED] bg-[#ECE8F5] px-6 py-6">

            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5B3FA8] text-lg text-white">
                💳
              </div>

              <div>

                <h2 className="text-xl font-bold text-[#29243D]">
                  Payment Method
                </h2>

                <p className="mt-1 text-xs text-[#777286]">
                  Understand which payment methods you use most.
                </p>

              </div>

            </div>

          </div>

          <div className="p-6">

            {report.paymentMethodWise.length === 0 ? (

              <div className="py-10 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECE8F5] text-3xl">
                  💳
                </div>

                <p className="mt-4 text-sm font-medium text-[#777286]">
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
                        className="rounded-2xl border border-[#E0DBE9] bg-[#F1EFF7] p-5 transition hover:border-[#CFC7E0] hover:shadow-md"
                      >

                        <div className="flex items-center justify-between gap-4">

                          <div className="flex min-w-0 items-center gap-4">

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECE8F5] text-xl">
                              💳
                            </div>

                            <div className="min-w-0">

                              <p className="truncate text-sm font-bold text-[#302B43]">
                                {item.paymentMethod}
                              </p>

                              <p className="mt-1 text-xs text-[#858091]">
                                {percentage.toFixed(1)}% of total
                              </p>

                            </div>

                          </div>

                          <p className="shrink-0 text-sm font-bold text-[#5B3FA8]">
                            ₹
                            {amount.toLocaleString(
                              "en-IN",
                              {
                                maximumFractionDigits: 2,
                              }
                            )}
                          </p>

                        </div>

                        <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#DCD7E7]">

                          <div
                            className="h-2 rounded-full bg-[#5B3FA8] transition-all duration-700"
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

            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#7A70A2]">
              Analytics
            </p>

            <h2 className="mt-1 text-2xl font-bold text-[#29243D]">
              Spending Insights
            </h2>

          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* TOP CATEGORY */}

            <div className="rounded-[24px] border border-[#DDD8EA] bg-[#FAF9FD] p-6 shadow-[0_10px_35px_rgba(38,31,70,0.06)]">

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECE8F5] text-xl">
                    🔥
                  </div>

                  <div>

                    <h3 className="font-bold text-[#302B43]">
                      Top Spending Category
                    </h3>

                    <p className="mt-1 text-xs text-[#858091]">
                      Your highest spending category
                    </p>

                  </div>

                </div>

              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-[#F1EFF7] px-4 py-4">

                {report.categoryWise.length > 0 ? (

                  <>
                    <span className="text-sm font-bold text-[#514B63]">
                      {report.categoryWise[0].category}
                    </span>

                    <span className="text-lg font-bold text-[#5B3FA8]">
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

                  <p className="text-sm text-[#858091]">
                    No category data available.
                  </p>

                )}

              </div>

            </div>

            {/* HIGHEST EXPENSE */}

            <div className="rounded-[24px] border border-[#DDD8EA] bg-[#FAF9FD] p-6 shadow-[0_10px_35px_rgba(38,31,70,0.06)]">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#182848] text-xl text-white">
                  💸
                </div>

                <div>

                  <h3 className="font-bold text-[#302B43]">
                    Highest Expense
                  </h3>

                  <p className="mt-1 text-xs text-[#858091]">
                    Maximum spending in this report
                  </p>

                </div>

              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-[#F1EFF7] px-4 py-4">

                <span className="text-sm font-bold text-[#514B63]">
                  Maximum Amount
                </span>

                <span className="text-lg font-bold text-[#5B3FA8]">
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

        <section className="mt-8 overflow-hidden rounded-[24px] border border-[#DDD8EA] bg-[#FAF9FD] shadow-[0_10px_35px_rgba(38,31,70,0.06)]">

          <div className="border-b border-[#E4E0ED] bg-[#ECE8F5] px-6 py-6">

            <h2 className="text-xl font-bold text-[#29243D]">
              Quick Report Actions
            </h2>

            <p className="mt-1 text-xs text-[#777286]">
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
                  ? "border-[#5B3FA8] bg-[#ECE8F5] shadow-sm"
                  : "border-[#E0DBE9] bg-[#F1EFF7] hover:border-[#CFC7E0] hover:shadow-md"
              }`}
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF9FD] text-xl">
                  📅
                </div>

                {selectedPeriod === "weekly" && (
                  <span className="text-xs font-bold text-[#5B3FA8]">
                    ACTIVE
                  </span>
                )}

              </div>

              <h3 className="mt-5 text-lg font-bold text-[#302B43]">
                Weekly
              </h3>

              <p className="mt-1 text-sm leading-5 text-[#858091]">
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
                  ? "border-[#5B3FA8] bg-[#ECE8F5] shadow-sm"
                  : "border-[#E0DBE9] bg-[#F1EFF7] hover:border-[#CFC7E0] hover:shadow-md"
              }`}
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF9FD] text-xl">
                  📊
                </div>

                {selectedPeriod === "monthly" && (
                  <span className="text-xs font-bold text-[#5B3FA8]">
                    ACTIVE
                  </span>
                )}

              </div>

              <h3 className="mt-5 text-lg font-bold text-[#302B43]">
                Monthly
              </h3>

              <p className="mt-1 text-sm leading-5 text-[#858091]">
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
                  ? "border-[#5B3FA8] bg-[#ECE8F5] shadow-sm"
                  : "border-[#E0DBE9] bg-[#F1EFF7] hover:border-[#CFC7E0] hover:shadow-md"
              }`}
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF9FD] text-xl">
                  📈
                </div>

                {selectedPeriod === "yearly" && (
                  <span className="text-xs font-bold text-[#5B3FA8]">
                    ACTIVE
                  </span>
                )}

              </div>

              <h3 className="mt-5 text-lg font-bold text-[#302B43]">
                Yearly
              </h3>

              <p className="mt-1 text-sm leading-5 text-[#858091]">
                View this year&apos;s expenses.
              </p>

            </button>

          </div>

        </section>

        {/* =================================================
            FOOTER
        ================================================== */}

        <div className="pb-6 pt-8 text-center">

          <p className="text-xs font-medium text-[#918C9E]">
            Expense Manager • Reports & Analytics
          </p>

        </div>

      </div>

    </main>
  );
}


// "use client";

// import Link from "next/link";
// import { useEffect, useState } from "react";

// import ReportFilter from "@/app/components/reports/ReportFilter";
// import ReportSummary from "@/app/components/reports/ReportSummary";
// import ExpenseChart from "@/app/components/reports/ExpenseChart";
// import CategoryChart from "@/app/components/reports/CategoryChart";
// type ReportPeriod = "weekly" | "monthly" | "yearly";

// type CategoryReport = {
//   category: string;
//   amount: number;
// };

// type PaymentReport = {
//   paymentMethod: string;
//   amount: number;
// };

// type ExpenseForChart = {
//   amount: number;
//   date: string;
// };

// type ReportData = {
//   totalExpenses: number;
//   totalAmount: number;
//   todayExpense: number;
//   monthlyExpense: number;
//   averageExpense: number;
//   highestExpense: number;

//   categoryWise: CategoryReport[];
//   paymentMethodWise: PaymentReport[];

//   // ExpenseChart ke liye
//   expenses: ExpenseForChart[];
// };

// const emptyReport: ReportData = {
//   totalExpenses: 0,
//   totalAmount: 0,
//   todayExpense: 0,
//   monthlyExpense: 0,
//   averageExpense: 0,
//   highestExpense: 0,
//   categoryWise: [],
//   paymentMethodWise: [],
//   expenses: [],
// };

// export default function ReportsPage() {
//   // =====================================================
//   // SELECTED REPORT PERIOD
//   // =====================================================

//   const [selectedPeriod, setSelectedPeriod] =
//     useState<ReportPeriod>("monthly");

//   // =====================================================
//   // REPORT DATA
//   // =====================================================

//   const [report, setReport] =
//     useState<ReportData>(emptyReport);

//   // =====================================================
//   // LOADING / ERROR
//   // =====================================================

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // =====================================================
//   // PERIOD LABEL
//   // =====================================================

//   const periodLabel: Record<
//     ReportPeriod,
//     string
//   > = {
//     weekly: "Weekly",
//     monthly: "Monthly",
//     yearly: "Yearly",
//   };

//   // =====================================================
//   // GET REPORTS
//   // =====================================================

//   const getReports = async (
//     period: ReportPeriod = selectedPeriod
//   ) => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         `/api/reports?type=${period}`,
//         {
//           method: "GET",
//           cache: "no-store",
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         setError(
//           data.message ||
//             "Failed to load reports."
//         );

//         return;
//       }

//       if (!data.report) {
//         setError(
//           "Report data is not available."
//         );

//         return;
//       }

//       // =================================================
//       // SET REPORT DATA
//       // =================================================

//       setReport({
//         totalExpenses:
//           Number(
//             data.report.totalExpenses
//           ) || 0,

//         totalAmount:
//           Number(
//             data.report.totalAmount
//           ) || 0,

//         todayExpense:
//           Number(
//             data.report.todayExpense
//           ) || 0,

//         monthlyExpense:
//           Number(
//             data.report.monthlyExpense
//           ) || 0,

//         averageExpense:
//           Number(
//             data.report.averageExpense
//           ) || 0,

//         highestExpense:
//           Number(
//             data.report.highestExpense
//           ) || 0,

//         categoryWise:
//           Array.isArray(
//             data.report.categoryWise
//           )
//             ? data.report.categoryWise
//             : [],

//         paymentMethodWise:
//           Array.isArray(
//             data.report.paymentMethodWise
//           )
//             ? data.report.paymentMethodWise
//             : [],

//         // ExpenseChart ke liye
//         expenses:
//           Array.isArray(
//             data.report.expenses
//           )
//             ? data.report.expenses
//             : [],
//       });
//     } catch (error) {
//       console.error(
//         "Reports Error:",
//         error
//       );

//       setError(
//         "Something went wrong while loading reports."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   // =====================================================
//   // INITIAL REPORT
//   // =====================================================

//   useEffect(() => {
//     getReports("monthly");
//   }, []);

//   // =====================================================
//   // FILTER CHANGE
//   // =====================================================

//   const handlePeriodChange = (
//     period: ReportPeriod
//   ) => {
//     setSelectedPeriod(period);
//     getReports(period);
//   };

//   // =====================================================
//   // LOADING SCREEN
//   // =====================================================

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
//         <div className="bg-white rounded-2xl shadow-lg p-8 text-center">

//           <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>

//           <p className="text-xl font-semibold text-gray-700">
//             Loading{" "}
//             {periodLabel[selectedPeriod]}{" "}
//             Reports...
//           </p>

//           <p className="text-sm text-gray-500 mt-2">
//             Please wait while we analyze
//             your expenses.
//           </p>

//         </div>
//       </div>
//     );
//   }

//   // =====================================================
//   // ERROR SCREEN
//   // =====================================================

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-100 p-6 md:p-8">

//         <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">

//           <div className="text-5xl mb-4">
//             ⚠️
//           </div>

//           <h1 className="text-2xl font-bold text-red-600 mb-3">
//             Unable to Load Reports
//           </h1>

//           <p className="text-gray-600 mb-6">
//             {error}
//           </p>

//           <button
//             onClick={() =>
//               getReports(selectedPeriod)
//             }
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
//           >
//             Try Again
//           </button>

//         </div>
//       </div>
//     );
//   }

//   // =====================================================
//   // MAIN PAGE
//   // =====================================================

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 md:p-8">

//       <div className="max-w-7xl mx-auto">

//         {/* ================================================= */}
//         {/* HEADER */}
//         {/* ================================================= */}

//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

//           <div>
//             <h1 className="text-3xl md:text-4xl font-bold text-[#2E2910]">
//               Expense Reports 📊
//             </h1>

//             <p className="text-gray-600 mt-2">
//               Analyze your spending and
//               understand where your money goes.
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-3">

//             <Link href="/pages/dashboard">
//               <button
//                 type="button"
//                 className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-3 rounded-lg font-semibold transition"
//               >
//                 ← Dashboard
//               </button>
//             </Link>

//             <Link href="/pages/expenses/add-expense">
//               <button
//                 type="button"
//                 className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition"
//               >
//                 ➕ Add Expense
//               </button>
//             </Link>

//           </div>
//         </div>

//         {/* ================================================= */}
//         {/* REPORT FILTER */}
//         {/* ================================================= */}

//         <div className="bg-white rounded-2xl shadow-lg p-5 md:p-6 mb-8">

//           <ReportFilter
//             selectedPeriod={selectedPeriod}
//             onPeriodChange={handlePeriodChange}
//           />

//         </div>

//         {/* ================================================= */}
//         {/* ACTIVE REPORT INFO */}
//         {/* ================================================= */}

//         <div className="mb-8">

//           <div className="bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4">

//             <p className="text-sm text-blue-600 font-medium">
//               Currently Viewing
//             </p>

//             <h2 className="text-2xl font-bold text-blue-900 mt-1">
//               {periodLabel[selectedPeriod]}{" "}
//               Expense Report
//             </h2>

//             <p className="text-sm text-blue-700 mt-1">
//               Showing your{" "}
//               {selectedPeriod} spending
//               summary.
//             </p>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* REPORT SUMMARY */}
//         {/* ================================================= */}

//         <ReportSummary
//           period={selectedPeriod}
//           totalExpenses={
//             report.totalExpenses
//           }
//           totalAmount={
//             report.totalAmount
//           }
//           todayExpense={
//             report.todayExpense
//           }
//           monthlyExpense={
//             report.monthlyExpense
//           }
//           averageExpense={
//             report.averageExpense
//           }
//           highestExpense={
//             report.highestExpense
//           }
//         />

//         {/* ================================================= */}
//         {/* EXPENSE CHART */}
//         {/* ================================================= */}

//         <div className="mt-8">

//           <ExpenseChart
//             period={selectedPeriod}
//             expenses={report.expenses}
//           />

//         </div>

//         {/* ================================================= */}
//         {/* CATEGORY CHART */}
//         {/* ================================================= */}

//         <div className="mt-8">

//           <CategoryChart
//             categoryWise={
//               report.categoryWise
//             }
//             totalAmount={
//               report.totalAmount
//             }
//             period={selectedPeriod}
//           />

//         </div>

//         {/* ================================================= */}
//         {/* PAYMENT METHOD */}
//         {/* ================================================= */}

//         <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">

//           <div className="mb-6">

//             <h2 className="text-2xl font-bold text-[#2E2910]">
//               Payment Method
//             </h2>

//             <p className="text-gray-500 text-sm mt-1">
//               Understand which payment
//               methods you use most.
//             </p>

//           </div>

//           {report.paymentMethodWise
//             .length === 0 ? (

//             <div className="text-center py-10">

//               <div className="text-4xl mb-3">
//                 💳
//               </div>

//               <p className="text-gray-500">
//                 No payment method data
//                 available.
//               </p>

//             </div>

//           ) : (

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//               {report.paymentMethodWise.map(
//                 (item, index) => {

//                   const amount =
//                     Number(item.amount) || 0;

//                   const percentage =
//                     report.totalAmount > 0
//                       ? (amount /
//                           report.totalAmount) *
//                         100
//                       : 0;

//                   return (
//                     <div
//                       key={`${item.paymentMethod}-${index}`}
//                       className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
//                     >

//                       <div className="flex justify-between items-center gap-4">

//                         <div className="flex items-center gap-3">

//                           <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
//                             💳
//                           </div>

//                           <div>
//                             <p className="font-semibold text-gray-700">
//                               {item.paymentMethod}
//                             </p>

//                             <p className="text-xs text-gray-500">
//                               {percentage.toFixed(
//                                 1
//                               )}
//                               % of total
//                             </p>
//                           </div>

//                         </div>

//                         <p className="font-bold text-gray-800">
//                           ₹{amount.toFixed(2)}
//                         </p>

//                       </div>

//                       <div className="w-full bg-gray-200 rounded-full h-2 mt-4 overflow-hidden">

//                         <div
//                           className="bg-purple-600 h-2 rounded-full transition-all duration-500"
//                           style={{
//                             width: `${Math.min(
//                               percentage,
//                               100
//                             )}%`,
//                           }}
//                         />

//                       </div>

//                     </div>
//                   );
//                 }
//               )}

//             </div>
//           )}

//         </div>

//         {/* ================================================= */}
//         {/* REPORT INSIGHTS */}
//         {/* ================================================= */}

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

//           {/* Highest Category */}

//           <div className="bg-white rounded-2xl shadow-lg p-6">

//             <div className="flex items-center gap-3 mb-4">

//               <div className="w-11 h-11 bg-orange-50 rounded-xl flex items-center justify-center text-xl">
//                 🔥
//               </div>

//               <div>
//                 <h3 className="text-lg font-bold text-gray-800">
//                   Top Spending Category
//                 </h3>

//                 <p className="text-sm text-gray-500">
//                   Your highest spending category
//                 </p>
//               </div>

//             </div>

//             {report.categoryWise.length >
//             0 ? (

//               <div className="flex justify-between items-center">

//                 <span className="font-semibold text-gray-700">
//                   {
//                     report.categoryWise[0]
//                       .category
//                   }
//                 </span>

//                 <span className="font-bold text-blue-600">
//                   ₹
//                   {Number(
//                     report.categoryWise[0]
//                       .amount
//                   ).toFixed(2)}
//                 </span>

//               </div>

//             ) : (

//               <p className="text-gray-500 text-sm">
//                 No category data available.
//               </p>

//             )}

//           </div>

//           {/* Highest Expense */}

//           <div className="bg-white rounded-2xl shadow-lg p-6">

//             <div className="flex items-center gap-3 mb-4">

//               <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center text-xl">
//                 💸
//               </div>

//               <div>
//                 <h3 className="text-lg font-bold text-gray-800">
//                   Highest Expense
//                 </h3>

//                 <p className="text-sm text-gray-500">
//                   Maximum spending in this report
//                 </p>
//               </div>

//             </div>

//             <div className="flex justify-between items-center">

//               <span className="font-semibold text-gray-700">
//                 Maximum Amount
//               </span>

//               <span className="font-bold text-red-600">
//                 ₹
//                 {report.highestExpense.toFixed(
//                   2
//                 )}
//               </span>

//             </div>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* QUICK ACTIONS */}
//         {/* ================================================= */}

//         <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">

//           <h2 className="text-2xl font-bold text-[#2E2910] mb-5">
//             Quick Report Actions
//           </h2>

//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

//             {/* Weekly */}

//             <button
//               type="button"
//               onClick={() =>
//                 handlePeriodChange("weekly")
//               }
//               className={`text-left border rounded-xl p-5 transition ${
//                 selectedPeriod === "weekly"
//                   ? "border-blue-500 bg-blue-50"
//                   : "border-gray-200 hover:bg-gray-50 hover:shadow-md"
//               }`}
//             >

//               <h3 className="text-lg font-bold text-gray-800">
//                 📅 Weekly
//               </h3>

//               <p className="text-gray-500 text-sm mt-1">
//                 View this week&apos;s expenses.
//               </p>

//             </button>

//             {/* Monthly */}

//             <button
//               type="button"
//               onClick={() =>
//                 handlePeriodChange("monthly")
//               }
//               className={`text-left border rounded-xl p-5 transition ${
//                 selectedPeriod === "monthly"
//                   ? "border-blue-500 bg-blue-50"
//                   : "border-gray-200 hover:bg-gray-50 hover:shadow-md"
//               }`}
//             >

//               <h3 className="text-lg font-bold text-gray-800">
//                 📊 Monthly
//               </h3>

//               <p className="text-gray-500 text-sm mt-1">
//                 View this month&apos;s expenses.
//               </p>

//             </button>

//             {/* Yearly */}

//             <button
//               type="button"
//               onClick={() =>
//                 handlePeriodChange("yearly")
//               }
//               className={`text-left border rounded-xl p-5 transition ${
//                 selectedPeriod === "yearly"
//                   ? "border-blue-500 bg-blue-50"
//                   : "border-gray-200 hover:bg-gray-50 hover:shadow-md"
//               }`}
//             >

//               <h3 className="text-lg font-bold text-gray-800">
//                 📈 Yearly
//               </h3>

//               <p className="text-gray-500 text-sm mt-1">
//                 View this year&apos;s expenses.
//               </p>

//             </button>

//           </div>

//         </div>

//         {/* ================================================= */}
//         {/* FOOTER */}
//         {/* ================================================= */}

//         <div className="text-center text-gray-500 mt-8 pb-5">

//           <p>
//             Expense Manager • Reports &
//             Analytics
//           </p>

//         </div>

//       </div>
//     </div>
//   );
// }