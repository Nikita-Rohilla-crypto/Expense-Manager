// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Swal from "sweetalert2";

// type Expense = {
//   id: string;
//   title: string;
//   amount: number;
//   category: string;
//   date: string;
//   paymentMethod?: string | null;
//   description?: string | null;
// };

// type MonthlyReport = {
//   month: string;
//   totalExpense: number;
//   totalTransactions: number;
//   expenses: Expense[];
// };

// export default function MonthlyReportPage() {
//   const router = useRouter();

//   const [selectedMonth, setSelectedMonth] = useState("");
//   const [expenses, setExpenses] = useState<Expense[]>([]);
//   const [totalExpense, setTotalExpense] = useState(0);
//   const [totalTransactions, setTotalTransactions] = useState(0);

//   const [loading, setLoading] = useState(false);
//   const [initialLoading, setInitialLoading] = useState(true);

//   // =========================
//   // GET CURRENT MONTH
//   // =========================
//   const getCurrentMonth = () => {
//     const today = new Date();

//     const year = today.getFullYear();
//     const month = String(today.getMonth() + 1).padStart(2, "0");

//     return `${year}-${month}`;
//   };

//   // =========================
//   // FORMAT MONTH
//   // =========================
//   const formatMonth = (month: string) => {
//     if (!month) return "";

//     const [year, monthNumber] = month.split("-");

//     const date = new Date(
//       Number(year),
//       Number(monthNumber) - 1,
//       1
//     );

//     return date.toLocaleDateString("en-IN", {
//       month: "long",
//       year: "numeric",
//     });
//   };

//   // =========================
//   // FETCH MONTHLY EXPENSES
//   // =========================
//   const fetchMonthlyExpenses = async (month: string) => {
//     if (!month) return;

//     try {
//       setLoading(true);

//       const response = await fetch(
//         `/api/reports/monthly?month=${month}`,
//         {
//           cache: "no-store",
//         }
//       );

//       const data: MonthlyReport | { message: string } =
//         await response.json();

//       if (!response.ok) {
//         throw new Error(
//           "message" in data
//             ? data.message
//             : "Unable to fetch monthly report."
//         );
//       }

//       if ("expenses" in data) {
//         setExpenses(data.expenses);
//         setTotalExpense(data.totalExpense);
//         setTotalTransactions(data.totalTransactions);
//       }
//     } catch (error) {
//       console.error("Monthly Report Error:", error);

//       Swal.fire({
//         icon: "error",
//         title: "Unable to Load Report",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Something went wrong.",
//         confirmButtonColor: "#5E3122",
//       });
//     } finally {
//       setLoading(false);
//       setInitialLoading(false);
//     }
//   };

//   // =========================
//   // LOAD CURRENT MONTH
//   // =========================
//   useEffect(() => {
//     const currentMonth = getCurrentMonth();

//     setSelectedMonth(currentMonth);
//     fetchMonthlyExpenses(currentMonth);
//   }, []);

//   // =========================
//   // HANDLE MONTH CHANGE
//   // =========================
//   const handleMonthChange = (
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const month = event.target.value;

//     setSelectedMonth(month);

//     if (month) {
//       fetchMonthlyExpenses(month);
//     }
//   };

//   // =========================
//   // BACK TO REPORTS
//   // =========================
//   const handleBack = () => {
//     router.push("/pages/reports");
//   };

//   // =========================
//   // INITIAL LOADING
//   // =========================
//   if (initialLoading) {
//     return (
//       <div className="min-h-screen bg-gray-100 flex justify-center items-center">
//         <p className="text-xl font-semibold text-gray-700">
//           Loading Monthly Report...
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 px-4 py-8">

//       <div className="max-w-6xl mx-auto">

//         {/* =========================
//             HEADER
//         ========================= */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">

//           <div>
//             <h1 className="text-4xl font-bold text-[#5E3122]">
//               Monthly Report
//             </h1>

//             <p className="text-gray-500 mt-2">
//               View and analyze your monthly expenses.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleBack}
//             className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition"
//           >
//             ← Back to Reports
//           </button>

//         </div>

//         {/* =========================
//             MONTH SELECTOR
//         ========================= */}
//         <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

//           <label
//             htmlFor="month"
//             className="block text-gray-700 font-semibold mb-2"
//           >
//             Select Month
//           </label>

//           <input
//             id="month"
//             type="month"
//             value={selectedMonth}
//             onChange={handleMonthChange}
//             className="w-full md:w-80 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#5E3122] focus:border-[#5E3122]"
//           />

//           {selectedMonth && (
//             <p className="mt-3 text-gray-600">
//               Showing expenses for{" "}
//               <span className="font-semibold text-[#5E3122]">
//                 {formatMonth(selectedMonth)}
//               </span>
//             </p>
//           )}

//         </div>

//         {/* =========================
//             SUMMARY CARDS
//         ========================= */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

//           {/* Total Expense */}
//           <div className="bg-white rounded-2xl shadow-lg p-6">

//             <p className="text-gray-500">
//               Total Monthly Expense
//             </p>

//             <h2 className="text-3xl font-bold text-[#5E3122] mt-2">
//               ₹{" "}
//               {totalExpense.toLocaleString("en-IN")}
//             </h2>

//           </div>

//           {/* Transactions */}
//           <div className="bg-white rounded-2xl shadow-lg p-6">

//             <p className="text-gray-500">
//               Total Transactions
//             </p>

//             <h2 className="text-3xl font-bold text-[#5E3122] mt-2">
//               {totalTransactions}
//             </h2>

//           </div>

//         </div>

//         {/* =========================
//             LOADING
//         ========================= */}
//         {loading && (
//           <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 text-center">
//             <p className="text-gray-600 font-semibold">
//               Loading expenses...
//             </p>
//           </div>
//         )}

//         {/* =========================
//             NO EXPENSE
//         ========================= */}
//         {!loading && expenses.length === 0 && (
//           <div className="bg-white rounded-2xl shadow-lg p-10 text-center">

//             <h2 className="text-2xl font-bold text-gray-800">
//               No Expenses Found
//             </h2>

//             <p className="text-gray-500 mt-2">
//               There are no expenses for{" "}
//               {formatMonth(selectedMonth)}.
//             </p>

//           </div>
//         )}

//         {/* =========================
//             EXPENSE TABLE
//         ========================= */}
//         {!loading && expenses.length > 0 && (
//           <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

//             <div className="p-6 border-b">
//               <h2 className="text-2xl font-bold text-gray-800">
//                 Expenses
//               </h2>

//               <p className="text-gray-500 mt-1">
//                 {expenses.length} expense
//                 {expenses.length !== 1 ? "s" : ""} found
//               </p>
//             </div>

//             <div className="overflow-x-auto">

//               <table className="w-full">

//                 <thead className="bg-gray-100">

//                   <tr>

//                     <th className="text-left p-4 font-semibold text-gray-700">
//                       Title
//                     </th>

//                     <th className="text-left p-4 font-semibold text-gray-700">
//                       Category
//                     </th>

//                     <th className="text-left p-4 font-semibold text-gray-700">
//                       Amount
//                     </th>

//                     <th className="text-left p-4 font-semibold text-gray-700">
//                       Payment Method
//                     </th>

//                     <th className="text-left p-4 font-semibold text-gray-700">
//                       Date
//                     </th>

//                   </tr>

//                 </thead>

//                 <tbody>

//                   {expenses.map((expense) => (

//                     <tr
//                       key={expense.id}
//                       className="border-t hover:bg-gray-50 transition"
//                     >

//                       <td className="p-4">
//                         <div>
//                           <p className="font-semibold text-gray-900">
//                             {expense.title}
//                           </p>

//                           {expense.description && (
//                             <p className="text-sm text-gray-500 mt-1">
//                               {expense.description}
//                             </p>
//                           )}
//                         </div>
//                       </td>

//                       <td className="p-4">
//                         <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
//                           {expense.category}
//                         </span>
//                       </td>

//                       <td className="p-4 font-bold text-[#5E3122]">
//                         ₹{" "}
//                         {Number(expense.amount).toLocaleString(
//                           "en-IN"
//                         )}
//                       </td>

//                       <td className="p-4 text-gray-700">
//                         {expense.paymentMethod || "—"}
//                       </td>

//                       <td className="p-4 text-gray-700">
//                         {new Date(
//                           expense.date
//                         ).toLocaleDateString("en-IN")}
//                       </td>

//                     </tr>

//                   ))}

//                 </tbody>

//               </table>

//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }