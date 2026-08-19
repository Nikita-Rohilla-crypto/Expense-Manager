"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
};

type DashboardData = {
  totalExpenses: number;
  totalAmount: number;
  todayExpense: number;
  monthlyExpense: number;
  budget: number;
  remainingBudget: number;
  recentExpenses: Expense[];
};

export default function Dashboard() {
  const { data: session } = useSession();

  const [dashboard, setDashboard] = useState<DashboardData>({
    totalExpenses: 0,
    totalAmount: 0,
    todayExpense: 0,
    monthlyExpense: 0,
    budget: 0,
    remainingBudget: 0,
    recentExpenses: [],
  });

  const [loading, setLoading] = useState(true);

  const getDashboardData = async () => {
    try {
      const response = await fetch("/api/dashboard", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (response.ok) {
        setDashboard(data.dashboard);
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">
        <p className="text-xl font-semibold text-gray-700">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-[#2E2910]">
            Welcome, {session?.user?.name || "there"} 👋
          </h1>

          <p className="text-gray-600 mt-1">
            Here is your expense summary
          </p>
        </div>

        <Link href="/pages/expenses/add-expense">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg shadow-md transition duration-300">
            ➕ Add Expense
          </button>
        </Link>
      </div>


      {/* ================= DASHBOARD CARDS ================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* TOTAL EXPENSE */}
        <div className="bg-blue-500 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm font-medium">
            Total Expenses
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ₹{dashboard.totalAmount.toLocaleString("en-IN")}
          </h2>

          <p className="mt-2 text-sm">
            {dashboard.totalExpenses} Transactions
          </p>
        </div>


        {/* TODAY'S EXPENSE */}
        <div className="bg-green-500 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm font-medium">
            Today's Expenses
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ₹{dashboard.todayExpense.toLocaleString("en-IN")}
          </h2>

          <p className="mt-2 text-sm">
            Spent today
          </p>
        </div>


        {/* MONTHLY EXPENSE */}
        <div className="bg-purple-500 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm font-medium">
            This Month
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ₹{dashboard.monthlyExpense.toLocaleString("en-IN")}
          </h2>

          <p className="mt-2 text-sm">
            Monthly spending
          </p>
        </div>


        {/* REMAINING BUDGET */}
        <div className="bg-orange-500 text-white rounded-xl p-6 shadow-lg">
          <p className="text-sm font-medium">
            Remaining Budget
          </p>

          <h2 className="text-3xl font-bold mt-2">
            ₹{dashboard.remainingBudget.toLocaleString("en-IN")}
          </h2>

          <p className="mt-2 text-sm">
            Budget: ₹{dashboard.budget.toLocaleString("en-IN")}
          </p>
        </div>

      </div>


      {/* ================= BUDGET SUMMARY ================= */}

      <div className="bg-white mt-8 rounded-xl shadow-lg p-6">

        <div className="flex justify-between items-center mb-3">

          <h2 className="text-xl font-bold text-[#2E2910]">
            Monthly Budget
          </h2>

          <span className="font-semibold text-gray-700">
            ₹{dashboard.monthlyExpense.toLocaleString("en-IN")} / ₹
            {dashboard.budget.toLocaleString("en-IN")}
          </span>

        </div>


        {/* Progress Bar */}

        <div className="w-full bg-gray-200 rounded-full h-4">

          <div
            className="bg-blue-600 h-4 rounded-full transition-all duration-500"
            style={{
              width: `${
                dashboard.budget > 0
                  ? Math.min(
                      (dashboard.monthlyExpense /
                        dashboard.budget) *
                        100,
                      100
                    )
                  : 0
              }%`,
            }}
          ></div>

        </div>


        <p className="text-sm text-gray-500 mt-2">
          {dashboard.budget > 0
            ? Math.round(
                (dashboard.monthlyExpense /
                  dashboard.budget) *
                  100
              )
            : 0}
          % of your monthly budget used
        </p>

      </div>


      {/* ================= RECENT EXPENSES ================= */}

      <div className="bg-white mt-8 rounded-xl shadow-lg p-6">

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">

          <h2 className="text-2xl font-bold text-[#2E2910]">
            Recent Expenses
          </h2>

          <Link
            href="/pages/expenses"
            className="text-blue-600 hover:text-blue-800 font-semibold"
          >
            View All →
          </Link>

        </div>


        {dashboard.recentExpenses.length === 0 ? (

          <div className="text-center py-10">

            <p className="text-gray-500">
              No expenses found.
            </p>

            <Link href="/pages/expenses/add-expense">

              <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg">
                Add Your First Expense
              </button>

            </Link>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-[#2E2910] border-collapse">

              <thead>

                <tr className="bg-gray-200">

                  <th className="p-3 text-left">
                    Title
                  </th>

                  <th className="p-3 text-left">
                    Amount
                  </th>

                  <th className="p-3 text-left">
                    Category
                  </th>

                  <th className="p-3 text-left">
                    Date
                  </th>

                  <th className="p-3 text-center">
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {dashboard.recentExpenses.map((expense) => (

                  <tr
                    key={expense.id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-3 font-medium">
                      {expense.title}
                    </td>


                    <td className="p-3 font-semibold">
                      ₹{expense.amount.toLocaleString("en-IN")}
                    </td>


                    <td className="p-3">

                      <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                        {expense.category}
                      </span>

                    </td>


                    <td className="p-3">

                      {new Date(
                        expense.date
                      ).toLocaleDateString("en-IN")}

                    </td>


                    <td className="p-3 text-center">

                      <Link
                        href={`/pages/expenses/edit/${expense.id}`}
                      >

                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                          ✏️ Edit
                        </button>

                      </Link>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

// "use client";

// import Link from "next/link";
// import { useEffect, useState } from "react";

// type Expense = {
//   id: string;
//   title: string;
//   amount: number;
//   category: string;
//   date: string;
// };

// type DashboardData = {
//   totalExpenses: number;
//   totalAmount: number;
//   todayExpense: number;
//   monthlyExpense: number;
//   recentExpenses: Expense[];
// };

// export default function Dashboard() {
//   const [dashboard, setDashboard] = useState<DashboardData>({
//     totalExpenses: 0,
//     totalAmount: 0,
//     todayExpense: 0,
//     monthlyExpense: 0,
//     recentExpenses: [],
//   });

//   const [loading, setLoading] = useState(true);

//   const getDashboardData = async () => {
//     try {
//       const response = await fetch("/api/dashboard", {
//         method: "GET",
//         cache: "no-store",
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setDashboard(data.dashboard);
//       } else {
//         console.error(data.message);
//       }
//     } catch (error) {
//       console.error("Dashboard Error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getDashboardData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-100 flex justify-center items-center">
//         <p className="text-xl font-semibold text-gray-700">
//           Loading Dashboard...
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-3xl font-bold text-[#2E2910]">
//           Welcome, Nikita 👋
//         </h1>

//         <div className="flex gap-3">
//           {/* Add Expense */}
//           <Link href="/pages/expenses/add-expense">
//             <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg shadow-md transition duration-300">
//               ➕ Add Expense
//             </button>
//           </Link>

          
//         </div>
//       </div>

//       {/* Dashboard Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {/* Total Expense */}
//         <div className="bg-blue-500 text-white rounded-lg p-6 shadow-lg">
//           <h2 className="text-lg">Total Expense</h2>

//           <p className="text-3xl font-bold mt-2">₹{dashboard.totalAmount}</p>

//           <p className="mt-2">{dashboard.totalExpenses} Transactions</p>
//         </div>

//         {/* Today's Expense */}
//         <div className="bg-green-500 text-white rounded-lg p-6 shadow-lg">
//           <h2 className="text-lg">Today's Expense</h2>

//           <p className="text-3xl font-bold mt-2">₹{dashboard.todayExpense}</p>
//         </div>

//         {/* This Month */}
//         <div className="bg-purple-500 text-white rounded-lg p-6 shadow-lg">
//           <h2 className="text-lg">This Month Expense</h2>

//           <p className="text-3xl font-bold mt-2">₹{dashboard.monthlyExpense}</p>
//         </div>
//       </div>

//       {/* Recent Expenses */}
//       <div className="bg-white mt-10 rounded-lg shadow-lg p-6">
//         <h2 className="text-2xl font-bold mb-4 text-[#2E2910]">
//           Recent Expenses
//         </h2>

//         {dashboard.recentExpenses.length === 0 ? (
//           <p className="text-gray-500 text-center py-6">No expenses found.</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-[#2E2910] border-collapse">
//               <thead>
//                 <tr className="bg-gray-200">
//                   <th className="p-3">Title</th>

//                   <th className="p-3">Amount</th>

//                   <th className="p-3">Category</th>

//                   <th className="p-3">Date</th>

//                   <th className="p-3">Actions</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {dashboard.recentExpenses.map((expense) => (
//                   <tr key={expense.id} className="text-center border-b">
//                     <td className="p-3">{expense.title}</td>

//                     <td className="p-3">₹{expense.amount}</td>

//                     <td className="p-3">{expense.category}</td>

//                     <td className="p-3">
//                       {new Date(expense.date).toLocaleDateString("en-IN")}
//                     </td>

//                     <td className="p-3">
//                       <Link href={`/pages/expenses/edit/${expense.id}`}>
//                         <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
//                           ✏️ Edit
//                         </button>
//                       </Link>
//                     </td>

//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

