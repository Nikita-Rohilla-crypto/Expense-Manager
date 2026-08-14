"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function EditExpense() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
    paymentMethod: "",
    date: "",
    description: "",
  });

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

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    // Frontend Validation
    if (!expense.title || !expense.amount || !expense.category) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill all required fields.",
        confirmButtonColor: "#f59e0b",
      });
      return;
    }

    try {
      const response = await fetch(`/api/expense/${id}`, {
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
          title: "Expense Updated",
          text: data.message,
          confirmButtonColor: "#16a34a",
        });

        router.push("/expense");
      } else {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text: data.message,
          confirmButtonColor: "#dc2626",
        });
      }
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Something went wrong!",
        confirmButtonColor: "#dc2626",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-[#2E2910] mb-8">
          ✏️ Edit Expense
        </h1>

        <form onSubmit={handleUpdate} className="space-y-5">

          <div>
            <label className="font-semibold text-gray-700">
              Expense Title
            </label>

            <input
              type="text"
              name="title"
              value={expense.title}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-1"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Amount
            </label>

            <input
              type="number"
              name="amount"
              value={expense.amount}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-1"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Category
            </label>

            <select
              name="category" 
              value={expense.category}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-1"
            >
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Education">Education</option>
              <option value="Medical">Medical</option>
              <option value="Entertainment">Entertainment</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Payment Method
            </label>

            <select
              name="paymentMethod"
              value={expense.paymentMethod}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-1"
            >
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Date
            </label>

            <input
              type="date"
              name="date"
              value={expense.date}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-1"
            />
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Description
            </label>

            <textarea
              name="description"
              value={expense.description}
              onChange={handleChange}
              rows={4}
              className="w-full border rounded-lg p-3 mt-1"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Update Expense
          </button>

        </form>

      </div>
    </div>
  );
}