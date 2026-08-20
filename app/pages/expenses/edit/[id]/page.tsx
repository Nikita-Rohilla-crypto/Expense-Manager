

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function EditExpense() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
    paymentMethod: "",
    date: "",
    description: "",
  });

  // =========================
  // GET EXPENSE
  // =========================
  useEffect(() => {
    const getExpense = async () => {
      try {
        setLoading(true);

        const response = await fetch(`/api/expenses/${id}`, {
          cache: "no-store",
        });

        const data = await response.json();

        if (response.ok) {
          const item = data.expense;

          setExpense({
            title: item.title || "",
            amount:
              item.amount !== undefined && item.amount !== null
                ? String(item.amount)
                : "",
            category: item.category || "",
            paymentMethod: item.paymentMethod || "",
            date: item.date ? item.date.split("T")[0] : "",
            description: item.description || "",
          });
        } else {
          await Swal.fire({
            icon: "error",
            title: "Expense Not Found",
            text: data.message || "The requested expense could not be found.",
            confirmButtonColor: "#5B3FA8",
          });

          router.push("/pages/dashboard");
        }
      } catch (error) {
        console.error("Get Expense Error:", error);

        Swal.fire({
          icon: "error",
          title: "Server Error",
          text: "Unable to fetch expense data.",
          confirmButtonColor: "#5B3FA8",
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      getExpense();
    }
  }, [id, router]);

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // UPDATE EXPENSE
  // =========================
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!expense.title.trim() || !expense.amount || !expense.category) {
      Swal.fire({
        icon: "warning",
        title: "Required Fields Missing",
        text: "Please fill in the expense title, amount and category.",
        confirmButtonColor: "#5B3FA8",
      });

      return;
    }

    if (Number(expense.amount) <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Amount",
        text: "Expense amount must be greater than zero.",
        confirmButtonColor: "#5B3FA8",
      });

      return;
    }

    try {
      setUpdating(true);

      const response = await fetch(`/api/expenses/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(expense),
      });

      const data = await response.json();

      if (response.ok) {
        await Swal.fire({
          icon: "success",
          title: "Expense Updated!",
          text:
            data.message ||
            "Your expense has been updated successfully.",
          confirmButtonColor: "#5B3FA8",
        });

        router.push("/pages/dashboard");
      } else {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text: data.message || "Unable to update expense.",
          confirmButtonColor: "#5B3FA8",
        });
      }
    } catch (error) {
      console.error("Update Expense Error:", error);

      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Something went wrong while updating the expense.",
        confirmButtonColor: "#5B3FA8",
      });
    } finally {
      setUpdating(false);
    }
  };

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F0FA] flex items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#D9D4E8] border-t-[#5B3FA8]" />

          <p className="mt-5 text-sm font-medium text-[#6D6880]">
            Loading expense details...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F3F0FA] px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* =========================
            HEADER
        ========================== */}
        <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <button
              type="button"
              onClick={() => router.back()}
              className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#6D6880] transition hover:text-[#5B3FA8]"
            >
              <span className="text-lg">←</span>
              Back
            </button>

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#182848] text-xl text-white shadow-lg shadow-[#182848]/20">
                ✏️
              </div>

              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#7A70A2]">
                  Expense Manager
                </p>

                <h1 className="text-3xl font-bold tracking-tight text-[#24213A]">
                  Edit Expense
                </h1>

                <p className="mt-1 text-sm text-[#777286]">
                  Update your expense information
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
              {id}
            </p>
          </div>
        </div>

        {/* =========================
            MAIN CARD
        ========================== */}
        <div className="overflow-hidden rounded-[28px] border border-[#DDD8EA] bg-[#FAF9FD] shadow-[0_15px_50px_rgba(38,31,70,0.10)]">

          {/* Card Header */}
          <div className="border-b border-[#E4E0ED] bg-[#ECE8F5] px-6 py-6 sm:px-8">

            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5B3FA8] text-lg text-white shadow-md shadow-[#5B3FA8]/20">
                💳
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#29243D]">
                  Expense Information
                </h2>

                <p className="mt-1 text-xs text-[#777286]">
                  Review and update your transaction details
                </p>
              </div>

            </div>
          </div>

          {/* =========================
              FORM
          ========================== */}
          <form onSubmit={handleUpdate} className="p-6 sm:p-8">

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              {/* TITLE */}
              <div className="md:col-span-2">

                <label
                  htmlFor="title"
                  className="mb-2 block text-sm font-bold text-[#38334B]"
                >
                  Expense Title
                  <span className="ml-1 text-[#C0396B]">*</span>
                </label>

                <div className="relative">

                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                    📝
                  </span>

                  <input
                    id="title"
                    type="text"
                    name="title"
                    value={expense.title}
                    onChange={handleChange}
                    placeholder="e.g. Grocery Shopping"
                    className="w-full rounded-xl border border-[#D9D4E4] bg-[#F1EFF7] py-3.5 pl-12 pr-4 text-sm font-medium text-[#29243D] outline-none transition placeholder:text-[#9993A7] focus:border-[#5B3FA8] focus:bg-[#FAF9FD] focus:ring-4 focus:ring-[#5B3FA8]/10"
                  />

                </div>
              </div>

              {/* AMOUNT */}
              <div>

                <label
                  htmlFor="amount"
                  className="mb-2 block text-sm font-bold text-[#38334B]"
                >
                  Amount
                  <span className="ml-1 text-[#C0396B]">*</span>
                </label>

                <div className="relative">

                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base font-bold text-[#69637B]">
                    ₹
                  </span>

                  <input
                    id="amount"
                    type="number"
                    name="amount"
                    min="1"
                    step="0.01"
                    value={expense.amount}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="w-full rounded-xl border border-[#D9D4E4] bg-[#F1EFF7] py-3.5 pl-10 pr-4 text-sm font-medium text-[#29243D] outline-none transition placeholder:text-[#9993A7] focus:border-[#5B3FA8] focus:bg-[#FAF9FD] focus:ring-4 focus:ring-[#5B3FA8]/10"
                  />

                </div>
              </div>

              {/* CATEGORY */}
              <div>

                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-bold text-[#38334B]"
                >
                  Category
                  <span className="ml-1 text-[#C0396B]">*</span>
                </label>

                <div className="relative">

                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                    🏷️
                  </span>

                  <select
                    id="category"
                    name="category"
                    value={expense.category}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-xl border border-[#D9D4E4] bg-[#F1EFF7] py-3.5 pl-12 pr-10 text-sm font-medium text-[#29243D] outline-none transition focus:border-[#5B3FA8] focus:bg-[#FAF9FD] focus:ring-4 focus:ring-[#5B3FA8]/10"
                  >
                    <option value="">Select Category</option>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Bills">Bills</option>
                    <option value="Education">Education</option>
                    <option value="Medical">Medical</option>
                    <option value="Entertainment">Entertainment</option>
                  </select>

                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#777286]">
                    ▼
                  </span>

                </div>
              </div>

              {/* PAYMENT METHOD */}
              <div>

                <label
                  htmlFor="paymentMethod"
                  className="mb-2 block text-sm font-bold text-[#38334B]"
                >
                  Payment Method
                </label>

                <div className="relative">

                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                    💳
                  </span>

                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={expense.paymentMethod}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-xl border border-[#D9D4E4] bg-[#F1EFF7] py-3.5 pl-12 pr-10 text-sm font-medium text-[#29243D] outline-none transition focus:border-[#5B3FA8] focus:bg-[#FAF9FD] focus:ring-4 focus:ring-[#5B3FA8]/10"
                  >
                    <option value="">Select Payment Method</option>
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                  </select>

                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#777286]">
                    ▼
                  </span>

                </div>
              </div>

              {/* DATE */}
              <div>

                <label
                  htmlFor="date"
                  className="mb-2 block text-sm font-bold text-[#38334B]"
                >
                  Expense Date
                </label>

                <div className="relative">

                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                    📅
                  </span>

                  <input
                    id="date"
                    type="date"
                    name="date"
                    value={expense.date}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#D9D4E4] bg-[#F1EFF7] py-3.5 pl-12 pr-4 text-sm font-medium text-[#29243D] outline-none transition focus:border-[#5B3FA8] focus:bg-[#FAF9FD] focus:ring-4 focus:ring-[#5B3FA8]/10"
                  />

                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="md:col-span-2">

                <label
                  htmlFor="description"
                  className="mb-2 block text-sm font-bold text-[#38334B]"
                >
                  Description

                  <span className="ml-2 text-xs font-normal text-[#918C9E]">
                    Optional
                  </span>
                </label>

                <textarea
                  id="description"
                  name="description"
                  value={expense.description}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Add any additional notes about this expense..."
                  className="w-full resize-none rounded-xl border border-[#D9D4E4] bg-[#F1EFF7] px-4 py-3.5 text-sm font-medium text-[#29243D] outline-none transition placeholder:text-[#9993A7] focus:border-[#5B3FA8] focus:bg-[#FAF9FD] focus:ring-4 focus:ring-[#5B3FA8]/10"
                />

              </div>
            </div>

            {/* REQUIRED INFO */}
            <div className="mt-7 rounded-xl border border-[#DDD8EA] bg-[#ECE8F5] px-4 py-3">

              <p className="text-xs font-medium text-[#6F687E]">
                <span className="font-bold text-[#C0396B]">*</span>{" "}
                Required fields
              </p>

            </div>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#E5E1EC] pt-6 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() => router.back()}
                disabled={updating}
                className="rounded-xl border border-[#D2CDDD] bg-[#ECE8F5] px-7 py-3 text-sm font-bold text-[#514B63] transition hover:bg-[#E3DEEF] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={updating}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5B3FA8] px-8 py-3 text-sm font-bold text-white shadow-lg shadow-[#5B3FA8]/20 transition hover:bg-[#4C3292] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {updating ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Updating...
                  </>
                ) : (
                  <>
                    <span>✓</span>
                    Update Expense
                  </>
                )}
              </button>

            </div>
          </form>
        </div>

        {/* FOOTER */}
        <div className="mt-5 text-center">

          <p className="text-xs text-[#918C9E]">
            Your expense information will be securely updated in your account.
          </p>

        </div>
      </div>
    </main>
  );
}






