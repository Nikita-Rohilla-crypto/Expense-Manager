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
  const [selectedCategory, setSelectedCategory] = useState("All");

  // =========================
  // FETCH EXPENSES
  // =========================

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
        confirmButtonColor: "#111827",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // =========================
  // DELETE
  // =========================

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Delete this expense?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#94a3b8",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
      reverseButtons: true,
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
          data.message || "Expense delete nahi ho paaya."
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
      });
    } catch (error) {
      console.error("Delete Expense Error:", error);

      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text:
          error instanceof Error
            ? error.message
            : "Expense delete nahi ho paaya.",
        confirmButtonColor: "#111827",
      });
    }
  };

  // =========================
  // CATEGORIES
  // =========================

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

  // =========================
  // FILTER
  // =========================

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

  // =========================
  // TOTALS
  // =========================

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

  // =========================
  // DATE FORMAT
  // =========================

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

  // =========================
  // CATEGORY STYLE
  // =========================

  const getCategoryStyle = (
    category: string
  ) => {
    const styles: Record<
      string,
      string
    > = {
      Food:
        "bg-orange-50 text-orange-700 ring-orange-100",
      Travel:
        "bg-blue-50 text-blue-700 ring-blue-100",
      Books:
        "bg-purple-50 text-purple-700 ring-purple-100",
      Hostel:
        "bg-pink-50 text-pink-700 ring-pink-100",
      Shopping:
        "bg-indigo-50 text-indigo-700 ring-indigo-100",
      Fees:
        "bg-red-50 text-red-700 ring-red-100",
      Recharge:
        "bg-emerald-50 text-emerald-700 ring-emerald-100",
      Others:
        "bg-slate-50 text-slate-700 ring-slate-100",
    };

    return (
      styles[category] ||
      "bg-slate-50 text-slate-700 ring-slate-100"
    );
  };

  // =========================
  // PAGE
  // =========================

  return (
    <main className="min-h-screen bg-[#F5F7FA] text-slate-900">

      <div className="mx-auto max-w-[1450px] px-4 py-6 sm:px-6 lg:px-8">

        {/* =========================================
            TOP BAR
        ========================================= */}

        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="mb-2 flex items-center gap-2">

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900">
                <Wallet
                  size={18}
                  className="text-emerald-400"
                />
              </div>

              <span className="text-sm font-bold tracking-wide text-slate-500">
                EXPENSE MANAGER
              </span>

            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Expenses
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Track, manage and understand
              your spending.
            </p>
          </div>

          <button
            onClick={() =>
              router.push(
                "/pages/expenses/add-expense"
              )
            }
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-all hover:-translate-y-0.5 hover:bg-slate-800"
          >
            <Plus size={18} />
            Add Expense
          </button>

        </div>

        {/* =========================================
            STAT CARDS
        ========================================= */}

        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* TOTAL */}

          <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-start justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Spending
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                  ₹
                  {totalAmount.toLocaleString(
                    "en-IN",
                    {
                      maximumFractionDigits: 2,
                    }
                  )}
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
                <IndianRupee
                  size={20}
                  className="text-emerald-600"
                />
              </div>

            </div>

            <div className="mt-4 flex items-center gap-1 text-xs font-medium text-emerald-600">
              <ArrowUpRight size={14} />
              Overall expense
            </div>

          </div>

          {/* COUNT */}

          <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-start justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Transactions
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                  {expenses.length}
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                <Receipt
                  size={20}
                  className="text-blue-600"
                />
              </div>

            </div>

            <div className="mt-4 text-xs font-medium text-slate-400">
              Total recorded expenses
            </div>

          </div>

          {/* AVERAGE */}

          <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-start justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Average Expense
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                  ₹
                  {averageExpense.toLocaleString(
                    "en-IN",
                    {
                      maximumFractionDigits: 0,
                    }
                  )}
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50">
                <ArrowDownRight
                  size={20}
                  className="text-violet-600"
                />
              </div>

            </div>

            <div className="mt-4 text-xs font-medium text-slate-400">
              Per transaction
            </div>

          </div>

          {/* CATEGORIES */}

          <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">

            <div className="flex items-start justify-between">

              <div>
                <p className="text-sm font-medium text-slate-500">
                  Categories
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                  {categories.length - 1}
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50">
                <ShoppingBag
                  size={20}
                  className="text-orange-600"
                />
              </div>

            </div>

            <div className="mt-4 text-xs font-medium text-slate-400">
              Spending categories
            </div>

          </div>

        </div>

        {/* =========================================
            MAIN PANEL
        ========================================= */}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* TOOLBAR */}

          <div className="border-b border-slate-100 p-5 sm:p-6">

            <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">

              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Transaction History
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {filteredExpenses.length} expenses
                  found
                  {selectedCategory !==
                    "All" &&
                    ` in ${selectedCategory}`}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">

                {/* SEARCH */}

                <div className="relative sm:w-[330px]">

                  <Search
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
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
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-10 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                  />

                  {search && (
                    <button
                      onClick={() =>
                        setSearch("")
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      <X size={16} />
                    </button>
                  )}

                </div>

                {/* FILTER */}

                <div className="relative">

                  <Filter
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    value={selectedCategory}
                    onChange={(e) =>
                      setSelectedCategory(
                        e.target.value
                      )
                    }
                    className="h-11 min-w-[190px] appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-10 text-sm font-medium text-slate-700 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                  >
                    {categories.map(
                      (category) => (
                        <option
                          key={category}
                          value={category}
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
                    size={16}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                </div>

              </div>

            </div>

          </div>

          {/* =========================================
              LOADING
          ========================================= */}

          {loading && (
            <div className="p-16 text-center">

              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-emerald-500" />

              <p className="text-sm font-medium text-slate-500">
                Loading your expenses...
              </p>

            </div>
          )}

          {/* =========================================
              EMPTY STATE
          ========================================= */}

          {!loading &&
            filteredExpenses.length === 0 && (
              <div className="flex flex-col items-center justify-center px-6 py-20 text-center">

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
                  <Receipt
                    size={28}
                    className="text-slate-400"
                  />
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  No expenses found
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  {expenses.length === 0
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
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <Plus size={17} />
                    Add First Expense
                  </button>
                )}

              </div>
            )}

          {/* =========================================
              TABLE
          ========================================= */}

          {!loading &&
            filteredExpenses.length >
              0 && (
              <>

                {/* TABLE */}

                <div className="overflow-x-auto">

                  <table className="w-full min-w-[1050px]">

                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/70">

                        <th className="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Expense
                        </th>

                        <th className="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Amount
                        </th>

                        <th className="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Category
                        </th>

                        <th className="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Payment
                        </th>

                        <th className="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Date
                        </th>

                        <th className="px-6 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Actions
                        </th>

                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">

                      {filteredExpenses.map(
                        (expense) => (
                          <tr
                            key={expense.id}
                            className="group transition hover:bg-slate-50/70"
                          >

                            {/* EXPENSE */}

                            <td className="px-6 py-5">

                              <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition group-hover:bg-emerald-50 group-hover:text-emerald-600">
                                  <FileText
                                    size={19}
                                  />
                                </div>

                                <div className="min-w-0">

                                  <p className="truncate font-semibold text-slate-900">
                                    {expense.title}
                                  </p>

                                  {expense.description ? (
                                    <p className="mt-0.5 max-w-[220px] truncate text-xs text-slate-400">
                                      {
                                        expense.description
                                      }
                                    </p>
                                  ) : (
                                    <p className="mt-0.5 text-xs text-slate-400">
                                      Expense
                                      record
                                    </p>
                                  )}

                                </div>

                              </div>

                            </td>

                            {/* AMOUNT */}

                            <td className="px-6 py-5">

                              <span className="font-bold text-slate-900">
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
                                className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${getCategoryStyle(
                                  expense.category
                                )}`}
                              >
                                {
                                  expense.category
                                }
                              </span>

                            </td>

                            {/* PAYMENT */}

                            <td className="px-6 py-5">

                              <div className="flex items-center gap-2 text-sm text-slate-600">

                                <CreditCard
                                  size={16}
                                  className="text-slate-400"
                                />

                                {
                                  expense.paymentMethod
                                }

                              </div>

                            </td>

                            {/* DATE */}

                            <td className="px-6 py-5">

                              <div className="flex items-center gap-2 text-sm text-slate-600">

                                <CalendarDays
                                  size={16}
                                  className="text-slate-400"
                                />

                                {formatDate(
                                  expense.date
                                )}

                              </div>

                            </td>

                            {/* ACTIONS */}

                            <td className="px-6 py-5">

                              <div className="flex justify-end gap-2">

                                <button
                                  title="View expense"
                                  onClick={() =>
                                    router.push(
                                      `/pages/expenses/view/${expense.id}`
                                    )
                                  }
                                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
                                >
                                  <Eye
                                    size={16}
                                  />
                                </button>

                                <button
                                  title="Edit expense"
                                  onClick={() =>
                                    router.push(
                                      `/pages/expenses/edit/${expense.id}`
                                    )
                                  }
                                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-600 transition hover:bg-blue-100"
                                >
                                  <Edit3
                                    size={16}
                                  />
                                </button>

                                <button
                                  title="Delete expense"
                                  onClick={() =>
                                    handleDelete(
                                      expense.id
                                    )
                                  }
                                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 transition hover:bg-red-100 hover:text-red-600"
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

                {/* FOOTER */}

                <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">

                  <p className="text-xs text-slate-500">
                    Showing{" "}
                    <span className="font-semibold text-slate-700">
                      {filteredExpenses.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-slate-700">
                      {expenses.length}
                    </span>{" "}
                    expenses
                  </p>

                  <p className="text-xs text-slate-500">
                    Filtered total:{" "}
                    <span className="font-bold text-slate-800">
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

        {/* =========================================
            FOOTER
        ========================================= */}

        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-400 sm:flex-row">

          <p>
            Manage your money. Build better
            habits.
          </p>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Expense Manager
          </div>

        </div>

      </div>
    </main>
  );
}


// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Swal from "sweetalert2";

// interface Expense {
//   id: string;
//   title: string;
//   amount: number;
//   category: string;
//   date: string;
//   paymentMethod: string;
//   description?: string | null;
//   createdAt: string;
// }

// export default function AllExpensesPage() {
//   const router = useRouter();

//   const [expenses, setExpenses] = useState<Expense[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   // =========================
//   // GET ALL EXPENSES
//   // =========================
//   const fetchExpenses = async () => {
//     try {
//       setLoading(true);

//       const response = await fetch("/api/expenses/all-expense");

//       if (!response.ok) {
//         throw new Error("Failed to fetch expenses");
//       }

//       const data = await response.json();

//       // Agar API { expenses: [...] } return karti hai
//       setExpenses(data.expenses || data);
//     } catch (error) {
//       console.error("Fetch Expense Error:", error);

//       Swal.fire({
//         icon: "error",
//         title: "Error",
//         text: "Expenses load nahi ho paaye.",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchExpenses();
//   }, []);

//   // =========================
//   // DELETE EXPENSE
//   // =========================
//   const handleDelete = async (id: string) => {
//     const result = await Swal.fire({
//       title: "Delete Expense?",
//       text: "Kya aap is expense ko delete karna chahte hain?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#dc2626",
//       cancelButtonColor: "#6b7280",
//       confirmButtonText: "Yes, Delete",
//       cancelButtonText: "Cancel",
//     });

//     if (!result.isConfirmed) {
//       return;
//     }

//     try {
//       // IMPORTANT:
//       // API file:
//       // app/api/expense/[id]/route.ts
//       const response = await fetch(`/api/expenses/${id}`, {
//         method: "DELETE",
//       });

//       // Pehle response text lo
//       // Isse HTML response hone par JSON error nahi aayega
//       const responseText = await response.text();

//       let data;

//       try {
//         data = JSON.parse(responseText);
//       } catch {
//         console.error("API returned non-JSON response:", responseText);

//         throw new Error(
//           "API se JSON response nahi mila. API URL ya route check karein."
//         );
//       }

//       if (!response.ok) {
//         throw new Error(
//           data.message || "Expense delete nahi ho paaya"
//         );
//       }

//       // UI se deleted expense remove karo
//       setExpenses((previousExpenses) =>
//         previousExpenses.filter(
//           (expense) => expense.id !== id
//         )
//       );

//       Swal.fire({
//         icon: "success",
//         title: "Deleted!",
//         text:
//           data.message ||
//           "Expense successfully delete ho gaya.",
//         timer: 1500,
//         showConfirmButton: false,
//       });
//     } catch (error) {
//       console.error("Delete Expense Error:", error);

//       Swal.fire({
//         icon: "error",
//         title: "Delete Failed",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Expense delete nahi ho paaya.",
//       });
//     }
//   };

//   // =========================
//   // GET UNIQUE CATEGORIES
//   // =========================
//   const categories = [
//     "All",
//     ...Array.from(
//       new Set(
//         expenses.map(
//           (expense) => expense.category
//         )
//       )
//     ),
//   ];

//   // =========================
//   // SEARCH + CATEGORY FILTER
//   // =========================
//   const filteredExpenses = expenses.filter(
//     (expense) => {
//       const searchText =
//         search.toLowerCase();

//       const matchesSearch =
//         expense.title
//           .toLowerCase()
//           .includes(searchText) ||
//         expense.category
//           .toLowerCase()
//           .includes(searchText) ||
//         expense.paymentMethod
//           .toLowerCase()
//           .includes(searchText);

//       const matchesCategory =
//         selectedCategory === "All" ||
//         expense.category ===
//           selectedCategory;

//       return (
//         matchesSearch &&
//         matchesCategory
//       );
//     }
//   );

//   // =========================
//   // TOTAL AMOUNT
//   // =========================
//   const totalAmount =
//     filteredExpenses.reduce(
//       (total, expense) =>
//         total +
//         Number(expense.amount),
//       0
//     );

//   // =========================
//   // DATE FORMAT
//   // =========================
//   const formatDate = (
//     date: string
//   ) => {
//     return new Date(
//       date
//     ).toLocaleDateString(
//       "en-IN",
//       {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       }
//     );
//   };

//   // =========================
//   // PAGE
//   // =========================
//   return (
//     <div className="min-h-screen bg-gray-100 p-4 md:p-8">
//       <div className="mx-auto max-w-7xl">

//         {/* HEADER */}
//         <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

//           <div>
//             <h1 className="text-3xl font-bold text-gray-800">
//               All Expenses
//             </h1>

//             <p className="mt-1 text-gray-500">
//               View and manage all your expenses
//             </p>
//           </div>

//           <button
//             onClick={() =>
//               router.push(
//                 "/pages/expenses/add-expense"
//               )
//             }
//             className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
//           >
//             + Add Expense
//           </button>
//         </div>

//         {/* SUMMARY */}
//         <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">

//           <div className="rounded-xl bg-white p-5 shadow-sm">
//             <p className="text-sm font-medium text-gray-500">
//               Total Expenses
//             </p>

//             <h2 className="mt-2 text-2xl font-bold text-gray-800">
//               {filteredExpenses.length}
//             </h2>
//           </div>

//           <div className="rounded-xl bg-white p-5 shadow-sm">
//             <p className="text-sm font-medium text-gray-500">
//               Total Amount
//             </p>

//             <h2 className="mt-2 text-2xl font-bold text-green-600">
//               ₹
//               {totalAmount.toLocaleString(
//                 "en-IN"
//               )}
//             </h2>
//           </div>

//           <div className="rounded-xl bg-white p-5 shadow-sm">
//             <p className="text-sm font-medium text-gray-500">
//               Categories
//             </p>

//             <h2 className="mt-2 text-2xl font-bold text-blue-600">
//               {categories.length - 1}
//             </h2>
//           </div>
//         </div>

//         {/* SEARCH & FILTER */}
//         <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

//           <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

//             <div>
//               <label className="mb-2 block text-sm font-semibold text-gray-700">
//                 Search Expense
//               </label>

//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) =>
//                   setSearch(
//                     e.target.value
//                   )
//                 }
//                 placeholder="Search title, category or payment method..."
//                 className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
//               />
//             </div>

//             <div>
//               <label className="mb-2 block text-sm font-semibold text-gray-700">
//                 Filter by Category
//               </label>

//               <select
//                 value={selectedCategory}
//                 onChange={(e) =>
//                   setSelectedCategory(
//                     e.target.value
//                   )
//                 }
//                 className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
//               >
//                 {categories.map(
//                   (category) => (
//                     <option
//                       key={category}
//                       value={category}
//                     >
//                       {category}
//                     </option>
//                   )
//                 )}
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* EXPENSE TABLE */}
//         <div className="overflow-hidden rounded-xl bg-white shadow-sm">

//           {/* LOADING */}
//           {loading && (
//             <div className="p-10 text-center">
//               <div className="mb-3 text-4xl">
//                 ⏳
//               </div>

//               <p className="text-gray-500">
//                 Loading expenses...
//               </p>
//             </div>
//           )}

//           {/* NO EXPENSE */}
//           {!loading &&
//             filteredExpenses.length === 0 && (
//               <div className="p-10 text-center">

//                 <div className="mb-4 text-5xl">
//                   💸
//                 </div>

//                 <h2 className="text-xl font-bold text-gray-700">
//                   No Expenses Found
//                 </h2>

//                 <p className="mt-2 text-gray-500">
//                   {expenses.length === 0
//                     ? "Abhi tak koi expense add nahi kiya gaya."
//                     : "Search ya filter change karke dekhiye."}
//                 </p>

//                 {expenses.length ===
//                   0 && (
//                   <button
//                     onClick={() =>
//                       router.push(
//                         "/pages/expenses/add-expense"
//                       )
//                     }
//                     className="mt-5 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
//                   >
//                     Add Your First Expense
//                   </button>
//                 )}
//               </div>
//             )}

//           {/* TABLE */}
//           {!loading &&
//             filteredExpenses.length >
//               0 && (
//               <div className="overflow-x-auto">

//                 <table className="w-full min-w-[1000px]">

//                   <thead className="bg-gray-50">
//                     <tr>

//                       <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
//                         Title
//                       </th>

//                       <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
//                         Amount
//                       </th>

//                       <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
//                         Category
//                       </th>

//                       <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
//                         Payment
//                       </th>

//                       <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
//                         Date
//                       </th>

//                       <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
//                         Actions
//                       </th>

//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-gray-200">

//                     {filteredExpenses.map(
//                       (expense) => (
//                         <tr
//                           key={expense.id}
//                           className="transition hover:bg-gray-50"
//                         >

//                           {/* TITLE */}
//                           <td className="px-6 py-4">

//                             <p className="font-semibold text-gray-800">
//                               {expense.title}
//                             </p>

//                             {expense.description && (
//                               <p className="mt-1 max-w-[200px] truncate text-sm text-gray-500">
//                                 {
//                                   expense.description
//                                 }
//                               </p>
//                             )}

//                           </td>

//                           {/* AMOUNT */}
//                           <td className="px-6 py-4">

//                             <span className="font-semibold text-red-600">
//                               ₹
//                               {Number(
//                                 expense.amount
//                               ).toLocaleString(
//                                 "en-IN"
//                               )}
//                             </span>

//                           </td>

//                           {/* CATEGORY */}
//                           <td className="px-6 py-4">

//                             <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
//                               {
//                                 expense.category
//                               }
//                             </span>

//                           </td>

//                           {/* PAYMENT */}
//                           <td className="px-6 py-4">

//                             <span className="text-sm text-gray-700">
//                               {
//                                 expense.paymentMethod
//                               }
//                             </span>

//                           </td>

//                           {/* DATE */}
//                           <td className="px-6 py-4 text-sm text-gray-600">
//                             {formatDate(
//                               expense.date
//                             )}
//                           </td>

//                           {/* ACTIONS */}
//                           <td className="px-6 py-4">

//                             <div className="flex justify-center gap-2">

//                               {/* VIEW */}
//                               <button
//                                 onClick={() =>
//                                   router.push(
//                                     `/pages/expenses/view/${expense.id}`
//                                   )
//                                 }
//                                 className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
//                               >
//                                 View
//                               </button>

//                               {/* EDIT */}
//                               <button
//                                 onClick={() =>
//                                   router.push(
//                                     `/pages/expenses/edit/${expense.id}`
//                                   )
//                                 }
//                                 className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-200"
//                               >
//                                 Edit
//                               </button>

//                               {/* DELETE */}
//                               <button
//                                 onClick={() =>
//                                   handleDelete(
//                                     expense.id
//                                   )
//                                 }
//                                 className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-200"
//                               >
//                                 Delete
//                               </button>

//                             </div>

//                           </td>

//                         </tr>
//                       )
//                     )}

//                   </tbody>
//                 </table>
//               </div>
//             )}
//         </div>
//       </div>
//     </div>
//   );
// }

