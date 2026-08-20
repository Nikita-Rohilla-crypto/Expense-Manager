


"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";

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

  // =========================
  // GET SINGLE EXPENSE
  // =========================
  const fetchExpense = async () => {
    try {
      setLoading(true);

      const response = await fetch(`/api/expenses/${id}`, {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Expense fetch nahi ho paaya"
        );
      }

      setExpense(data.expense || data);
    } catch (error) {
      console.error("View Expense Error:", error);

      Swal.fire({
        icon: "error",
        title: "Unable to Load Expense",
        text: "Expense details load nahi ho paaye.",
        confirmButtonColor: "#5B3FA8",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchExpense();
    }
  }, [id]);

  // =========================
  // DATE FORMAT
  // =========================
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F0FA] px-6">
        <div className="text-center">

          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#D9D4E8] border-t-[#5B3FA8]" />

          <p className="mt-5 text-sm font-semibold text-[#6D6880]">
            Loading expense details...
          </p>

          <p className="mt-1 text-xs text-[#918C9E]">
            Please wait a moment
          </p>

        </div>
      </div>
    );
  }

  // =========================
  // EXPENSE NOT FOUND
  // =========================
  if (!expense) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F0FA] p-5">

        <div className="w-full max-w-md rounded-[28px] border border-[#DDD8EA] bg-[#FAF9FD] p-8 text-center shadow-[0_15px_50px_rgba(38,31,70,0.10)]">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#ECE8F5] text-4xl">
            💸
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#7A70A2]">
            Expense Manager
          </p>

          <h1 className="mt-2 text-2xl font-bold text-[#24213A]">
            Expense Not Found
          </h1>

          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#777286]">
            Ye expense available nahi hai ya delete ho chuka hai.
          </p>

          <button
            onClick={() =>
              router.push("/pages/expenses/all-expense")
            }
            className="mt-7 w-full rounded-xl bg-[#5B3FA8] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#5B3FA8]/20 transition hover:bg-[#4C3292] hover:shadow-xl"
          >
            ← Back to All Expenses
          </button>

        </div>
      </div>
    );
  }

  // =========================
  // MAIN PAGE
  // =========================
  return (
    <main className="min-h-screen bg-[#F3F0FA] px-4 py-6 sm:px-6 lg:px-10">

      <div className="mx-auto max-w-5xl">

        {/* =========================
            HEADER
        ========================== */}
        <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <button
              onClick={() =>
                router.push("/pages/expenses/all-expense")
              }
              className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#6D6880] transition hover:text-[#5B3FA8]"
            >
              <span className="text-lg">←</span>
              Back to Expenses
            </button>

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#182848] text-2xl text-white shadow-lg shadow-[#182848]/20">
                👁️
              </div>

              <div>

                <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#7A70A2]">
                  Expense Manager
                </p>

                <h1 className="text-3xl font-bold tracking-tight text-[#24213A]">
                  Expense Details
                </h1>

                <p className="mt-1 text-sm text-[#777286]">
                  View complete information about this expense
                </p>

              </div>

            </div>

          </div>

          {/* Expense ID */}
          <div className="rounded-2xl border border-[#DDD8EA] bg-[#FAF9FD] px-5 py-4 shadow-sm">

            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#8A849A]">
              Expense ID
            </p>

            <p className="mt-1 max-w-[190px] truncate text-xs font-semibold text-[#4A4560]">
              {expense.id}
            </p>

          </div>

        </div>

        {/* =========================
            MAIN CARD
        ========================== */}
        <div className="overflow-hidden rounded-[28px] border border-[#DDD8EA] bg-[#FAF9FD] shadow-[0_15px_50px_rgba(38,31,70,0.10)]">

          {/* =========================
              EXPENSE SUMMARY
          ========================== */}
          <div className="border-b border-[#E4E0ED] bg-[#ECE8F5] p-6 sm:p-8">

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

              {/* Title */}
              <div>

                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#7D7790]">
                  Expense Title
                </p>

                <h2 className="mt-2 break-words text-3xl font-bold text-[#29243D]">
                  {expense.title}
                </h2>

                <div className="mt-3 flex items-center gap-2">

                  <span className="inline-flex h-2 w-2 rounded-full bg-[#5B3FA8]" />

                  <span className="text-xs font-medium text-[#777286]">
                    Expense transaction
                  </span>

                </div>

              </div>

              {/* Amount */}
              <div className="rounded-2xl border border-[#DDD8EA] bg-[#FAF9FD] px-6 py-5 shadow-sm sm:min-w-[210px] sm:text-right">

                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#8A849A]">
                  Total Amount
                </p>

                <p className="mt-2 text-3xl font-bold text-[#5B3FA8]">
                  ₹
                  {Number(expense.amount).toLocaleString("en-IN")}
                </p>

              </div>

            </div>

          </div>

          {/* =========================
              DETAILS
          ========================== */}
          <div className="p-6 sm:p-8">

            <div className="mb-6">

              <h3 className="text-lg font-bold text-[#29243D]">
                Transaction Information
              </h3>

              <p className="mt-1 text-xs text-[#858091]">
                Important details associated with this expense
              </p>

            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* CATEGORY */}
              <div className="rounded-2xl border border-[#E0DBE9] bg-[#F1EFF7] p-5 transition hover:border-[#CFC7E0] hover:shadow-sm">

                <div className="flex items-start gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECE8F5] text-xl">
                    🏷️
                  </div>

                  <div className="min-w-0">

                    <p className="text-xs font-bold uppercase tracking-wider text-[#858091]">
                      Category
                    </p>

                    <div className="mt-2">

                      <span className="inline-flex rounded-full bg-[#5B3FA8] px-4 py-1.5 text-xs font-bold text-white shadow-sm">
                        {expense.category}
                      </span>

                    </div>

                  </div>

                </div>

              </div>

              {/* PAYMENT */}
              <div className="rounded-2xl border border-[#E0DBE9] bg-[#F1EFF7] p-5 transition hover:border-[#CFC7E0] hover:shadow-sm">

                <div className="flex items-start gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECE8F5] text-xl">
                    💳
                  </div>

                  <div>

                    <p className="text-xs font-bold uppercase tracking-wider text-[#858091]">
                      Payment Method
                    </p>

                    <p className="mt-2 text-base font-bold text-[#302B43]">
                      {expense.paymentMethod || "Not specified"}
                    </p>

                  </div>

                </div>

              </div>

              {/* EXPENSE DATE */}
              <div className="rounded-2xl border border-[#E0DBE9] bg-[#F1EFF7] p-5 transition hover:border-[#CFC7E0] hover:shadow-sm">

                <div className="flex items-start gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECE8F5] text-xl">
                    📅
                  </div>

                  <div>

                    <p className="text-xs font-bold uppercase tracking-wider text-[#858091]">
                      Expense Date
                    </p>

                    <p className="mt-2 text-base font-bold text-[#302B43]">
                      {formatDate(expense.date)}
                    </p>

                  </div>

                </div>

              </div>

              {/* CREATED AT */}
              <div className="rounded-2xl border border-[#E0DBE9] bg-[#F1EFF7] p-5 transition hover:border-[#CFC7E0] hover:shadow-sm">

                <div className="flex items-start gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECE8F5] text-xl">
                    🕒
                  </div>

                  <div>

                    <p className="text-xs font-bold uppercase tracking-wider text-[#858091]">
                      Created At
                    </p>

                    <p className="mt-2 text-base font-bold text-[#302B43]">
                      {formatDate(expense.createdAt)}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* =========================
              DESCRIPTION
          ========================== */}
          <div className="border-t border-[#E4E0ED] p-6 sm:p-8">

            <div className="mb-4">

              <h3 className="text-lg font-bold text-[#29243D]">
                Description
              </h3>

              <p className="mt-1 text-xs text-[#858091]">
                Additional notes for this transaction
              </p>

            </div>

            <div className="rounded-2xl border border-[#E0DBE9] bg-[#F1EFF7] p-5">

              {expense.description ? (

                <p className="whitespace-pre-wrap leading-7 text-[#514B63]">
                  {expense.description}
                </p>

              ) : (

                <div className="flex items-center gap-3">

                  <span className="text-xl">
                    📝
                  </span>

                  <p className="text-sm italic text-[#918C9E]">
                    No description available for this expense.
                  </p>

                </div>

              )}

            </div>

          </div>

          {/* =========================
              ACTIONS
          ========================== */}
          <div className="flex flex-col gap-3 border-t border-[#E4E0ED] bg-[#F7F5FB] p-6 sm:flex-row sm:justify-end sm:p-8">

            {/* Back */}
            <button
              onClick={() =>
                router.push("/pages/expenses/all-expense")
              }
              className="rounded-xl border border-[#D2CDDD] bg-[#ECE8F5] px-6 py-3 text-sm font-bold text-[#514B63] transition hover:bg-[#E3DEEF]"
            >
              ← All Expenses
            </button>

            {/* Edit */}
            <button
              onClick={() =>
                router.push(
                  `/pages/expenses/edit/${expense.id}`
                )
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5B3FA8] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#5B3FA8]/20 transition hover:bg-[#4C3292] hover:shadow-xl"
            >
              ✏️
              Edit Expense
            </button>

          </div>

        </div>

        {/* =========================
            FOOTER
        ========================== */}
        <div className="mt-5 text-center">

          <p className="text-xs text-[#918C9E]">
            Expense details are securely stored in your account.
          </p>

        </div>

      </div>
    </main>
  );
}





