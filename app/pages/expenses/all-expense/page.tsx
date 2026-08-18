"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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

export default function AllExpensesPage() {
  const router = useRouter();

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // =========================
  // GET ALL EXPENSES
  // =========================
  const fetchExpenses = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/expenses/all-expense");

      if (!response.ok) {
        throw new Error("Failed to fetch expenses");
      }

      const data = await response.json();

      // Agar API { expenses: [...] } return karti hai
      setExpenses(data.expenses || data);
    } catch (error) {
      console.error("Fetch Expense Error:", error);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Expenses load nahi ho paaye.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // =========================
  // DELETE EXPENSE
  // =========================
  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Delete Expense?",
      text: "Kya aap is expense ko delete karna chahte hain?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      // IMPORTANT:
      // API file:
      // app/api/expense/[id]/route.ts
      const response = await fetch(`/api/expenses/${id}`, {
        method: "DELETE",
      });

      // Pehle response text lo
      // Isse HTML response hone par JSON error nahi aayega
      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        console.error("API returned non-JSON response:", responseText);

        throw new Error(
          "API se JSON response nahi mila. API URL ya route check karein."
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Expense delete nahi ho paaya"
        );
      }

      // UI se deleted expense remove karo
      setExpenses((previousExpenses) =>
        previousExpenses.filter(
          (expense) => expense.id !== id
        )
      );

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text:
          data.message ||
          "Expense successfully delete ho gaya.",
        timer: 1500,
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
      });
    }
  };

  // =========================
  // GET UNIQUE CATEGORIES
  // =========================
  const categories = [
    "All",
    ...Array.from(
      new Set(
        expenses.map(
          (expense) => expense.category
        )
      )
    ),
  ];

  // =========================
  // SEARCH + CATEGORY FILTER
  // =========================
  const filteredExpenses = expenses.filter(
    (expense) => {
      const searchText =
        search.toLowerCase();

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
        expense.category ===
          selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    }
  );

  // =========================
  // TOTAL AMOUNT
  // =========================
  const totalAmount =
    filteredExpenses.reduce(
      (total, expense) =>
        total +
        Number(expense.amount),
      0
    );

  // =========================
  // DATE FORMAT
  // =========================
  const formatDate = (
    date: string
  ) => {
    return new Date(
      date
    ).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // =========================
  // PAGE
  // =========================
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              All Expenses
            </h1>

            <p className="mt-1 text-gray-500">
              View and manage all your expenses
            </p>
          </div>

          <button
            onClick={() =>
              router.push(
                "/pages/expenses/add-expense"
              )
            }
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            + Add Expense
          </button>
        </div>

        {/* SUMMARY */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Total Expenses
            </p>

            <h2 className="mt-2 text-2xl font-bold text-gray-800">
              {filteredExpenses.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Total Amount
            </p>

            <h2 className="mt-2 text-2xl font-bold text-green-600">
              ₹
              {totalAmount.toLocaleString(
                "en-IN"
              )}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Categories
            </p>

            <h2 className="mt-2 text-2xl font-bold text-blue-600">
              {categories.length - 1}
            </h2>
          </div>
        </div>

        {/* SEARCH & FILTER */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Search Expense
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Search title, category or payment method..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Filter by Category
              </label>

              <select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(
                    e.target.value
                  )
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                {categories.map(
                  (category) => (
                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
        </div>

        {/* EXPENSE TABLE */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">

          {/* LOADING */}
          {loading && (
            <div className="p-10 text-center">
              <div className="mb-3 text-4xl">
                ⏳
              </div>

              <p className="text-gray-500">
                Loading expenses...
              </p>
            </div>
          )}

          {/* NO EXPENSE */}
          {!loading &&
            filteredExpenses.length === 0 && (
              <div className="p-10 text-center">

                <div className="mb-4 text-5xl">
                  💸
                </div>

                <h2 className="text-xl font-bold text-gray-700">
                  No Expenses Found
                </h2>

                <p className="mt-2 text-gray-500">
                  {expenses.length === 0
                    ? "Abhi tak koi expense add nahi kiya gaya."
                    : "Search ya filter change karke dekhiye."}
                </p>

                {expenses.length ===
                  0 && (
                  <button
                    onClick={() =>
                      router.push(
                        "/pages/expenses/add-expense"
                      )
                    }
                    className="mt-5 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                  >
                    Add Your First Expense
                  </button>
                )}
              </div>
            )}

          {/* TABLE */}
          {!loading &&
            filteredExpenses.length >
              0 && (
              <div className="overflow-x-auto">

                <table className="w-full min-w-[1000px]">

                  <thead className="bg-gray-50">
                    <tr>

                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                        Title
                      </th>

                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                        Amount
                      </th>

                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                        Category
                      </th>

                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                        Payment
                      </th>

                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                        Date
                      </th>

                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                        Actions
                      </th>

                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-200">

                    {filteredExpenses.map(
                      (expense) => (
                        <tr
                          key={expense.id}
                          className="transition hover:bg-gray-50"
                        >

                          {/* TITLE */}
                          <td className="px-6 py-4">

                            <p className="font-semibold text-gray-800">
                              {expense.title}
                            </p>

                            {expense.description && (
                              <p className="mt-1 max-w-[200px] truncate text-sm text-gray-500">
                                {
                                  expense.description
                                }
                              </p>
                            )}

                          </td>

                          {/* AMOUNT */}
                          <td className="px-6 py-4">

                            <span className="font-semibold text-red-600">
                              ₹
                              {Number(
                                expense.amount
                              ).toLocaleString(
                                "en-IN"
                              )}
                            </span>

                          </td>

                          {/* CATEGORY */}
                          <td className="px-6 py-4">

                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                              {
                                expense.category
                              }
                            </span>

                          </td>

                          {/* PAYMENT */}
                          <td className="px-6 py-4">

                            <span className="text-sm text-gray-700">
                              {
                                expense.paymentMethod
                              }
                            </span>

                          </td>

                          {/* DATE */}
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {formatDate(
                              expense.date
                            )}
                          </td>

                          {/* ACTIONS */}
                          <td className="px-6 py-4">

                            <div className="flex justify-center gap-2">

                              {/* VIEW */}
                              <button
                                onClick={() =>
                                  router.push(
                                    `/pages/expenses/view/${expense.id}`
                                  )
                                }
                                className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
                              >
                                View
                              </button>

                              {/* EDIT */}
                              <button
                                onClick={() =>
                                  router.push(
                                    `/pages/expenses/edit/${expense.id}`
                                  )
                                }
                                className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-200"
                              >
                                Edit
                              </button>

                              {/* DELETE */}
                              <button
                                onClick={() =>
                                  handleDelete(
                                    expense.id
                                  )
                                }
                                className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-200"
                              >
                                Delete
                              </button>

                            </div>

                          </td>

                        </tr>
                      )
                    )}

                  </tbody>
                </table>
              </div>
            )}
        </div>
      </div>
    </div>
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

//       setExpenses(data);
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
//       const response = await fetch(`/api/expenses/all-expense/${id}`, {
//         method: "DELETE",
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Delete failed");
//       }

//       // Remove deleted expense from UI
//       setExpenses((previousExpenses) =>
//         previousExpenses.filter((expense) => expense.id !== id)
//       );

//       Swal.fire({
//         icon: "success",
//         title: "Deleted!",
//         text: "Expense successfully delete ho gaya.",
//         timer: 1500,
//         showConfirmButton: false,
//       });
//     } catch (error) {
//       console.error("Delete Expense Error:", error);

//       Swal.fire({
//         icon: "error",
//         title: "Delete Failed",
//         text: "Expense delete nahi ho paaya.",
//       });
//     }
//   };

//   // =========================
//   // GET UNIQUE CATEGORIES
//   // =========================
//   const categories = [
//     "All",
//     ...Array.from(
//       new Set(expenses.map((expense) => expense.category))
//     ),
//   ];

//   // =========================
//   // SEARCH + CATEGORY FILTER
//   // =========================
//   const filteredExpenses = expenses.filter((expense) => {
//     const searchText = search.toLowerCase();

//     const matchesSearch =
//       expense.title.toLowerCase().includes(searchText) ||
//       expense.category.toLowerCase().includes(searchText) ||
//       expense.paymentMethod.toLowerCase().includes(searchText);

//     const matchesCategory =
//       selectedCategory === "All" ||
//       expense.category === selectedCategory;

//     return matchesSearch && matchesCategory;
//   });

//   // =========================
//   // TOTAL AMOUNT
//   // =========================
//   const totalAmount = filteredExpenses.reduce(
//     (total, expense) => total + Number(expense.amount),
//     0
//   );

//   // =========================
//   // DATE FORMAT
//   // =========================
//   const formatDate = (date: string) => {
//     return new Date(date).toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 md:p-8">
//       <div className="mx-auto max-w-7xl">

//         {/* ================= HEADER ================= */}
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
//             onClick={() => router.push("/pages/expenses/add-expense")}
//             className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
//           >
//             + Add Expense
//           </button>
//         </div>

//         {/* ================= SUMMARY ================= */}
//         <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">

//           {/* Total Expenses */}
//           <div className="rounded-xl bg-white p-5 shadow-sm">
//             <p className="text-sm font-medium text-gray-500">
//               Total Expenses
//             </p>

//             <h2 className="mt-2 text-2xl font-bold text-gray-800">
//               {filteredExpenses.length}
//             </h2>
//           </div>

//           {/* Total Amount */}
//           <div className="rounded-xl bg-white p-5 shadow-sm">
//             <p className="text-sm font-medium text-gray-500">
//               Total Amount
//             </p>

//             <h2 className="mt-2 text-2xl font-bold text-green-600">
//               ₹{totalAmount.toLocaleString("en-IN")}
//             </h2>
//           </div>

//           {/* Categories */}
//           <div className="rounded-xl bg-white p-5 shadow-sm">
//             <p className="text-sm font-medium text-gray-500">
//               Categories
//             </p>

//             <h2 className="mt-2 text-2xl font-bold text-blue-600">
//               {categories.length - 1}
//             </h2>
//           </div>

//         </div>

//         {/* ================= SEARCH & FILTER ================= */}
//         <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">

//           <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

//             {/* Search */}
//             <div>
//               <label className="mb-2 block text-sm font-semibold text-gray-700">
//                 Search Expense
//               </label>

//               <input
//                 type="text"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search title, category or payment method..."
//                 className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
//               />
//             </div>

//             {/* Category */}
//             <div>
//               <label className="mb-2 block text-sm font-semibold text-gray-700">
//                 Filter by Category
//               </label>

//               <select
//                 value={selectedCategory}
//                 onChange={(e) =>
//                   setSelectedCategory(e.target.value)
//                 }
//                 className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
//               >
//                 {categories.map((category) => (
//                   <option key={category} value={category}>
//                     {category}
//                   </option>
//                 ))}
//               </select>
//             </div>

//           </div>
//         </div>

//         {/* ================= EXPENSE TABLE ================= */}
//         <div className="overflow-hidden rounded-xl bg-white shadow-sm">

//           {/* Loading */}
//           {loading && (
//             <div className="p-10 text-center">
//               <div className="mb-3 text-4xl">⏳</div>

//               <p className="text-gray-500">
//                 Loading expenses...
//               </p>
//             </div>
//           )}

//           {/* No Expenses */}
//           {!loading && filteredExpenses.length === 0 && (
//             <div className="p-10 text-center">

//               <div className="mb-4 text-5xl">
//                 💸
//               </div>

//               <h2 className="text-xl font-bold text-gray-700">
//                 No Expenses Found
//               </h2>

//               <p className="mt-2 text-gray-500">
//                 {expenses.length === 0
//                   ? "Abhi tak koi expense add nahi kiya gaya."
//                   : "Search ya filter change karke dekhiye."}
//               </p>

//               {expenses.length === 0 && (
//                 <button
//                   onClick={() =>
//                     router.push(
//                       "/pages/expenses/add-expense"
//                     )
//                   }
//                   className="mt-5 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
//                 >
//                   Add Your First Expense
//                 </button>
//               )}

//             </div>
//           )}

//           {/* Table */}
//           {!loading && filteredExpenses.length > 0 && (
//             <div className="overflow-x-auto">

//               <table className="w-full min-w-[1000px]">

//                 {/* Table Head */}
//                 <thead className="bg-gray-50">

//                   <tr>

//                     <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
//                       Title
//                     </th>

//                     <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
//                       Amount
//                     </th>

//                     <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
//                       Category
//                     </th>

//                     <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
//                       Payment
//                     </th>

//                     <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
//                       Date
//                     </th>

//                     <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
//                       Actions
//                     </th>

//                   </tr>

//                 </thead>

//                 {/* Table Body */}
//                 <tbody className="divide-y divide-gray-200">

//                   {filteredExpenses.map((expense) => (

//                     <tr
//                       key={expense.id}
//                       className="transition hover:bg-gray-50"
//                     >

//                       {/* Title */}
//                       <td className="px-6 py-4">

//                         <p className="font-semibold text-gray-800">
//                           {expense.title}
//                         </p>

//                         {expense.description && (
//                           <p className="mt-1 max-w-[200px] truncate text-sm text-gray-500">
//                             {expense.description}
//                           </p>
//                         )}

//                       </td>

//                       {/* Amount */}
//                       <td className="px-6 py-4">

//                         <span className="font-semibold text-red-600">
//                           ₹
//                           {Number(
//                             expense.amount
//                           ).toLocaleString("en-IN")}
//                         </span>

//                       </td>

//                       {/* Category */}
//                       <td className="px-6 py-4">

//                         <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
//                           {expense.category}
//                         </span>

//                       </td>

//                       {/* Payment Method */}
//                       <td className="px-6 py-4">

//                         <span className="text-sm text-gray-700">
//                           {expense.paymentMethod}
//                         </span>

//                       </td>

//                       {/* Date */}
//                       <td className="px-6 py-4 text-sm text-gray-600">
//                         {formatDate(expense.date)}
//                       </td>

//                       {/* Actions */}
//                       <td className="px-6 py-4">

//                         <div className="flex justify-center gap-2">

//                           {/* View */}
//                           <button
//                             onClick={() =>
//                               router.push(
//                                 `/pages/expenses/view/${expense.id}`
//                               )
//                             }
//                             className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
//                           >
//                             View
//                           </button>

//                           {/* Edit */}
//                           <button
//                             onClick={() =>
//                               router.push(
//                                 `/pages/expenses/edit/${expense.id}`
//                               )
//                             }
//                             className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-200"
//                           >
//                             Edit
//                           </button>

//                           {/* Delete */}
//                           <button
//                             onClick={() =>
//                               handleDelete(expense.id)
//                             }
//                             className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-200"
//                           >
//                             Delete
//                           </button>

//                         </div>

//                       </td>

//                     </tr>

//                   ))}

//                 </tbody>

//               </table>

//             </div>
//           )}

//         </div>

//       </div>
//     </div>
//   );
// }