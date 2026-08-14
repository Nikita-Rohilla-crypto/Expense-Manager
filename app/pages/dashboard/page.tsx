import Link from "next/link";
// import Sidebar from "@/app/components/sidebar";

export default function Dashboard() {
  const totalExpense = 15000;
  const todayExpense = 500;
  const monthExpense = 7500;

  const recentExpenses = [
    
    {
      title: "Electricity",
      amount: 1200,
      category: "Bills",
      date: "10 Aug 2026",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8  ">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-[#2E2910]">
          Welcome, Nikita 👋
        </h1>

        <Link href="/pages/expenses/add-expense">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg shadow-md transition duration-300">
            ➕ Add Expense
          </button>
        </Link>

        <Link href="/pages/expenses/edit">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg shadow-md transition duration-300">
            Edit expense
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white rounded-lg p-6 shadow-lg">
          <h2 className="text-lg ">Total Expense</h2>
          <p className="text-3xl font-bold mt-2">₹{totalExpense}</p>
        </div>

        <div className="bg-green-500 text-white rounded-lg p-6 shadow-lg">
          <h2 className="text-lg">Today's Expense</h2>
          <p className="text-3xl font-bold mt-2">₹{todayExpense}</p>
        </div>

        <div className="bg-purple-500 text-white rounded-lg p-6 shadow-lg">
          <h2 className="text-lg">This Month Expense</h2>
          <p className="text-3xl font-bold mt-2">₹{monthExpense}</p>
        </div>
      </div>

      <div className="bg-white mt-10 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4  text-[#2E2910]">
          Recent Expenses
        </h2>

        <table className="w-full text-[#2E2910]  border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3">Title</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Category</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {recentExpenses.map((expense, index) => (
              <tr key={index} className="text-center border-b">
                <td className="p-3">{expense.title}</td>
                <td className="p-3">₹{expense.amount}</td>
                <td className="p-3">{expense.category}</td>
                <td className="p-3">{expense.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
