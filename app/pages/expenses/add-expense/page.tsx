"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function AddExpense() {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    paymentMethod: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      // API Call
      const res = await fetch("/api/expenses/add-expense", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("something wrong in api or path is wrong");
        await Swal.fire({
          icon: "error",
          title: "Error",
          text: data.message,
        });
      } else {
        await Swal.fire({
          icon: "success",
          title: "Expense Added!",
          text: "Your expense has been saved successfully.",
          confirmButtonColor: "#0c3e0f",
        });
      }

      setForm({
        title: "",
        amount: "",
        category: "",
        date: "",
        paymentMethod: "",
        description: "",
      });
    } catch (error) {
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: "Something went wrong!",
      });
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#E8A07C] flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-700  mb-2">
          Add Expense
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Expense Title */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Expense Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter expense title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-black-900 outline-none"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Amount (₹)
            </label>

            <input
              type="number"
              name="amount"
              placeholder="Enter amount"
              value={form.amount}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-gray-500 outline-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Category
            </label>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-gray-500 outline-none"
            >
              <option value="">Select Category</option>
              <option>Food</option>
              <option>Travel</option>
              <option>Books</option>
              <option>Hostel</option>
              <option>Shopping</option>
              <option>Fees</option>
              <option>Recharge</option>
              <option>Others</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Date
            </label>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-gray-500 outline-none"
            />
          </div>

          {/* Payment Method */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Payment Method
            </label>

            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-gray-500 outline-none"
            >
              <option value="">Select Payment Method</option>
              <option>Cash</option>
              <option>UPI</option>
              <option>Credit Card</option>
              <option>Debit Card</option>
              <option>Net Banking</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Description
            </label>

            <textarea
              name="description"
              rows={4}
              placeholder="Enter description..."
              value={form.description}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-gray-900 outline-none"
            />
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full bg-[#827148] hover:bg-[#6b5d3a] text-white py-3 rounded-lg font-semibold transition"
          >
            Save Expense
          </button>
        </form>
      </div>
    </div>
  );
}
