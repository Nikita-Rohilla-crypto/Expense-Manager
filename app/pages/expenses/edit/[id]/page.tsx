"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronDown,
  CreditCard,
  FileText,
  IndianRupee,
  Loader2,
  Pencil,
  Receipt,
  Save,
  Tag,
  WalletCards,
} from "lucide-react";

type ExpenseForm = {
  title: string;
  amount: string;
  category: string;
  paymentMethod: string;
  date: string;
  description: string;
};

const categories = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Education",
  "Medical",
  "Entertainment",
];

const paymentMethods = ["Cash", "UPI", "Card"];

export default function EditExpense() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [expense, setExpense] = useState<ExpenseForm>({
    title: "",
    amount: "",
    category: "",
    paymentMethod: "",
    date: "",
    description: "",
  });

  // =========================================================
  // GET EXPENSE
  // =========================================================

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
            text:
              data.message ||
              "The requested expense could not be found.",
            background: "#111111",
            color: "#ffffff",
            confirmButtonColor: "#10B981",
          });

          router.push("/pages/dashboard");
        }
      } catch (error) {
        console.error("Get Expense Error:", error);

        Swal.fire({
          icon: "error",
          title: "Server Error",
          text: "Unable to fetch expense data.",
          background: "#111111",
          color: "#ffffff",
          confirmButtonColor: "#10B981",
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      getExpense();
    }
  }, [id, router]);

  // =========================================================
  // HANDLE CHANGE
  // =========================================================

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setExpense((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  // =========================================================
  // UPDATE EXPENSE
  // =========================================================

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !expense.title.trim() ||
      !expense.amount ||
      !expense.category
    ) {
      Swal.fire({
        icon: "warning",
        title: "Required Fields Missing",
        text:
          "Please fill in the expense title, amount and category.",
        background: "#111111",
        color: "#ffffff",
        confirmButtonColor: "#10B981",
      });

      return;
    }

    if (Number(expense.amount) <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Amount",
        text: "Expense amount must be greater than zero.",
        background: "#111111",
        color: "#ffffff",
        confirmButtonColor: "#10B981",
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
          background: "#111111",
          color: "#ffffff",
          confirmButtonColor: "#10B981",
        });

        router.push("/pages/dashboard");
      } else {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text:
            data.message ||
            "Unable to update expense.",
          background: "#111111",
          color: "#ffffff",
          confirmButtonColor: "#10B981",
        });
      }
    } catch (error) {
      console.error("Update Expense Error:", error);

      Swal.fire({
        icon: "error",
        title: "Server Error",
        text:
          "Something went wrong while updating the expense.",
        background: "#111111",
        color: "#ffffff",
        confirmButtonColor: "#10B981",
      });
    } finally {
      setUpdating(false);
    }
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <main className="min-h-screen bg-[#080808] text-white">
        <div className="flex min-h-screen items-center justify-center px-6">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-800 bg-[#111111]">
              <Loader2
                size={25}
                className="animate-spin text-[#10B981]"
              />
            </div>

            <p className="mt-5 text-sm font-medium text-zinc-500">
              Loading expense details...
            </p>

            <p className="mt-1 text-xs text-zinc-700">
              Please wait a moment
            </p>
          </div>
        </div>
      </main>
    );
  }

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <main className="min-h-screen bg-[#080808] text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">

        {/* =====================================================
            TOP NAV
        ====================================================== */}

        <div className="mb-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.back()}
            className="group inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#111111] px-4 py-2.5 text-sm font-semibold text-zinc-400 transition hover:border-zinc-700 hover:bg-[#151515] hover:text-white"
          >
            <ArrowLeft
              size={17}
              className="transition group-hover:-translate-x-0.5"
            />

            Back
          </button>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">
              ExpenseFlow
            </span>

            <span className="text-zinc-700">/</span>

            <span className="text-xs uppercase tracking-wider text-zinc-600">
              Edit Expense
            </span>
          </div>
        </div>

        {/* =====================================================
            HERO
        ====================================================== */}

        <div className="mb-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#10B981]/20 bg-[#10B981]/10">
              <Pencil
                size={19}
                className="text-[#10B981]"
              />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">
                Transactions
              </p>

              <p className="mt-0.5 text-xs text-zinc-600">
                Expense management
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Edit Expense
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
                Update your transaction details and keep your
                expense records accurate.
              </p>
            </div>

            {/* ID CARD */}

            <div className="rounded-2xl border border-zinc-800 bg-[#111111] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-zinc-500">
                  <Receipt size={16} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-600">
                    Expense ID
                  </p>

                  <p className="mt-1 max-w-[180px] truncate text-xs font-semibold text-zinc-400">
                    {id}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            MAIN CARD
        ====================================================== */}

        <section className="overflow-hidden rounded-3xl border border-zinc-800 bg-[#111111] shadow-[0_25px_80px_rgba(0,0,0,0.3)]">

          {/* CARD HEADER */}

          <div className="border-b border-zinc-800 bg-[#0d0d0d] px-6 py-6 sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10B981]/10 text-[#10B981]">
                <WalletCards size={20} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-white">
                  Expense Information
                </h2>

                <p className="mt-1 text-xs text-zinc-600">
                  Review and update your transaction details
                </p>
              </div>
            </div>
          </div>

          {/* ===================================================
              FORM
          ==================================================== */}

          <form
            onSubmit={handleUpdate}
            className="p-6 sm:p-8 lg:p-10"
          >

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              {/* TITLE */}

              <div className="md:col-span-2">
                <label
                  htmlFor="title"
                  className="mb-2.5 block text-sm font-semibold text-zinc-300"
                >
                  Expense Title
                  <span className="ml-1 text-[#10B981]">
                    *
                  </span>
                </label>

                <div className="relative">
                  <FileText
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                  <input
                    id="title"
                    type="text"
                    name="title"
                    value={expense.title}
                    onChange={handleChange}
                    placeholder="e.g. Grocery Shopping"
                    className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0b0b0b] pl-11 pr-4 text-sm font-medium text-white outline-none transition placeholder:text-zinc-700 focus:border-[#10B981]/50 focus:bg-[#0d120f] focus:ring-4 focus:ring-[#10B981]/5"
                  />
                </div>
              </div>

              {/* AMOUNT */}

              <div>
                <label
                  htmlFor="amount"
                  className="mb-2.5 block text-sm font-semibold text-zinc-300"
                >
                  Amount
                  <span className="ml-1 text-[#10B981]">
                    *
                  </span>
                </label>

                <div className="relative">
                  <IndianRupee
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                  <input
                    id="amount"
                    type="number"
                    name="amount"
                    min="1"
                    step="0.01"
                    value={expense.amount}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0b0b0b] pl-11 pr-4 text-sm font-semibold text-white outline-none transition placeholder:text-zinc-700 focus:border-[#10B981]/50 focus:bg-[#0d120f] focus:ring-4 focus:ring-[#10B981]/5"
                  />
                </div>
              </div>

              {/* CATEGORY */}

              <div>
                <label
                  htmlFor="category"
                  className="mb-2.5 block text-sm font-semibold text-zinc-300"
                >
                  Category
                  <span className="ml-1 text-[#10B981]">
                    *
                  </span>
                </label>

                <div className="relative">
                  <Tag
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                  <select
                    id="category"
                    name="category"
                    value={expense.category}
                    onChange={handleChange}
                    className="h-12 w-full appearance-none rounded-xl border border-zinc-800 bg-[#0b0b0b] pl-11 pr-11 text-sm font-medium text-white outline-none transition focus:border-[#10B981]/50 focus:bg-[#0d120f] focus:ring-4 focus:ring-[#10B981]/5"
                  >
                    <option
                      value=""
                      className="bg-[#111111]"
                    >
                      Select Category
                    </option>

                    {categories.map((category) => (
                      <option
                        key={category}
                        value={category}
                        className="bg-[#111111]"
                      >
                        {category}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />
                </div>
              </div>

              {/* PAYMENT */}

              <div>
                <label
                  htmlFor="paymentMethod"
                  className="mb-2.5 block text-sm font-semibold text-zinc-300"
                >
                  Payment Method
                </label>

                <div className="relative">
                  <CreditCard
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={expense.paymentMethod}
                    onChange={handleChange}
                    className="h-12 w-full appearance-none rounded-xl border border-zinc-800 bg-[#0b0b0b] pl-11 pr-11 text-sm font-medium text-white outline-none transition focus:border-[#10B981]/50 focus:bg-[#0d120f] focus:ring-4 focus:ring-[#10B981]/5"
                  >
                    <option
                      value=""
                      className="bg-[#111111]"
                    >
                      Select Payment Method
                    </option>

                    {paymentMethods.map((method) => (
                      <option
                        key={method}
                        value={method}
                        className="bg-[#111111]"
                      >
                        {method}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />
                </div>
              </div>

              {/* DATE */}

              <div>
                <label
                  htmlFor="date"
                  className="mb-2.5 block text-sm font-semibold text-zinc-300"
                >
                  Expense Date
                </label>

                <div className="relative">
                  <CalendarDays
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                  <input
                    id="date"
                    type="date"
                    name="date"
                    value={expense.date}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-zinc-800 bg-[#0b0b0b] pl-11 pr-4 text-sm font-medium text-white outline-none transition focus:border-[#10B981]/50 focus:bg-[#0d120f] focus:ring-4 focus:ring-[#10B981]/5"
                  />
                </div>
              </div>

              {/* DESCRIPTION */}

              <div className="md:col-span-2">
                <div className="mb-2.5 flex items-center justify-between">
                  <label
                    htmlFor="description"
                    className="text-sm font-semibold text-zinc-300"
                  >
                    Description
                  </label>

                  <span className="text-[11px] font-medium text-zinc-700">
                    Optional
                  </span>
                </div>

                <textarea
                  id="description"
                  name="description"
                  value={expense.description}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Add additional notes about this expense..."
                  className="w-full resize-none rounded-xl border border-zinc-800 bg-[#0b0b0b] px-4 py-3.5 text-sm font-medium leading-6 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#10B981]/50 focus:bg-[#0d120f] focus:ring-4 focus:ring-[#10B981]/5"
                />
              </div>
            </div>

            {/* =================================================
                REQUIRED INFO
            ================================================== */}

            <div className="mt-7 flex items-center gap-3 rounded-xl border border-zinc-800 bg-[#0d0d0d] px-4 py-3.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#10B981]/10">
                <Check
                  size={14}
                  className="text-[#10B981]"
                />
              </div>

              <p className="text-xs text-zinc-500">
                Fields marked with
                <span className="mx-1 font-bold text-[#10B981]">
                  *
                </span>
                are required.
              </p>
            </div>

            {/* =================================================
                ACTIONS
            ================================================== */}

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-zinc-800 pt-7 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() => router.back()}
                disabled={updating}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-[#0d0d0d] px-7 text-sm font-bold text-zinc-400 transition hover:border-zinc-700 hover:bg-zinc-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ArrowLeft size={16} />
                Cancel
              </button>

              <button
                type="submit"
                disabled={updating}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-8 text-sm font-bold text-black shadow-[0_0_25px_rgba(16,185,129,0.12)] transition hover:-translate-y-0.5 hover:bg-[#059669] hover:shadow-[0_0_35px_rgba(16,185,129,0.2)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {updating ? (
                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />

                    Updating...
                  </>
                ) : (
                  <>
                    <Save size={17} />

                    Update Expense
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* =====================================================
            FOOTER
        ====================================================== */}

        <div className="flex flex-col items-center justify-between gap-3 py-7 text-xs text-zinc-700 sm:flex-row">
          <p>
            Keep your transactions accurate and your
            spending organized.
          </p>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />

            <span>ExpenseFlow</span>
          </div>
        </div>
      </div>
    </main>
  );
}

