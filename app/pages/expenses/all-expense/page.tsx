"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  CreditCard,
  Edit3,
  Eye,
  FileText,
  Filter,
  IndianRupee,
  Plus,
  Receipt,
  Search,
  ShoppingBag,
  Trash2,
  Wallet,
  X,
  Utensils,
  Car,
  BookOpen,
  Home,
  Smartphone,
  MoreHorizontal,
} from "lucide-react";

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  paymentMethod: string;
  description?: string | null;
  createdAt: string;
}

export default function AllExpensesPage() {
  const router = useRouter();

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  // =========================================================
  // FETCH EXPENSES
  // =========================================================

  const fetchExpenses = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/expenses/all-expense",
        {
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch expenses");
      }

      const data = await response.json();

      setExpenses(data.expenses || data || []);
    } catch (error) {
      console.error("Fetch Expense Error:", error);

      Swal.fire({
        icon: "error",
        title: "Unable to load expenses",
        text: "Expenses load nahi ho paaye.",
        background: "#111111",
        color: "#ffffff",
        confirmButtonColor: "#10B981",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // =========================================================
  // DELETE
  // =========================================================

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Delete this expense?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#27272a",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
      reverseButtons: true,
      background: "#111111",
      color: "#ffffff",
    });

    if (!result.isConfirmed) return;

    try {
      const response = await fetch(
        `/api/expenses/${id}`,
        {
          method: "DELETE",
        }
      );

      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          "API se valid JSON response nahi mila."
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Expense delete nahi ho paaya."
        );
      }

      setExpenses((previous) =>
        previous.filter(
          (expense) => expense.id !== id
        )
      );

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text:
          data.message ||
          "Expense successfully deleted.",
        timer: 1400,
        showConfirmButton: false,
        background: "#111111",
        color: "#ffffff",
      });
    } catch (error) {
      console.error(
        "Delete Expense Error:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text:
          error instanceof Error
            ? error.message
            : "Expense delete nahi ho paaya.",
        background: "#111111",
        color: "#ffffff",
        confirmButtonColor: "#10B981",
      });
    }
  };

  // =========================================================
  // CATEGORIES
  // =========================================================

  const categories = useMemo(() => {
    return [
      "All",
      ...Array.from(
        new Set(
          expenses.map(
            (expense) => expense.category
          )
        )
      ),
    ];
  }, [expenses]);

  // =========================================================
  // FILTER
  // =========================================================

  const filteredExpenses = useMemo(() => {
    const searchText =
      search.trim().toLowerCase();

    return expenses.filter((expense) => {
      const matchesSearch =
        expense.title
          .toLowerCase()
          .includes(searchText) ||
        expense.category
          .toLowerCase()
          .includes(searchText) ||
        expense.paymentMethod
          .toLowerCase()
          .includes(searchText);

      const matchesCategory =
        selectedCategory === "All" ||
        expense.category === selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    });
  }, [
    expenses,
    search,
    selectedCategory,
  ]);

  // =========================================================
  // TOTALS
  // =========================================================

  const totalAmount = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount),
    0
  );

  const filteredAmount =
    filteredExpenses.reduce(
      (total, expense) =>
        total + Number(expense.amount),
      0
    );

  const averageExpense =
    expenses.length > 0
      ? totalAmount / expenses.length
      : 0;

  // =========================================================
  // DATE
  // =========================================================

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // =========================================================
  // CATEGORY STYLE
  // =========================================================

  const getCategoryStyle = (
    category: string
  ) => {
    const styles: Record<string, string> = {
      Food:
        "bg-orange-500/10 text-orange-400 border-orange-500/20",

      Travel:
        "bg-blue-500/10 text-blue-400 border-blue-500/20",

      Books:
        "bg-purple-500/10 text-purple-400 border-purple-500/20",

      Hostel:
        "bg-pink-500/10 text-pink-400 border-pink-500/20",

      Shopping:
        "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",

      Fees:
        "bg-red-500/10 text-red-400 border-red-500/20",

      Recharge:
        "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",

      Others:
        "bg-zinc-800 text-zinc-400 border-zinc-700",
    };

    return (
      styles[category] ||
      "bg-zinc-800 text-zinc-400 border-zinc-700"
    );
  };

  // =========================================================
  // CATEGORY ICON
  // =========================================================

  const getCategoryIcon = (
    category: string
  ) => {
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

    if (value.includes("book")) {
      return <BookOpen size={17} />;
    }

    if (
      value.includes("hostel") ||
      value.includes("home")
    ) {
      return <Home size={17} />;
    }

    if (
      value.includes("recharge") ||
      value.includes("mobile")
    ) {
      return <Smartphone size={17} />;
    }

    if (value.includes("shopping")) {
      return <ShoppingBag size={17} />;
    }

    return <Receipt size={17} />;
  };

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <main className="min-h-screen bg-[#080808] text-zinc-100">

      <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <div className="mb-3 flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#10B981]/20 bg-[#10B981]/10">
                <Wallet
                  size={19}
                  className="text-[#10B981]"
                />
              </div>

              <div className="flex items-center gap-2">

                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">
                  ExpenseFlow
                </span>

                <span className="text-zinc-700">
                  /
                </span>

                <span className="text-xs uppercase tracking-wider text-zinc-600">
                  Transactions
                </span>

              </div>

            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              All Expenses
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
              Track, manage and understand
              where your money goes.
            </p>

          </div>

          <button
            onClick={() =>
              router.push(
                "/pages/expenses/add-expense"
              )
            }
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 text-sm font-bold text-black shadow-[0_0_25px_rgba(16,185,129,0.12)] transition-all hover:-translate-y-0.5 hover:bg-[#059669] hover:shadow-[0_0_35px_rgba(16,185,129,0.2)]"
          >
            <Plus size={18} />
            Add Expense
          </button>

        </div>

        {/* =====================================================
            STAT CARDS
        ====================================================== */}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* TOTAL */}

          <StatCard
            title="Total Spending"
            value={`₹${totalAmount.toLocaleString(
              "en-IN",
              {
                maximumFractionDigits: 2,
              }
            )}`}
            description="Overall expense"
            icon={
              <IndianRupee
                size={20}
              />
            }
            iconClass="bg-[#10B981]/10 text-[#10B981]"
            accent
          />

          {/* TRANSACTIONS */}

          <StatCard
            title="Transactions"
            value={expenses.length.toString()}
            description="Total recorded expenses"
            icon={
              <Receipt size={20} />
            }
            iconClass="bg-blue-500/10 text-blue-400"
          />

          {/* AVERAGE */}

          <StatCard
            title="Average Expense"
            value={`₹${averageExpense.toLocaleString(
              "en-IN",
              {
                maximumFractionDigits: 0,
              }
            )}`}
            description="Average per transaction"
            icon={
              <ArrowDownRight
                size={20}
              />
            }
            iconClass="bg-purple-500/10 text-purple-400"
          />

          {/* CATEGORIES */}

          <StatCard
            title="Categories"
            value={(categories.length - 1).toString()}
            description="Spending categories"
            icon={
              <ShoppingBag
                size={20}
              />
            }
            iconClass="bg-orange-500/10 text-orange-400"
          />

        </div>

        {/* =====================================================
            MAIN TRANSACTION PANEL
        ====================================================== */}

        <section className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111111] shadow-[0_25px_80px_rgba(0,0,0,0.25)]">

          {/* PANEL HEADER */}

          <div className="border-b border-zinc-800 p-5 sm:p-6">

            <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">

              <div>

                <div className="flex items-center gap-2">

                  <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />

                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">
                    Activity
                  </p>

                </div>

                <h2 className="mt-2 text-xl font-bold text-white">
                  Transaction History
                </h2>

                <p className="mt-1 text-sm text-zinc-600">
                  {filteredExpenses.length} expenses
                  found
                  {selectedCategory !==
                    "All" &&
                    ` in ${selectedCategory}`}
                </p>

              </div>

              {/* SEARCH + FILTER */}

              <div className="flex flex-col gap-3 sm:flex-row">

                {/* SEARCH */}

                <div className="relative sm:w-[330px]">

                  <Search
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) =>
                      setSearch(
                        e.target.value
                      )
                    }
                    placeholder="Search expenses..."
                    className="h-11 w-full rounded-xl border border-zinc-800 bg-[#0b0b0b] pl-11 pr-10 text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-[#10B981]/40 focus:bg-[#0d120f] focus:ring-4 focus:ring-[#10B981]/5"
                  />

                  {search && (
                    <button
                      onClick={() =>
                        setSearch("")
                      }
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-600 transition hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  )}

                </div>

                {/* FILTER */}

                <div className="relative">

                  <Filter
                    size={15}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                  <select
                    value={
                      selectedCategory
                    }
                    onChange={(e) =>
                      setSelectedCategory(
                        e.target.value
                      )
                    }
                    className="h-11 min-w-[190px] appearance-none rounded-xl border border-zinc-800 bg-[#0b0b0b] pl-10 pr-10 text-sm font-medium text-zinc-300 outline-none transition focus:border-[#10B981]/40 focus:ring-4 focus:ring-[#10B981]/5"
                  >
                    {categories.map(
                      (category) => (
                        <option
                          key={category}
                          value={category}
                          className="bg-[#111111] text-white"
                        >
                          {category ===
                          "All"
                            ? "All Categories"
                            : category}
                        </option>
                      )
                    )}
                  </select>

                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                </div>

              </div>

            </div>

          </div>

          {/* ===================================================
              LOADING
          ==================================================== */}

          {loading && (
            <div className="p-20 text-center">

              <div className="mx-auto mb-5 h-11 w-11 animate-spin rounded-full border-4 border-zinc-800 border-t-[#10B981]" />

              <p className="text-sm font-medium text-zinc-500">
                Loading your expenses...
              </p>

            </div>
          )}

          {/* ===================================================
              EMPTY STATE
          ==================================================== */}

          {!loading &&
            filteredExpenses.length ===
              0 && (
              <div className="flex flex-col items-center justify-center px-6 py-20 text-center">

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-800 bg-[#0b0b0b]">
                  <Receipt
                    size={28}
                    className="text-zinc-600"
                  />
                </div>

                <h3 className="text-lg font-bold text-white">
                  No expenses found
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-600">
                  {expenses.length ===
                  0
                    ? "You haven't added any expenses yet. Start tracking your spending today."
                    : "Try changing your search or category filter."}
                </p>

                {expenses.length ===
                  0 && (
                  <button
                    onClick={() =>
                      router.push(
                        "/pages/expenses/add-expense"
                      )
                    }
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#059669]"
                  >
                    <Plus size={17} />
                    Add First Expense
                  </button>
                )}

              </div>
            )}

          {/* ===================================================
              TABLE
          ==================================================== */}

          {!loading &&
            filteredExpenses.length >
              0 && (
              <>

                <div className="overflow-x-auto">

                  <table className="w-full min-w-[1050px]">

                    <thead>

                      <tr className="border-b border-zinc-800 bg-[#0d0d0d]">

                        <TableHeader>
                          Expense
                        </TableHeader>

                        <TableHeader>
                          Amount
                        </TableHeader>

                        <TableHeader>
                          Category
                        </TableHeader>

                        <TableHeader>
                          Payment
                        </TableHeader>

                        <TableHeader>
                          Date
                        </TableHeader>

                        <TableHeader align="right">
                          Actions
                        </TableHeader>

                      </tr>

                    </thead>

                    <tbody className="divide-y divide-zinc-800">

                      {filteredExpenses.map(
                        (expense) => (
                          <tr
                            key={
                              expense.id
                            }
                            className="group transition hover:bg-[#151515]"
                          >

                            {/* EXPENSE */}

                            <td className="px-6 py-5">

                              <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-[#0b0b0b] text-zinc-500 transition group-hover:border-[#10B981]/20 group-hover:bg-[#10B981]/10 group-hover:text-[#10B981]">
                                  {getCategoryIcon(
                                    expense.category
                                  )}
                                </div>

                                <div className="min-w-0">

                                  <p className="truncate font-semibold text-zinc-200">
                                    {
                                      expense.title
                                    }
                                  </p>

                                  {expense.description ? (
                                    <p className="mt-1 max-w-[220px] truncate text-xs text-zinc-600">
                                      {
                                        expense.description
                                      }
                                    </p>
                                  ) : (
                                    <p className="mt-1 text-xs text-zinc-700">
                                      Expense
                                      record
                                    </p>
                                  )}

                                </div>

                              </div>

                            </td>

                            {/* AMOUNT */}

                            <td className="px-6 py-5">

                              <span className="font-bold text-white">
                                − ₹
                                {Number(
                                  expense.amount
                                ).toLocaleString(
                                  "en-IN",
                                  {
                                    maximumFractionDigits: 2,
                                  }
                                )}
                              </span>

                            </td>

                            {/* CATEGORY */}

                            <td className="px-6 py-5">

                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${getCategoryStyle(
                                  expense.category
                                )}`}
                              >
                                {getCategoryIcon(
                                  expense.category
                                )}

                                {
                                  expense.category
                                }
                              </span>

                            </td>

                            {/* PAYMENT */}

                            <td className="px-6 py-5">

                              <div className="flex items-center gap-2 text-sm text-zinc-500">

                                <CreditCard
                                  size={16}
                                  className="text-zinc-700"
                                />

                                {
                                  expense.paymentMethod
                                }

                              </div>

                            </td>

                            {/* DATE */}

                            <td className="px-6 py-5">

                              <div className="flex items-center gap-2 text-sm text-zinc-500">

                                <CalendarDays
                                  size={16}
                                  className="text-zinc-700"
                                />

                                {formatDate(
                                  expense.date
                                )}

                              </div>

                            </td>

                            {/* ACTIONS */}

                            <td className="px-6 py-5">

                              <div className="flex justify-end gap-2">

                                {/* VIEW */}

                                <button
                                  title="View expense"
                                  onClick={() =>
                                    router.push(
                                      `/pages/expenses/view/${expense.id}`
                                    )
                                  }
                                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#0b0b0b] text-zinc-500 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
                                >
                                  <Eye
                                    size={16}
                                  />
                                </button>

                                {/* EDIT */}

                                <button
                                  title="Edit expense"
                                  onClick={() =>
                                    router.push(
                                      `/pages/expenses/edit/${expense.id}`
                                    )
                                  }
                                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/10 bg-blue-500/10 text-blue-400 transition hover:bg-blue-500/20"
                                >
                                  <Edit3
                                    size={16}
                                  />
                                </button>

                                {/* DELETE */}

                                <button
                                  title="Delete expense"
                                  onClick={() =>
                                    handleDelete(
                                      expense.id
                                    )
                                  }
                                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-500/10 bg-red-500/10 text-red-400 transition hover:bg-red-500/20"
                                >
                                  <Trash2
                                    size={16}
                                  />
                                </button>

                              </div>

                            </td>

                          </tr>
                        )
                      )}

                    </tbody>

                  </table>

                </div>

                {/* TABLE FOOTER */}

                <div className="flex flex-col gap-3 border-t border-zinc-800 bg-[#0d0d0d] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">

                  <p className="text-xs text-zinc-600">

                    Showing{" "}

                    <span className="font-semibold text-zinc-400">
                      {
                        filteredExpenses.length
                      }
                    </span>

                    {" "}of{" "}

                    <span className="font-semibold text-zinc-400">
                      {expenses.length}
                    </span>

                    {" "}expenses

                  </p>

                  <p className="text-xs text-zinc-600">

                    Filtered total:{" "}

                    <span className="font-bold text-[#10B981]">
                      ₹
                      {filteredAmount.toLocaleString(
                        "en-IN"
                      )}
                    </span>

                  </p>

                </div>

              </>
            )}

        </section>

        {/* =====================================================
            FOOTER
        ====================================================== */}

        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-zinc-700 sm:flex-row">

          <p>
            Manage your money. Build better
            habits.
          </p>

          <div className="flex items-center gap-2">

            <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />

            ExpenseFlow

          </div>

        </div>

      </div>
    </main>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  title,
  value,
  description,
  icon,
  iconClass,
  accent = false,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  iconClass: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border bg-[#111111] p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-[#141414] ${
        accent
          ? "border-[#10B981]/20"
          : "border-zinc-800"
      }`}
    >

      {accent && (
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#10B981]/5 blur-2xl" />
      )}

      <div className="relative flex items-start justify-between">

        <div>

          <p className="text-sm font-medium text-zinc-500">
            {title}
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
            {value}
          </h2>

        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>

      </div>

      <div
        className={`mt-4 flex items-center gap-1 text-xs font-medium ${
          accent
            ? "text-[#10B981]"
            : "text-zinc-600"
        }`}
      >
        {accent && (
          <ArrowUpRight size={14} />
        )}

        {description}
      </div>

    </div>
  );
}

/* =========================================================
   TABLE HEADER
========================================================= */

function TableHeader({
  children,
  align = "left",
}: {
  children: React.ReactNode;
  align?: "left" | "right";
}) {
  return (
    <th
      className={`px-6 py-4 text-${align} text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-600`}
    >
      {children}
    </th>
  );
}


