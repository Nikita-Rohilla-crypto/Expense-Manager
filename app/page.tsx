"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1026] text-white">
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold">
            Welcome to{" "}
            <span className="text-[#D4AF37]">
              Expense Manager
            </span>
          </h1>

          <p className="mt-4 text-gray-400">
            Manage your expenses. Master your future.
          </p>

          <div className="mt-8 flex gap-4 justify-center">
            <Link
              href="/pages/login"
              className="px-6 py-3 rounded-lg border border-indigo-500 text-white"
            >
              Login
            </Link>

            <Link
              href="/pages/register"
              className="px-6 py-3 rounded-lg bg-[#D4AF37] text-[#0B1026] font-semibold"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}



// export default function Home() {
//   return(
//     <div className= "w-screen h-screen p-8 text-center  bg-[#E8A07C] flex flex-col justify-center items-center ">
//       <h1 className="text-3xl font-bold mt-10">Welcome to the  Expense Manager
//       </h1>
//       <p className = "text-gray-500 mt-2">project</p>
//     </div>
//   );
// }