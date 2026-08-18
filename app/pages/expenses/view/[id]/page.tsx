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

      const response = await fetch(`/api/expenses/${id}`);
      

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
        title: "Error",
        text: "Expense details load nahi ho paaye.",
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
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="rounded-xl bg-white p-8 text-center shadow-sm">
          <div className="mb-3 text-4xl">⏳</div>

          <p className="text-gray-600">
            Loading expense details...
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
      <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
        <div className="rounded-xl bg-white p-8 text-center shadow-sm">

          <div className="mb-4 text-5xl">
            💸
          </div>

          <h1 className="text-2xl font-bold text-gray-800">
            Expense Not Found
          </h1>

          <p className="mt-2 text-gray-500">
            Ye expense available nahi hai ya delete ho chuka hai.
          </p>

          <button
            onClick={() =>
              router.push("/pages/expenses/all-expense")
            }
            className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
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
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      <div className="mx-auto max-w-4xl">

        {/* ================= HEADER ================= */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Expense Details
            </h1>

            <p className="mt-1 text-gray-500">
              View complete information about this expense
            </p>
          </div>

          <button
            onClick={() =>
              router.push("/pages/expenses/all-expense")
            }
            className="rounded-lg bg-gray-200 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-300"
          >
            ← Back
          </button>

        </div>

        {/* ================= EXPENSE CARD ================= */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          {/* Top Section */}
          <div className="border-b border-gray-200 p-6 md:p-8">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <p className="text-sm font-medium text-gray-500">
                  Expense Title
                </p>

                <h2 className="mt-1 text-3xl font-bold text-gray-800">
                  {expense.title}
                </h2>
              </div>

              <div className="text-left sm:text-right">

                <p className="text-sm font-medium text-gray-500">
                  Amount
                </p>

                <p className="mt-1 text-3xl font-bold text-red-600">
                  ₹{Number(expense.amount).toLocaleString("en-IN")}
                </p>

              </div>

            </div>

          </div>

          {/* Details */}
          <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2 md:p-8">

            {/* Category */}
            <div className="rounded-xl bg-gray-50 p-5">

              <p className="text-sm font-medium text-gray-500">
                Category
              </p>

              <div className="mt-3">
                <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                  {expense.category}
                </span>
              </div>

            </div>

            {/* Payment Method */}
            <div className="rounded-xl bg-gray-50 p-5">

              <p className="text-sm font-medium text-gray-500">
                Payment Method
              </p>

              <p className="mt-3 text-lg font-semibold text-gray-800">
                {expense.paymentMethod}
              </p>

            </div>

            {/* Expense Date */}
            <div className="rounded-xl bg-gray-50 p-5">

              <p className="text-sm font-medium text-gray-500">
                Expense Date
              </p>

              <p className="mt-3 text-lg font-semibold text-gray-800">
                {formatDate(expense.date)}
              </p>

            </div>

            {/* Created At */}
            <div className="rounded-xl bg-gray-50 p-5">

              <p className="text-sm font-medium text-gray-500">
                Created At
              </p>

              <p className="mt-3 text-lg font-semibold text-gray-800">
                {formatDate(expense.createdAt)}
              </p>

            </div>

          </div>

          {/* Description */}
          <div className="border-t border-gray-200 p-6 md:p-8">

            <p className="text-sm font-medium text-gray-500">
              Description
            </p>

            <div className="mt-3 rounded-xl bg-gray-50 p-5">

              {expense.description ? (
                <p className="leading-7 text-gray-700">
                  {expense.description}
                </p>
              ) : (
                <p className="italic text-gray-400">
                  No description available.
                </p>
              )}

            </div>

          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 border-t border-gray-200 p-6 sm:flex-row sm:justify-end md:p-8">

            {/* Back */}
            <button
              onClick={() =>
                router.push("/pages/expenses/all-expense")
              }
              className="rounded-lg bg-gray-200 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-300"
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
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              ✏️ Edit Expense
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}