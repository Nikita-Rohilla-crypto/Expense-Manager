"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import {
  Wallet,
  Plus,
  Receipt,
  CalendarDays,
  TrendingUp,
  PiggyBank,
  ArrowUpRight,
  ArrowRight,
  Pencil,
  ShoppingBag,
  Utensils,
  Car,
  Home,
  CreditCard,
  AlertCircle,
  MoreHorizontal,
} from "lucide-react";

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  description?: string;
  date: string;
  paymentMethod: string;
  createdAt?: string;
};

type DashboardData = {
  totalExpenses: number;
  totalAmount: number;
  todayExpense: number;
  monthlyExpense: number;
  budget: number;
  remainingBudget: number;
  recentExpenses: Expense[];
};

type DashboardApiResponse = {
  success?: boolean;
  dashboard?: DashboardData;
  message?: string;
};

export default function Dashboard() {
  const { data: session, status } = useSession();

  const [dashboard, setDashboard] = useState<DashboardData>({
    totalExpenses: 0,
    totalAmount: 0,
    todayExpense: 0,
    monthlyExpense: 0,
    budget: 0,
    remainingBudget: 0,
    recentExpenses: [],
  });

  const [loading, setLoading] = useState(true);

  // =========================================================
  // GET DASHBOARD DATA
  // =========================================================

  const getDashboardData = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/dashboard", {
        method: "GET",
        cache: "no-store",
      });

      const data: DashboardApiResponse = await response.json();

      if (response.ok && data.dashboard) {
        setDashboard(data.dashboard);
      } else {
        console.error(
          data.message || "Failed to fetch dashboard data"
        );
      }
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // LOAD DASHBOARD
  // =========================================================

  useEffect(() => {
    if (status !== "loading") {
      getDashboardData();
    }
  }, [status]);

  // =========================================================
  // LOADING
  // =========================================================

  if (loading || status === "loading") {
    return (
      <div className="min-h-screen bg-[#090909] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#262626] border-t-[#10B981] rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-sm font-medium text-zinc-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  // =========================================================
  // CALCULATIONS
  // =========================================================

  const budgetPercentage =
    dashboard.budget > 0
      ? Math.min(
          (dashboard.monthlyExpense / dashboard.budget) * 100,
          100
        )
      : 0;

  const formattedPercentage = Math.round(budgetPercentage);

  // =========================================================
  // CATEGORY ICON
  // =========================================================

  const getCategoryIcon = (category: string) => {
    const value = category.toLowerCase();

    if (value.includes("food")) {
      return <Utensils size={17} />;
    }

    if (
      value.includes("travel") ||
      value.includes("transport")
    ) {
      return <Car size={17} />;
    }

    if (value.includes("shopping")) {
      return <ShoppingBag size={17} />;
    }

    if (
      value.includes("home") ||
      value.includes("rent")
    ) {
      return <Home size={17} />;
    }

    if (value.includes("card")) {
      return <CreditCard size={17} />;
    }

    return <Receipt size={17} />;
  };

  // =========================================================
  // CATEGORY STYLE
  // =========================================================

  const getCategoryStyle = (category: string) => {
    const value = category.toLowerCase();

    if (value.includes("food")) {
      return "bg-orange-500/10 text-orange-400 border-orange-500/20";
    }

    if (
      value.includes("travel") ||
      value.includes("transport")
    ) {
      return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    }

    if (value.includes("shopping")) {
      return "bg-purple-500/10 text-purple-400 border-purple-500/20";
    }

    if (
      value.includes("home") ||
      value.includes("rent")
    ) {
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }

    return "bg-zinc-800 text-zinc-400 border-zinc-700";
  };

  // =========================================================
  // MAIN UI
  // =========================================================

  return (
    <main className="min-h-screen bg-[#090909] text-zinc-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">

          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]" />

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">
                ExpenseFlow
              </span>

              <span className="text-zinc-700">/</span>

              <span className="text-xs uppercase tracking-wider text-zinc-500">
                Dashboard
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Welcome back,{" "}
              <span className="text-[#10B981]">
                {session?.user?.name || "there"}
              </span>{" "}
              👋
            </h1>

            <p className="text-sm text-zinc-500 mt-2">
              Here's what's happening with your expenses today.
            </p>
          </div>

          <Link
            href="/pages/expenses/add-expense"
            className="inline-flex items-center justify-center gap-2 bg-[#10B981] hover:bg-[#059669] text-black px-5 py-3 rounded-xl text-sm font-bold shadow-[0_0_25px_rgba(16,185,129,0.15)] transition-all duration-300"
          >
            <Plus size={18} />
            Add Expense
          </Link>
        </header>

        {/* =====================================================
            STAT CARDS
        ====================================================== */}

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">

          {/* TOTAL EXPENSE */}

          <div className="bg-[#111111] rounded-2xl p-5 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-[#10B981]/5 blur-2xl" />

            <div className="flex items-start justify-between relative">
              <div>
                <p className="text-sm text-zinc-500">
                  Total Expenses
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold mt-3 text-white">
                  ₹
                  {dashboard.totalAmount.toLocaleString(
                    "en-IN"
                  )}
                </h2>

                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xs text-zinc-600">
                    {dashboard.totalExpenses} transactions
                  </span>
                </div>
              </div>

              <div className="w-11 h-11 rounded-xl bg-[#10B981]/10 border border-[#10B981]/10 flex items-center justify-center">
                <Wallet
                  size={20}
                  className="text-[#10B981]"
                />
              </div>
            </div>
          </div>

          {/* TODAY */}

          <div className="bg-[#111111] rounded-2xl p-5 border border-zinc-800 hover:border-zinc-700 transition-all duration-300">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-zinc-500">
                  Today's Spending
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                  ₹
                  {dashboard.todayExpense.toLocaleString(
                    "en-IN"
                  )}
                </h2>

                <div className="flex items-center gap-1 mt-3 text-xs text-[#10B981] font-medium">
                  <ArrowUpRight size={14} />
                  Spending today
                </div>
              </div>

              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/10 flex items-center justify-center">
                <CalendarDays
                  size={20}
                  className="text-blue-400"
                />
              </div>
            </div>
          </div>

          {/* MONTHLY */}

          <div className="bg-[#111111] rounded-2xl p-5 border border-zinc-800 hover:border-zinc-700 transition-all duration-300">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-zinc-500">
                  This Month
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                  ₹
                  {dashboard.monthlyExpense.toLocaleString(
                    "en-IN"
                  )}
                </h2>

                <p className="text-xs text-zinc-600 mt-3">
                  Monthly spending
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/10 flex items-center justify-center">
                <TrendingUp
                  size={20}
                  className="text-purple-400"
                />
              </div>
            </div>
          </div>

          {/* REMAINING BUDGET */}

          <div className="bg-[#111111] rounded-2xl p-5 border border-zinc-800 hover:border-zinc-700 transition-all duration-300">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-zinc-500">
                  Remaining Budget
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                  ₹
                  {dashboard.remainingBudget.toLocaleString(
                    "en-IN"
                  )}
                </h2>

                <p className="text-xs text-zinc-600 mt-3">
                  Budget: ₹
                  {dashboard.budget.toLocaleString(
                    "en-IN"
                  )}
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/10 flex items-center justify-center">
                <PiggyBank
                  size={20}
                  className="text-emerald-400"
                />
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            BUDGET + QUICK ACTION
        ====================================================== */}

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">

          {/* BUDGET CARD */}

          <div className="lg:col-span-2 bg-[#111111] rounded-2xl border border-zinc-800 p-6">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                  Financial Overview
                </p>

                <h2 className="text-xl font-bold text-white mt-1">
                  Monthly Budget
                </h2>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-sm font-semibold text-white">
                  ₹
                  {dashboard.monthlyExpense.toLocaleString(
                    "en-IN"
                  )}

                  <span className="text-zinc-600 font-normal">
                    {" "}
                    / ₹
                    {dashboard.budget.toLocaleString(
                      "en-IN"
                    )}
                  </span>
                </p>

                <p className="text-xs text-zinc-600 mt-1">
                  {formattedPercentage}% used
                </p>
              </div>
            </div>

            {/* PROGRESS */}

            <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-700 ${
                  budgetPercentage >= 90
                    ? "bg-red-500"
                    : budgetPercentage >= 70
                    ? "bg-orange-500"
                    : "bg-[#10B981]"
                }`}
                style={{
                  width: `${budgetPercentage}%`,
                }}
              />
            </div>

            <div className="flex justify-between mt-3">
              <span className="text-xs text-zinc-600">
                ₹0
              </span>

              <span className="text-xs text-zinc-600">
                ₹
                {dashboard.budget.toLocaleString(
                  "en-IN"
                )}
              </span>
            </div>

            {/* STATUS */}

            <div className="mt-6 flex items-center gap-3">

              {budgetPercentage >= 90 ? (
                <>
                  <div className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center">
                    <AlertCircle
                      size={17}
                      className="text-red-400"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-red-400">
                      Budget limit almost reached
                    </p>

                    <p className="text-xs text-zinc-600 mt-0.5">
                      Consider reducing your spending.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-9 h-9 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
                    <TrendingUp
                      size={17}
                      className="text-[#10B981]"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#10B981]">
                      You're doing well
                    </p>

                    <p className="text-xs text-zinc-600 mt-0.5">
                      Keep your spending within your budget.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* QUICK ACTIONS */}

          <div className="bg-gradient-to-br from-[#101815] to-[#0d0d0d] rounded-2xl border border-[#10B981]/15 p-6">

            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                Quick Action
              </p>

              <MoreHorizontal
                size={18}
                className="text-zinc-700"
              />
            </div>

            <h2 className="text-xl font-bold text-white mt-2">
              Manage Expenses
            </h2>

            <p className="text-sm text-zinc-500 mt-2 leading-6">
              Add, view and manage your expenses from one place.
            </p>

            <Link
              href="/pages/expenses/add-expense"
              className="mt-6 flex items-center justify-between w-full bg-[#10B981] hover:bg-[#059669] text-black rounded-xl px-4 py-3.5 text-sm font-bold transition"
            >
              <span className="flex items-center gap-2">
                <Plus size={17} />
                Add New Expense
              </span>

              <ArrowRight size={17} />
            </Link>

            <Link
              href="/pages/expenses/all-expense"
              className="mt-3 flex items-center justify-between w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white rounded-xl px-4 py-3.5 text-sm font-semibold transition"
            >
              <span className="flex items-center gap-2">
                <Receipt size={17} />
                View All Expenses
              </span>

              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        {/* =====================================================
            RECENT EXPENSES
        ====================================================== */}

        <section className="bg-[#111111] rounded-2xl border border-zinc-800 shadow-xl overflow-hidden">

          {/* SECTION HEADER */}

          <div className="p-6 border-b border-zinc-800">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                  Activity
                </p>

                <h2 className="text-xl font-bold text-white mt-1">
                  Recent Expenses
                </h2>
              </div>

              <Link
                href="/pages/expenses/all-expense"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#10B981] hover:text-[#34D399] transition"
              >
                View All
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* EMPTY STATE */}

          {dashboard.recentExpenses.length === 0 ? (
            <div className="py-16 px-6 text-center">

              <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto">
                <Receipt
                  size={27}
                  className="text-zinc-600"
                />
              </div>

              <h3 className="text-lg font-bold text-white mt-5">
                No expenses yet
              </h3>

              <p className="text-sm text-zinc-600 mt-2">
                Start tracking your spending by adding your
                first expense.
              </p>

              <Link
                href="/pages/expenses/add-expense"
                className="inline-flex items-center gap-2 mt-5 bg-[#10B981] hover:bg-[#059669] text-black px-5 py-3 rounded-xl text-sm font-bold transition"
              >
                <Plus size={17} />
                Add Your First Expense
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full min-w-[700px]">

                <thead>
                  <tr className="bg-[#0d0d0d] border-b border-zinc-800">

                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-zinc-600">
                      Expense
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-zinc-600">
                      Category
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-zinc-600">
                      Date
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-zinc-600">
                      Amount
                    </th>

                    <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-zinc-600">
                      Action
                    </th>

                  </tr>
                </thead>

                <tbody className="divide-y divide-zinc-800">

                  {dashboard.recentExpenses.map(
                    (expense: Expense) => (
                      <tr
                        key={expense.id}
                        className="hover:bg-zinc-900/60 transition"
                      >

                        {/* EXPENSE */}

                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500">
                              {getCategoryIcon(
                                expense.category
                              )}
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-zinc-200">
                                {expense.title}
                              </p>

                              <p className="text-xs text-zinc-600 mt-1">
                                {expense.paymentMethod ||
                                  "Expense"}
                              </p>
                            </div>

                          </div>
                        </td>

                        {/* CATEGORY */}

                        <td className="px-6 py-4">

                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${getCategoryStyle(
                              expense.category
                            )}`}
                          >
                            {expense.category}
                          </span>

                        </td>

                        {/* DATE */}

                        <td className="px-6 py-4">

                          <div className="flex items-center gap-2 text-sm text-zinc-500">

                            <CalendarDays size={15} />

                            {new Date(
                              expense.date
                            ).toLocaleDateString("en-IN")}

                          </div>

                        </td>

                        {/* AMOUNT */}

                        <td className="px-6 py-4 text-right">

                          <span className="text-sm font-bold text-white">
                            ₹
                            {expense.amount.toLocaleString(
                              "en-IN"
                            )}
                          </span>

                        </td>

                        {/* ACTION */}

                        <td className="px-6 py-4 text-center">

                          <Link
                            href={`/pages/expenses/edit/${expense.id}`}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-[#10B981] hover:border-[#10B981] text-zinc-500 hover:text-black transition"
                            title="Edit expense"
                          >
                            <Pencil size={15} />
                          </Link>

                        </td>

                      </tr>
                    )
                  )}

                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* =====================================================
            FOOTER
        ====================================================== */}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6">

          <p className="text-xs text-zinc-700">
            Keep tracking. Keep improving.
          </p>

          <div className="flex items-center gap-2 text-xs text-zinc-700">

            <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />

            ExpenseFlow Dashboard

          </div>
        </div>

      </div>
    </main>
  );
}


