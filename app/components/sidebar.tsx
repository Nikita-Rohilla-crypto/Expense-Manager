// "use client";

// import Link from "next/link";

// export default function Sidebar() {
//   return (
//     <aside className="w-64 h-screen bg-[#2E2910] text-white p-6">

//       <h1 className="text-2xl font-bold mb-10">
//         Expense Manager
//       </h1>

//       <nav className="flex flex-col gap-4">

//         {/* Add Expense */}
//         <Link
//           href="/expense/pages/add-expense"
//           className="p-3 rounded-lg hover:bg-yellow-500 hover:text-black transition"
//         >
//           ➕ Add Expense
//         </Link>

//         {/* Edit Expense */}
//         <Link
//           href="/expense/pages/edit/"
//           className="p-3 rounded-lg hover:bg-yellow-500 hover:text-black transition"
//         >
//           ✏️ Edit Expense
//         </Link>

//         {/* Reports */}
//         <Link
//           href="/pages/reports"
//           className="p-3 rounded-lg hover:bg-yellow-500 hover:text-black transition"
//         >
//           📊 Reports
//         </Link>

//       </nav>

//     </aside>
//   );
// }