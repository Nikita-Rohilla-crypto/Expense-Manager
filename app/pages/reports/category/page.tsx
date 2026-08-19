// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Swal from "sweetalert2";

// type Category = {
//   category: string;
//   amount: number;
//   totalTransactions: number;
//   expenses: Expense[];
// };

// type Expense = {
//   id: string;
//   title: string;
//   amount: number;
//   category: string;
//   date: string;
//   paymentMethod: string;
//   description?: string | null;
// };

// type CategoryReport = {
//   totalExpense: number;
//   totalCategories: number;
//   categories: Category[];
// };

// export default function CategoryReportPage() {
//   const router = useRouter();

//   const [categories, setCategories] = useState<Category[]>(
//     []
//   );

//   const [totalExpense, setTotalExpense] = useState(0);

//   const [totalCategories, setTotalCategories] =
//     useState(0);

//   const [loading, setLoading] = useState(true);

//   const [selectedCategory, setSelectedCategory] =
//     useState<string | null>(null);

//   // ==========================
//   // FETCH CATEGORY REPORT
//   // ==========================
//   const fetchCategoryReport = async () => {
//     try {
//       setLoading(true);

//       const response = await fetch(
//         "/api/reports/category",
//         {
//           cache: "no-store",
//         }
//       );

//       const data: CategoryReport | { message: string } =
//         await response.json();

//       if (!response.ok) {
//         throw new Error(
//           "message" in data
//             ? data.message
//             : "Unable to load category report."
//         );
//       }

//       if ("categories" in data) {
//         setCategories(data.categories);
//         setTotalExpense(data.totalExpense);
//         setTotalCategories(data.totalCategories);
//       }
//     } catch (error) {
//       console.error(
//         "Category Report Error:",
//         error
//       );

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
//     }
//   };

//   // ==========================
//   // LOAD REPORT
//   // ==========================
//   useEffect(() => {
//     fetchCategoryReport();
//   }, []);

//   // ==========================
//   // LOADING
//   // ==========================
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-100 flex justify-center items-center">
//         <p className="text-xl font-semibold text-gray-700">
//           Loading Category Report...
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 px-4 py-8">

//       <div className="max-w-6xl mx-auto">

//         {/* ==========================
//             HEADER
//         ========================== */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">

//           <div>
//             <h1 className="text-4xl font-bold text-[#5E3122]">
//               Category Report
//             </h1>

//             <p className="text-gray-500 mt-2">
//               Analyze your expenses category-wise.
//             </p>
//           </div>

//           <button
//             onClick={() =>
//               router.push("/pages/reports")
//             }
//             className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold"
//           >
//             ← Back to Reports
//           </button>

//         </div>

//         {/* ==========================
//             SUMMARY
//         ========================== */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

//           <div className="bg-white rounded-2xl shadow-lg p-6">

//             <p className="text-gray-500">
//               Total Expense
//             </p>

//             <h2 className="text-3xl font-bold text-[#5E3122] mt-2">
//               ₹{" "}
//               {totalExpense.toLocaleString("en-IN")}
//             </h2>

//           </div>

//           <div className="bg-white rounded-2xl shadow-lg p-6">

//             <p className="text-gray-500">
//               Total Categories
//             </p>

//             <h2 className="text-3xl font-bold text-[#5E3122] mt-2">
//               {totalCategories}
//             </h2>

//           </div>

//         </div>

//         {/* ==========================
//             NO DATA
//         ========================== */}
//         {categories.length === 0 && (
//           <div className="bg-white rounded-2xl shadow-lg p-10 text-center">

//             <h2 className="text-2xl font-bold text-gray-800">
//               No Expenses Found
//             </h2>

//             <p className="text-gray-500 mt-2">
//               Add some expenses to see your category report.
//             </p>

//           </div>
//         )}

//         {/* ==========================
//             CATEGORY CARDS
//         ========================== */}
//         {categories.length > 0 && (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

//             {categories.map((item) => {

//               const percentage =
//                 totalExpense > 0
//                   ? (item.amount / totalExpense) * 100
//                   : 0;

//               return (
//                 <div
//                   key={item.category}
//                   className="bg-white rounded-2xl shadow-lg p-6"
//                 >

//                   <div className="flex justify-between items-center">

//                     <h2 className="text-xl font-bold text-gray-800">
//                       {item.category}
//                     </h2>

//                     <span className="text-sm text-gray-500">
//                       {percentage.toFixed(1)}%
//                     </span>

//                   </div>

//                   <p className="text-3xl font-bold text-[#5E3122] mt-4">
//                     ₹{" "}
//                     {item.amount.toLocaleString("en-IN")}
//                   </p>

//                   <p className="text-gray-500 mt-2">
//                     {item.totalTransactions} transaction
//                     {item.totalTransactions !== 1
//                       ? "s"
//                       : ""}
//                   </p>

//                   {/* Progress bar */}
//                   <div className="w-full bg-gray-200 rounded-full h-3 mt-5">

//                     <div
//                       className="bg-[#5E3122] h-3 rounded-full"
//                       style={{
//                         width: `${percentage}%`,
//                       }}
//                     />

//                   </div>

//                   <button
//                     onClick={() =>
//                       setSelectedCategory(
//                         selectedCategory ===
//                           item.category
//                           ? null
//                           : item.category
//                       )
//                     }
//                     className="w-full mt-5 bg-[#5E3122] hover:bg-[#472419] text-white py-3 rounded-lg font-semibold transition"
//                   >
//                     {selectedCategory ===
//                     item.category
//                       ? "Hide Expenses"
//                       : "View Expenses"}
//                   </button>

//                   {/* ==========================
//                       CATEGORY EXPENSES
//                   ========================== */}
//                   {selectedCategory ===
//                     item.category && (
//                     <div className="mt-5 border-t pt-5">

//                       {item.expenses.map(
//                         (expense) => (
//                           <div
//                             key={expense.id}
//                             className="border-b py-3 last:border-b-0"
//                           >

//                             <div className="flex justify-between gap-3">

//                               <div>
//                                 <p className="font-semibold text-gray-800">
//                                   {expense.title}
//                                 </p>

//                                 <p className="text-sm text-gray-500">
//                                   {new Date(
//                                     expense.date
//                                   ).toLocaleDateString(
//                                     "en-IN"
//                                   )}
//                                 </p>
//                               </div>

//                               <p className="font-bold text-[#5E3122]">
//                                 ₹{" "}
//                                 {expense.amount.toLocaleString(
//                                   "en-IN"
//                                 )}
//                               </p>

//                             </div>

//                           </div>
//                         )
//                       )}

//                     </div>
//                   )}

//                 </div>
//               );
//             })}

//           </div>
//         )}

//       </div>
//     </div>
//   );
// }