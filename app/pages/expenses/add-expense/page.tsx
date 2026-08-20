"use client";

import { useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import {
  ArrowLeft,
  Wallet,
  IndianRupee,
  Tag,
  CalendarDays,
  CreditCard,
  FileText,
  Save,
  Receipt,
  Sparkles,
} from "lucide-react";

type ExpenseForm = {
  title: string;
  amount: string;
  category: string;
  date: string;
  paymentMethod: string;
  description: string;
};

const initialForm: ExpenseForm = {
  title: "",
  amount: "",
  category: "",
  date: "",
  paymentMethod: "",
  description: "",
};

export default function AddExpensePage() {
  const [form, setForm] = useState<ExpenseForm>(initialForm);
  const [saving, setSaving] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (saving) return;

    if (Number(form.amount) <= 0) {
      await Swal.fire({
        icon: "warning",
        title: "Invalid Amount",
        text: "Please enter an amount greater than 0.",
        confirmButtonColor: "#111827",
      });

      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        "/api/expenses/add-expense",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const text = await response.text();

      let data: {
        message?: string;
        expense?: unknown;
      } = {};

      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = {
          message: "Server returned an invalid response.",
        };
      }

      if (!response.ok) {
        console.error("API Error:", data);

        await Swal.fire({
          icon: "error",
          title: "Unable to Save",
          text:
            data.message ||
            "Expense add nahi ho paaya.",
          confirmButtonColor: "#111827",
        });

        return;
      }

      await Swal.fire({
        icon: "success",
        title: "Expense Added!",
        text: "Your expense has been saved successfully.",
        confirmButtonColor: "#10B981",
      });

      setForm(initialForm);
    } catch (error) {
      console.error("Add Expense Error:", error);

      await Swal.fire({
        icon: "error",
        title: "Something Went Wrong",
        text: "Please try again.",
        confirmButtonColor: "#111827",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f7fb] px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">

        {/* TOP BAR */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/pages/dashboard"
            className="group inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm transition group-hover:border-slate-300">
              <ArrowLeft size={17} />
            </span>

            <span className="hidden sm:block">
              Back to Dashboard
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />

            <span className="text-sm font-bold tracking-tight text-slate-800">
              ExpenseFlow
            </span>
          </div>
        </div>

        {/* HEADER */}
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">
            <Receipt
              size={14}
              className="text-emerald-600"
            />

            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Expense Management
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Add new expense
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Record your spending and keep your personal
            finances organized in one place.
          </p>
        </div>

        {/* MAIN CARD */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">

          <div className="grid lg:grid-cols-[0.75fr_1.5fr]">

            {/* LEFT PANEL */}
            <div className="relative overflow-hidden bg-[#111827] p-7 text-white sm:p-9">

              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/10" />

              <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/5" />

              <div className="relative z-10">

                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">
                  <Wallet
                    size={26}
                    className="text-emerald-400"
                  />
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
                  Smart spending
                </p>

                <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                  Every rupee
                  <br />
                  deserves a record.
                </h2>

                <p className="mt-4 text-sm leading-6 text-slate-400">
                  Track your daily spending, understand your
                  habits and stay in control of your monthly
                  budget.
                </p>

                {/* FEATURES */}
                <div className="mt-10 space-y-3">

                  <Feature
                    icon={<Tag size={17} />}
                    title="Organize spending"
                    description="Categorize every expense"
                  />

                  <Feature
                    icon={<CreditCard size={17} />}
                    title="Track payments"
                    description="Know where you paid from"
                  />

                  <Feature
                    icon={<Sparkles size={17} />}
                    title="Build better habits"
                    description="Make smarter financial decisions"
                  />

                </div>

                {/* MINI STAT */}
                <div className="mt-10 border-t border-white/10 pt-6">
                  <p className="text-xs leading-5 text-slate-500">
                    Consistent tracking makes it easier to
                    understand your spending patterns.
                  </p>
                </div>

              </div>
            </div>

            {/* FORM */}
            <div className="p-6 sm:p-9 lg:p-10">

              <div className="mb-7">
                <h3 className="text-xl font-bold text-slate-900">
                  Expense details
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Fill in the information below.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                {/* TITLE + AMOUNT */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <InputField
                    label="Expense title"
                    icon={<FileText size={17} />}
                  >
                    <input
                      id="title"
                      name="title"
                      type="text"
                      value={form.title}
                      onChange={handleChange}
                      placeholder="e.g. Lunch"
                      required
                      className="input-style pl-11"
                    />
                  </InputField>

                  <InputField
                    label="Amount"
                    icon={
                      <IndianRupee
                        size={17}
                        className="text-emerald-600"
                      />
                    }
                  >
                    <input
                      id="amount"
                      name="amount"
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.amount}
                      onChange={handleChange}
                      placeholder="0.00"
                      required
                      className="input-style bg-emerald-50/40 pl-11 font-semibold"
                    />
                  </InputField>

                </div>

                {/* CATEGORY + DATE */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <InputField
                    label="Category"
                    icon={<Tag size={17} />}
                  >
                    <select
                      id="category"
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      required
                      className="input-style appearance-none pl-11 pr-10"
                    >
                      <option value="">
                        Select category
                      </option>
                      <option value="Food">Food</option>
                      <option value="Travel">Travel</option>
                      <option value="Books">Books</option>
                      <option value="Hostel">Hostel</option>
                      <option value="Shopping">
                        Shopping
                      </option>
                      <option value="Fees">Fees</option>
                      <option value="Recharge">
                        Recharge
                      </option>
                      <option value="Others">Others</option>
                    </select>
                  </InputField>

                  <InputField
                    label="Date"
                    icon={<CalendarDays size={17} />}
                  >
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                      className="input-style pl-11"
                    />
                  </InputField>

                </div>

                {/* PAYMENT */}
                <InputField
                  label="Payment method"
                  icon={<CreditCard size={17} />}
                >
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={form.paymentMethod}
                    onChange={handleChange}
                    required
                    className="input-style appearance-none pl-11 pr-10"
                  >
                    <option value="">
                      Select payment method
                    </option>

                    <option value="Cash">
                      Cash
                    </option>

                    <option value="UPI">
                      UPI
                    </option>

                    <option value="Credit Card">
                      Credit Card
                    </option>

                    <option value="Debit Card">
                      Debit Card
                    </option>

                    <option value="Net Banking">
                      Net Banking
                    </option>
                  </select>
                </InputField>

                {/* DESCRIPTION */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="description"
                      className="text-sm font-semibold text-slate-800"
                    >
                      Description
                    </label>

                    <span className="text-xs text-slate-400">
                      Optional
                    </span>
                  </div>

                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Add a note about this expense..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                  />
                </div>

                {/* SUBMIT */}
                <div className="border-t border-slate-100 pt-6">

                  <button
                    type="submit"
                    disabled={saving}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#111827] px-5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={17} />
                        Save Expense
                      </>
                    )}
                  </button>

                  <p className="mt-3 text-center text-xs text-slate-400">
                    Your expense will be linked to your account.
                  </p>

                </div>

              </form>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="text-xs text-slate-400">
            Track your spending. Build better habits.
          </p>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            ExpenseFlow
          </div>
        </div>

      </div>
    </main>
  );
}

/* =========================================================
   FEATURE COMPONENT
========================================================= */

function Feature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
        {icon}
      </div>

      <div>
        <p className="text-sm font-semibold text-white">
          {title}
        </p>

        <p className="mt-0.5 text-xs text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   INPUT COMPONENT
========================================================= */

function InputField({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        className="mb-2 block text-sm font-semibold text-slate-800"
      >
        {label}
      </label>

      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400">
          {icon}
        </span>

        {children}
      </div>
    </div>
  );
}