"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Edit3,
  FileText,
  IndianRupee,
  Receipt,
  Tag,
  Wallet,
  Clock3,
  ArrowUpRight,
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

export default function ViewExpensePage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);

  // =========================================================
  // FETCH SINGLE EXPENSE
  // =========================================================

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        setLoading(true);

        const response = await fetch(`/api/expenses/${id}`, {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Expense fetch nahi ho paaya."
          );
        }

        setExpense(data.expense || data);
      } catch (error) {
        console.error("View Expense Error:", error);

        await Swal.fire({
          icon: "error",
          title: "Unable to Load Expense",
          text: "Expense details load nahi ho paaye.",
          background: "#111111",
          color: "#ffffff",
          confirmButtonColor: "#10B981",
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchExpense();
    }
  }, [id]);

  // =========================================================
  // FORMAT DATE
  // =========================================================

  const formatDate = (date: string) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // =========================================================
  // FORMAT TIME
  // =========================================================

  const formatTime = (date: string) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =========================================================
  // CATEGORY COLOR
  // =========================================================

  const getCategoryStyle = (category: string) => {
    const value = category?.toLowerCase() || "";

    if (value.includes("food")) {
      return "bg-orange-500/10 text-orange-400 border-orange-500/20";
    }

    if (
      value.includes("travel") ||
      value.includes("transport")
    ) {
      return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    }

    if (
      value.includes("book") ||
      value.includes("education")
    ) {
      return "bg-purple-500/10 text-purple-400 border-purple-500/20";
    }

    if (
      value.includes("shopping") ||
      value.includes("shop")
    ) {
      return "bg-pink-500/10 text-pink-400 border-pink-500/20";
    }

    if (
      value.includes("hostel") ||
      value.includes("home") ||
      value.includes("rent")
    ) {
      return "bg-cyan-500/10 text-cyan-400 border-cyan-500/20";
    }

    if (
      value.includes("recharge") ||
      value.includes("mobile")
    ) {
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }

    if (
      value.includes("medical") ||
      value.includes("health")
    ) {
      return "bg-red-500/10 text-red-400 border-red-500/20";
    }

    return "bg-zinc-800 text-zinc-400 border-zinc-700";
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080808] px-6 text-zinc-100">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/20 bg-[#10B981]/10">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-700 border-t-[#10B981]" />
          </div>

          <h2 className="mt-5 text-base font-semibold text-white">
            Loading expense details
          </h2>

          <p className="mt-2 text-sm text-zinc-600">
            Please wait a moment...
          </p>
        </div>
      </main>
    );
  }

  // =========================================================
  // NOT FOUND
  // =========================================================

  if (!expense) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080808] px-5 text-zinc-100">
        <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-[#111111] p-8 text-center shadow-[0_25px_80px_rgba(0,0,0,0.35)]">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10">
            <Receipt
              size={28}
              className="text-red-400"
            />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">
            ExpenseFlow
          </p>

          <h1 className="mt-2 text-2xl font-bold text-white">
            Expense Not Found
          </h1>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-zinc-500">
            This expense may have been deleted or is no
            longer available.
          </p>

          <button
            onClick={() =>
              router.push(
                "/pages/expenses/all-expense"
              )
            }
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-5 py-3.5 text-sm font-bold text-black transition hover:bg-[#059669]"
          >
            <ArrowLeft size={17} />
            Back to All Expenses
          </button>
        </div>
      </main>
    );
  }

  // =========================================================
  // MAIN PAGE
  // =========================================================

  return (
    <main className="min-h-screen bg-[#080808] text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

        {/* =====================================================
            TOP HEADER
        ====================================================== */}

        <header className="mb-8">

          <button
            onClick={() =>
              router.push(
                "/pages/expenses/all-expense"
              )
            }
            className="group mb-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 transition hover:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-[#111111] transition group-hover:border-zinc-700 group-hover:bg-[#151515]">
              <ArrowLeft size={15} />
            </span>

            Back to Expenses
          </button>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

            <div>

              <div className="mb-4 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#10B981]/20 bg-[#10B981]/10">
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
                    Transaction
                  </span>
                </div>

              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Expense Details
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
                View complete information about this
                transaction.
              </p>

            </div>

            {/* ID */}

            <div className="w-full rounded-2xl border border-zinc-800 bg-[#111111] px-5 py-4 sm:w-auto">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-600">
                Transaction ID
              </p>

              <p className="mt-1 max-w-[260px] truncate text-xs font-semibold text-zinc-400">
                {expense.id}
              </p>
            </div>

          </div>
        </header>

        {/* =====================================================
            MAIN CARD
        ====================================================== */}

        <section className="overflow-hidden rounded-3xl border border-zinc-800 bg-[#111111] shadow-[0_25px_90px_rgba(0,0,0,0.30)]">

          {/* =================================================
              HERO / SUMMARY
          ================================================== */}

          <div className="relative overflow-hidden border-b border-zinc-800 p-6 sm:p-8 lg:p-10">

            {/* Background Glow */}

            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#10B981]/5 blur-3xl" />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

              {/* LEFT */}

              <div className="min-w-0">

                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#10B981]/20 bg-[#10B981]/5 px-3 py-1.5">
                  <CheckCircle2
                    size={14}
                    className="text-[#10B981]"
                  />

                  <span className="text-xs font-semibold text-[#10B981]">
                    Recorded Expense
                  </span>
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.15em] text-zinc-600">
                  Expense Title
                </p>

                <h2 className="mt-2 break-words text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {expense.title}
                </h2>

                <p className="mt-3 text-sm text-zinc-600">
                  Transaction recorded on{" "}
                  {formatDate(expense.date)}
                </p>

              </div>

              {/* AMOUNT */}

              <div className="relative shrink-0 rounded-2xl border border-[#10B981]/20 bg-[#0b0f0d] p-6 lg:min-w-[270px]">

                <div className="mb-2 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#10B981]/10">
                    <IndianRupee
                      size={16}
                      className="text-[#10B981]"
                    />
                  </div>

                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-zinc-600">
                    Total Amount
                  </span>
                </div>

                <p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  ₹
                  {Number(
                    expense.amount
                  ).toLocaleString("en-IN", {
                    maximumFractionDigits: 2,
                  })}
                </p>

                <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#10B981]">
                  <ArrowUpRight size={14} />
                  Expense recorded
                </div>

              </div>

            </div>
          </div>

          {/* =================================================
              TRANSACTION INFORMATION
          ================================================== */}

          <div className="p-6 sm:p-8 lg:p-10">

            <div className="mb-6">

              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />

                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">
                  Information
                </p>
              </div>

              <h3 className="mt-2 text-xl font-bold text-white">
                Transaction Information
              </h3>

              <p className="mt-1 text-sm text-zinc-600">
                Important details associated with this
                expense.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

              {/* CATEGORY */}

              <DetailCard
                icon={
                  <Tag size={19} />
                }
                label="Category"
              >
                <span
                  className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-bold ${getCategoryStyle(
                    expense.category
                  )}`}
                >
                  {expense.category ||
                    "Uncategorized"}
                </span>
              </DetailCard>

              {/* PAYMENT */}

              <DetailCard
                icon={
                  <CreditCard size={19} />
                }
                label="Payment Method"
              >
                <p className="text-base font-semibold text-white">
                  {expense.paymentMethod ||
                    "Not specified"}
                </p>
              </DetailCard>

              {/* DATE */}

              <DetailCard
                icon={
                  <CalendarDays size={19} />
                }
                label="Expense Date"
              >
                <p className="text-base font-semibold text-white">
                  {formatDate(expense.date)}
                </p>
              </DetailCard>

              {/* CREATED */}

              <DetailCard
                icon={
                  <Clock3 size={19} />
                }
                label="Created At"
              >
                <div>
                  <p className="text-base font-semibold text-white">
                    {formatDate(
                      expense.createdAt
                    )}
                  </p>

                  <p className="mt-1 text-xs text-zinc-600">
                    {formatTime(
                      expense.createdAt
                    )}
                  </p>
                </div>
              </DetailCard>

            </div>
          </div>

          {/* =================================================
              DESCRIPTION
          ================================================== */}

          <div className="border-t border-zinc-800 p-6 sm:p-8 lg:p-10">

            <div className="mb-5">

              <div className="flex items-center gap-2">
                <FileText
                  size={15}
                  className="text-[#10B981]"
                />

                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#10B981]">
                  Notes
                </p>
              </div>

              <h3 className="mt-2 text-xl font-bold text-white">
                Description
              </h3>

              <p className="mt-1 text-sm text-zinc-600">
                Additional notes for this transaction.
              </p>

            </div>

            <div className="rounded-2xl border border-zinc-800 bg-[#0b0b0b] p-5 sm:p-6">

              {expense.description ? (
                <p className="whitespace-pre-wrap text-sm leading-7 text-zinc-400">
                  {expense.description}
                </p>
              ) : (
                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900">
                    <FileText
                      size={17}
                      className="text-zinc-600"
                    />
                  </div>

                  <p className="text-sm italic text-zinc-600">
                    No description available for
                    this expense.
                  </p>

                </div>
              )}

            </div>
          </div>

          {/* =================================================
              ACTIONS
          ================================================== */}

          <div className="flex flex-col gap-3 border-t border-zinc-800 bg-[#0d0d0d] p-6 sm:flex-row sm:justify-between sm:p-8">

            <button
              onClick={() =>
                router.push(
                  "/pages/expenses/all-expense"
                )
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-[#111111] px-6 py-3 text-sm font-bold text-zinc-400 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
            >
              <ArrowLeft size={16} />
              All Expenses
            </button>

            <button
              onClick={() =>
                router.push(
                  `/pages/expenses/edit/${expense.id}`
                )
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-7 py-3 text-sm font-bold text-black shadow-[0_0_25px_rgba(16,185,129,0.10)] transition hover:-translate-y-0.5 hover:bg-[#059669] hover:shadow-[0_0_35px_rgba(16,185,129,0.18)]"
            >
              <Edit3 size={16} />
              Edit Expense
            </button>

          </div>
        </section>

        {/* =====================================================
            FOOTER
        ====================================================== */}

        <footer className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-zinc-700 sm:flex-row">

          <p>
            Keep track of your spending. Build better
            financial habits.
          </p>

          <div className="flex items-center gap-2">

            <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />

            ExpenseFlow

          </div>

        </footer>

      </div>
    </main>
  );
}

/* =========================================================
   DETAIL CARD
========================================================= */

function DetailCard({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group rounded-2xl border border-zinc-800 bg-[#0d0d0d] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-[#111111]">

      <div className="flex items-start gap-4">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-[#111111] text-zinc-500 transition group-hover:border-[#10B981]/20 group-hover:bg-[#10B981]/10 group-hover:text-[#10B981]">
          {icon}
        </div>

        <div className="min-w-0">

          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-600">
            {label}
          </p>

          <div className="mt-2">
            {children}
          </div>

        </div>

      </div>
    </div>
  );
}


