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
  MoreHorizontal,
  AlertCircle,
} from "lucide-react";

export default function Dashboard() {
  const { data: session, status } = useSession();

  const [dashboard, setDashboard] = useState({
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
      const response = await fetch("/api/dashboard", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (response.ok) {
        setDashboard(data.dashboard);
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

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
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="text-center">

          <div className="w-12 h-12 border-4 border-slate-200 border-t-[#10B981] rounded-full animate-spin mx-auto" />

          <p className="mt-4 text-sm font-medium text-slate-500">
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

  const getCategoryIcon = (category) => {
    const value = category?.toLowerCase();

    if (value?.includes("food")) {
      return <Utensils size={17} />;
    }

    if (
      value?.includes("travel") ||
      value?.includes("transport")
    ) {
      return <Car size={17} />;
    }

    if (value?.includes("shopping")) {
      return <ShoppingBag size={17} />;
    }

    if (value?.includes("home") || value?.includes("rent")) {
      return <Home size={17} />;
    }

    if (value?.includes("card")) {
      return <CreditCard size={17} />;
    }

    return <Receipt size={17} />;
  };

  // =========================================================
  // CATEGORY STYLE
  // =========================================================

  const getCategoryStyle = (category) => {
    const value = category?.toLowerCase();

    if (value?.includes("food")) {
      return "bg-orange-50 text-orange-600";
    }

    if (
      value?.includes("travel") ||
      value?.includes("transport")
    ) {
      return "bg-blue-50 text-blue-600";
    }

    if (value?.includes("shopping")) {
      return "bg-purple-50 text-purple-600";
    }

    if (value?.includes("home") || value?.includes("rent")) {
      return "bg-emerald-50 text-emerald-600";
    }

    return "bg-slate-100 text-slate-600";
  };

  // =========================================================
  // MAIN UI
  // =========================================================

  return (
    <main className="min-h-screen bg-[#F8FAFC] p-4 sm:p-6 lg:p-8">

      <div className="max-w-7xl mx-auto">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">

          <div>

            <div className="flex items-center gap-2 mb-2">

              <span className="w-2 h-2 rounded-full bg-[#10B981]" />

              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#10B981]">
                Dashboard
              </span>

            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">

              Welcome back,{" "}

              <span className="text-[#10B981]">
                {session?.user?.name || "there"}
              </span>{" "}

              👋

            </h1>

            <p className="text-sm text-slate-500 mt-2">
              Here's what's happening with your expenses today.
            </p>

          </div>


          <Link
            href="/pages/expenses/add-expense"
            className="inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-[#1E293B] text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-lg shadow-slate-900/10 transition-all duration-300"
          >

            <Plus size={18} />

            Add Expense

          </Link>

        </header>


        {/* =====================================================
            STAT CARDS
        ====================================================== */}

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">


          {/* TOTAL EXPENSE */}

          <div className="bg-[#0F172A] rounded-2xl p-6 text-white relative overflow-hidden">

            <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#10B981]/10" />

            <div className="flex items-start justify-between relative">

              <div>

                <p className="text-sm text-slate-400">
                  Total Expenses
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold mt-3">
                  ₹{dashboard.totalAmount.toLocaleString("en-IN")}
                </h2>

                <div className="flex items-center gap-2 mt-3">

                  <span className="text-xs text-slate-400">
                    {dashboard.totalExpenses} transactions
                  </span>

                </div>

              </div>

              <div className="w-11 h-11 rounded-xl bg-[#10B981]/15 flex items-center justify-center">

                <Wallet
                  size={20}
                  className="text-[#10B981]"
                />

              </div>

            </div>

          </div>


          {/* TODAY */}

          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">

            <div className="flex items-start justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  Today's Spending
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3">
                  ₹{dashboard.todayExpense.toLocaleString("en-IN")}
                </h2>

                <div className="flex items-center gap-1 mt-3 text-xs text-[#10B981] font-medium">

                  <ArrowUpRight size={14} />

                  Spending today

                </div>

              </div>

              <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center">

                <CalendarDays
                  size={20}
                  className="text-[#10B981]"
                />

              </div>

            </div>

          </div>


          {/* MONTHLY */}

          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">

            <div className="flex items-start justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  This Month
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3">
                  ₹{dashboard.monthlyExpense.toLocaleString("en-IN")}
                </h2>

                <p className="text-xs text-slate-400 mt-3">
                  Monthly spending
                </p>

              </div>

              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">

                <TrendingUp
                  size={20}
                  className="text-blue-600"
                />

              </div>

            </div>

          </div>


          {/* REMAINING BUDGET */}

          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">

            <div className="flex items-start justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  Remaining Budget
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3">
                  ₹{dashboard.remainingBudget.toLocaleString("en-IN")}
                </h2>

                <p className="text-xs text-slate-400 mt-3">
                  Budget: ₹
                  {dashboard.budget.toLocaleString("en-IN")}
                </p>

              </div>

              <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center">

                <PiggyBank
                  size={20}
                  className="text-purple-600"
                />

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            BUDGET + QUICK ACTION
        ====================================================== */}

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">


          {/* BUDGET CARD */}

          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">

              <div>

                <p className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                  Financial Overview
                </p>

                <h2 className="text-xl font-bold text-[#0F172A] mt-1">
                  Monthly Budget
                </h2>

              </div>

              <div className="text-left sm:text-right">

                <p className="text-sm font-semibold text-[#0F172A]">

                  ₹{dashboard.monthlyExpense.toLocaleString("en-IN")}

                  <span className="text-slate-400 font-normal">
                    {" "}
                    / ₹
                    {dashboard.budget.toLocaleString("en-IN")}
                  </span>

                </p>

                <p className="text-xs text-slate-400 mt-1">
                  {formattedPercentage}% used
                </p>

              </div>

            </div>


            {/* Progress */}

            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">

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

              <span className="text-xs text-slate-400">
                ₹0
              </span>

              <span className="text-xs text-slate-400">
                ₹{dashboard.budget.toLocaleString("en-IN")}
              </span>

            </div>


            {/* Status */}

            <div className="mt-5 flex items-center gap-3">

              {budgetPercentage >= 90 ? (

                <>

                  <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">

                    <AlertCircle
                      size={16}
                      className="text-red-500"
                    />

                  </div>

                  <div>

                    <p className="text-sm font-semibold text-red-600">
                      Budget limit almost reached
                    </p>

                    <p className="text-xs text-slate-400 mt-0.5">
                      Consider reducing your spending.
                    </p>

                  </div>

                </>

              ) : (

                <>

                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">

                    <TrendingUp
                      size={16}
                      className="text-[#10B981]"
                    />

                  </div>

                  <div>

                    <p className="text-sm font-semibold text-[#10B981]">
                      You're doing well
                    </p>

                    <p className="text-xs text-slate-400 mt-0.5">
                      Keep your spending within your budget.
                    </p>

                  </div>

                </>

              )}

            </div>

          </div>


          {/* QUICK ACTIONS */}

          <div className="bg-[#ECFDF5] rounded-2xl border border-emerald-100 p-6">

            <p className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
              Quick Action
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-1">
              Manage Expenses
            </h2>

            <p className="text-sm text-slate-500 mt-2 leading-6">
              Add, view and manage your expenses from one place.
            </p>


            <Link
              href="/pages/expenses/add-expense"
              className="mt-6 flex items-center justify-between w-full bg-[#0F172A] text-white rounded-xl px-4 py-3.5 text-sm font-semibold hover:bg-[#1E293B] transition"
            >

              <span className="flex items-center gap-2">

                <Plus size={17} />

                Add New Expense

              </span>

              <ArrowRight size={17} />

            </Link>


            <Link
              href="/pages/expenses/all-expense"
              className="mt-3 flex items-center justify-between w-full bg-white border border-emerald-100 text-[#0F172A] rounded-xl px-4 py-3.5 text-sm font-semibold hover:bg-emerald-50 transition"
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

        <section className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">


          {/* Section Header */}

          <div className="p-6 border-b border-slate-100">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">

              <div>

                <p className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                  Activity
                </p>

                <h2 className="text-xl font-bold text-[#0F172A] mt-1">
                  Recent Expenses
                </h2>

              </div>

              <Link
                href="/pages/expenses/all-expense"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#10B981] hover:text-[#059669] transition"
              >

                View All

                <ArrowRight size={15} />

              </Link>

            </div>

          </div>


          {/* Empty State */}

          {dashboard.recentExpenses.length === 0 ? (

            <div className="py-16 px-6 text-center">

              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto">

                <Receipt
                  size={27}
                  className="text-slate-400"
                />

              </div>

              <h3 className="text-lg font-bold text-[#0F172A] mt-5">
                No expenses yet
              </h3>

              <p className="text-sm text-slate-400 mt-2">
                Start tracking your spending by adding your first expense.
              </p>

              <Link
                href="/pages/expenses/add-expense"
                className="inline-flex items-center gap-2 mt-5 bg-[#0F172A] hover:bg-[#1E293B] text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
              >

                <Plus size={17} />

                Add Your First Expense

              </Link>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[700px]">

                <thead>

                  <tr className="bg-slate-50 border-b border-slate-100">

                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                      Expense
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                      Category
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                      Date
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-400">
                      Amount
                    </th>

                    <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-400">
                      Action
                    </th>

                  </tr>

                </thead>


                <tbody className="divide-y divide-slate-100">

                  {dashboard.recentExpenses.map((expense) => (

                    <tr
                      key={expense.id}
                      className="hover:bg-slate-50/70 transition"
                    >

                      {/* Expense */}

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500">

                            {getCategoryIcon(
                              expense.category
                            )}

                          </div>

                          <div>

                            <p className="text-sm font-semibold text-[#0F172A]">
                              {expense.title}
                            </p>

                            <p className="text-xs text-slate-400 mt-1">
                              Expense
                            </p>

                          </div>

                        </div>

                      </td>


                      {/* Category */}

                      <td className="px-6 py-4">

                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${getCategoryStyle(
                            expense.category
                          )}`}
                        >

                          {expense.category}

                        </span>

                      </td>


                      {/* Date */}

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-2 text-sm text-slate-500">

                          <CalendarDays size={15} />

                          {new Date(
                            expense.date
                          ).toLocaleDateString("en-IN")}

                        </div>

                      </td>


                      {/* Amount */}

                      <td className="px-6 py-4 text-right">

                        <span className="text-sm font-bold text-[#0F172A]">

                          ₹
                          {expense.amount.toLocaleString(
                            "en-IN"
                          )}

                        </span>

                      </td>


                      {/* Action */}

                      <td className="px-6 py-4 text-center">

                        <Link
                          href={`/pages/expenses/edit/${expense.id}`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 hover:bg-[#0F172A] text-slate-500 hover:text-white transition"
                          title="Edit expense"
                        >

                          <Pencil size={15} />

                        </Link>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </section>


        {/* =====================================================
            FOOTER
        ====================================================== */}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6">

          <p className="text-xs text-slate-400">
            Keep tracking. Keep improving.
          </p>

          <div className="flex items-center gap-2 text-xs text-slate-400">

            <span className="w-2 h-2 rounded-full bg-[#10B981]" />

            ExpenseFlow Dashboard

          </div>

        </div>

      </div>

    </main>
  );
}


// "use client";

// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";

// type Expense = {
//   id: string;
//   title: string;
//   amount: number;
//   category: string;
//   date: string;
// };

// type DashboardData = {
//   totalExpenses: number;
//   totalAmount: number;
//   todayExpense: number;
//   monthlyExpense: number;
//   budget: number;
//   remainingBudget: number;
//   recentExpenses: Expense[];
// };

// export default function Dashboard() {
//   const { data: session } = useSession();

//   const [dashboard, setDashboard] = useState<DashboardData>({
//     totalExpenses: 0,
//     totalAmount: 0,
//     todayExpense: 0,
//     monthlyExpense: 0,
//     budget: 0,
//     remainingBudget: 0,
//     recentExpenses: [],
//   });

//   const [loading, setLoading] = useState(true);

//   const getDashboardData = async () => {
//     try {
//       const response = await fetch("/api/dashboard", {
//         method: "GET",
//         cache: "no-store",
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setDashboard(data.dashboard);
//       } else {
//         console.error(data.message);
//       }
//     } catch (error) {
//       console.error("Dashboard Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getDashboardData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-100 flex justify-center items-center">
//         <p className="text-xl font-semibold text-gray-700">
//           Loading Dashboard...
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 md:p-8">

//       {/* ================= HEADER ================= */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">

//         <div>
//           <h1 className="text-3xl font-bold text-[#2E2910]">
//             Welcome, {session?.user?.name || "there"} 👋
//           </h1>

//           <p className="text-gray-600 mt-1">
//             Here is your expense summary
//           </p>
//         </div>

//         <Link href="/pages/expenses/add-expense">
//           <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg shadow-md transition duration-300">
//             ➕ Add Expense
//           </button>
//         </Link>
//       </div>


//       {/* ================= DASHBOARD CARDS ================= */}

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

//         {/* TOTAL EXPENSE */}
//         <div className="bg-blue-500 text-white rounded-xl p-6 shadow-lg">
//           <p className="text-sm font-medium">
//             Total Expenses
//           </p>

//           <h2 className="text-3xl font-bold mt-2">
//             ₹{dashboard.totalAmount.toLocaleString("en-IN")}
//           </h2>

//           <p className="mt-2 text-sm">
//             {dashboard.totalExpenses} Transactions
//           </p>
//         </div>


//         {/* TODAY'S EXPENSE */}
//         <div className="bg-green-500 text-white rounded-xl p-6 shadow-lg">
//           <p className="text-sm font-medium">
//             Today's Expenses
//           </p>

//           <h2 className="text-3xl font-bold mt-2">
//             ₹{dashboard.todayExpense.toLocaleString("en-IN")}
//           </h2>

//           <p className="mt-2 text-sm">
//             Spent today
//           </p>
//         </div>


//         {/* MONTHLY EXPENSE */}
//         <div className="bg-purple-500 text-white rounded-xl p-6 shadow-lg">
//           <p className="text-sm font-medium">
//             This Month
//           </p>

//           <h2 className="text-3xl font-bold mt-2">
//             ₹{dashboard.monthlyExpense.toLocaleString("en-IN")}
//           </h2>

//           <p className="mt-2 text-sm">
//             Monthly spending
//           </p>
//         </div>


//         {/* REMAINING BUDGET */}
//         <div className="bg-orange-500 text-white rounded-xl p-6 shadow-lg">
//           <p className="text-sm font-medium">
//             Remaining Budget
//           </p>

//           <h2 className="text-3xl font-bold mt-2">
//             ₹{dashboard.remainingBudget.toLocaleString("en-IN")}
//           </h2>

//           <p className="mt-2 text-sm">
//             Budget: ₹{dashboard.budget.toLocaleString("en-IN")}
//           </p>
//         </div>

//       </div>


//       {/* ================= BUDGET SUMMARY ================= */}

//       <div className="bg-white mt-8 rounded-xl shadow-lg p-6">

//         <div className="flex justify-between items-center mb-3">

//           <h2 className="text-xl font-bold text-[#2E2910]">
//             Monthly Budget
//           </h2>

//           <span className="font-semibold text-gray-700">
//             ₹{dashboard.monthlyExpense.toLocaleString("en-IN")} / ₹
//             {dashboard.budget.toLocaleString("en-IN")}
//           </span>

//         </div>


//         {/* Progress Bar */}

//         <div className="w-full bg-gray-200 rounded-full h-4">

//           <div
//             className="bg-blue-600 h-4 rounded-full transition-all duration-500"
//             style={{
//               width: `${
//                 dashboard.budget > 0
//                   ? Math.min(
//                       (dashboard.monthlyExpense /
//                         dashboard.budget) *
//                         100,
//                       100
//                     )
//                   : 0
//               }%`,
//             }}
//           ></div>

//         </div>


//         <p className="text-sm text-gray-500 mt-2">
//           {dashboard.budget > 0
//             ? Math.round(
//                 (dashboard.monthlyExpense /
//                   dashboard.budget) *
//                   100
//               )
//             : 0}
//           % of your monthly budget used
//         </p>

//       </div>


//       {/* ================= RECENT EXPENSES ================= */}

//       <div className="bg-white mt-8 rounded-xl shadow-lg p-6">

//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">

//           <h2 className="text-2xl font-bold text-[#2E2910]">
//             Recent Expenses
//           </h2>

//           <Link
//             href="/pages/expenses/all-expense"
//             className="text-blue-600 hover:text-blue-800 font-semibold"
//           >
//             View All →
//           </Link>

//         </div>


//         {dashboard.recentExpenses.length === 0 ? (

//           <div className="text-center py-10">

//             <p className="text-gray-500">
//               No expenses found.
//             </p>

//             <Link href="/pages/expenses/add-expense">

//               <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg">
//                 Add Your First Expense
//               </button>

//             </Link>

//           </div>

//         ) : (

//           <div className="overflow-x-auto">

//             <table className="w-full text-[#2E2910] border-collapse">

//               <thead>

//                 <tr className="bg-gray-200">

//                   <th className="p-3 text-left">
//                     Title
//                   </th>

//                   <th className="p-3 text-left">
//                     Amount
//                   </th>

//                   <th className="p-3 text-left">
//                     Category
//                   </th>

//                   <th className="p-3 text-left">
//                     Date
//                   </th>

//                   <th className="p-3 text-center">
//                     Action
//                   </th>

//                 </tr>

//               </thead>


//               <tbody>

//                 {dashboard.recentExpenses.map((expense) => (

//                   <tr
//                     key={expense.id}
//                     className="border-b hover:bg-gray-50"
//                   >

//                     <td className="p-3 font-medium">
//                       {expense.title}
//                     </td>


//                     <td className="p-3 font-semibold">
//                       ₹{expense.amount.toLocaleString("en-IN")}
//                     </td>


//                     <td className="p-3">

//                       <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
//                         {expense.category}
//                       </span>

//                     </td>


//                     <td className="p-3">

//                       {new Date(
//                         expense.date
//                       ).toLocaleDateString("en-IN")}

//                     </td>


//                     <td className="p-3 text-center">

//                       <Link
//                         href={`/pages/expenses/edit/${expense.id}`}
//                       >

//                         <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
//                           ✏️ Edit
//                         </button>

//                       </Link>

//                     </td>

//                   </tr>

//                 ))}

//               </tbody>

//             </table>

//           </div>

//         )}

//       </div>

//     </div>
//   );
// }

// // "use client";

// // import Link from "next/link";
// // import { useEffect, useState } from "react";

// // type Expense = {
// //   id: string;
// //   title: string;
// //   amount: number;
// //   category: string;
// //   date: string;
// // };

// // type DashboardData = {
// //   totalExpenses: number;
// //   totalAmount: number;
// //   todayExpense: number;
// //   monthlyExpense: number;
// //   recentExpenses: Expense[];
// // };

// // export default function Dashboard() {
// //   const [dashboard, setDashboard] = useState<DashboardData>({
// //     totalExpenses: 0,
// //     totalAmount: 0,
// //     todayExpense: 0,
// //     monthlyExpense: 0,
// //     recentExpenses: [],
// //   });

// //   const [loading, setLoading] = useState(true);

// //   const getDashboardData = async () => {
// //     try {
// //       const response = await fetch("/api/dashboard", {
// //         method: "GET",
// //         cache: "no-store",
// //       });

// //       const data = await response.json();

// //       if (response.ok) {
// //         setDashboard(data.dashboard);
// //       } else {
// //         console.error(data.message);
// //       }
// //     } catch (error) {
// //       console.error("Dashboard Error:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     getDashboardData();
// //   }, []);

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen bg-gray-100 flex justify-center items-center">
// //         <p className="text-xl font-semibold text-gray-700">
// //           Loading Dashboard...
// //         </p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-100 p-8">
// //       {/* Header */}
// //       <div className="flex justify-between items-center mb-8">
// //         <h1 className="text-3xl font-bold text-[#2E2910]">
// //           Welcome, Nikita 👋
// //         </h1>

// //         <div className="flex gap-3">
// //           {/* Add Expense */}
// //           <Link href="/pages/expenses/add-expense">
// //             <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg shadow-md transition duration-300">
// //               ➕ Add Expense
// //             </button>
// //           </Link>

          
// //         </div>
// //       </div>

// //       {/* Dashboard Cards */}
// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //         {/* Total Expense */}
// //         <div className="bg-blue-500 text-white rounded-lg p-6 shadow-lg">
// //           <h2 className="text-lg">Total Expense</h2>

// //           <p className="text-3xl font-bold mt-2">₹{dashboard.totalAmount}</p>

// //           <p className="mt-2">{dashboard.totalExpenses} Transactions</p>
// //         </div>

// //         {/* Today's Expense */}
// //         <div className="bg-green-500 text-white rounded-lg p-6 shadow-lg">
// //           <h2 className="text-lg">Today's Expense</h2>

// //           <p className="text-3xl font-bold mt-2">₹{dashboard.todayExpense}</p>
// //         </div>

// //         {/* This Month */}
// //         <div className="bg-purple-500 text-white rounded-lg p-6 shadow-lg">
// //           <h2 className="text-lg">This Month Expense</h2>

// //           <p className="text-3xl font-bold mt-2">₹{dashboard.monthlyExpense}</p>
// //         </div>
// //       </div>

// //       {/* Recent Expenses */}
// //       <div className="bg-white mt-10 rounded-lg shadow-lg p-6">
// //         <h2 className="text-2xl font-bold mb-4 text-[#2E2910]">
// //           Recent Expenses
// //         </h2>

// //         {dashboard.recentExpenses.length === 0 ? (
// //           <p className="text-gray-500 text-center py-6">No expenses found.</p>
// //         ) : (
// //           <div className="overflow-x-auto">
// //             <table className="w-full text-[#2E2910] border-collapse">
// //               <thead>
// //                 <tr className="bg-gray-200">
// //                   <th className="p-3">Title</th>

// //                   <th className="p-3">Amount</th>

// //                   <th className="p-3">Category</th>

// //                   <th className="p-3">Date</th>

// //                   <th className="p-3">Actions</th>
// //                 </tr>
// //               </thead>

// //               <tbody>
// //                 {dashboard.recentExpenses.map((expense) => (
// //                   <tr key={expense.id} className="text-center border-b">
// //                     <td className="p-3">{expense.title}</td>

// //                     <td className="p-3">₹{expense.amount}</td>

// //                     <td className="p-3">{expense.category}</td>

// //                     <td className="p-3">
// //                       {new Date(expense.date).toLocaleDateString("en-IN")}
// //                     </td>

// //                     <td className="p-3">
// //                       <Link href={`/pages/expenses/edit/${expense.id}`}>
// //                         <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
// //                           ✏️ Edit
// //                         </button>
// //                       </Link>
// //                     </td>

// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

