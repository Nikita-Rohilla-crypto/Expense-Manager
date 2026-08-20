"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { status } = useSession();
  const isLoggedIn = status === "authenticated";

  return (
    <nav className="bg-[#111827] text-white shadow-xl border-b border-indigo-500/20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-16">

          {/* =============================== */}
          {/* LOGO */}
          {/* =============================== */}

          <Link
            href="/"
            className="group flex items-center gap-2 text-white"
          >
            <span className="text-2xl transition-transform duration-300 group-hover:scale-110">
              💰
            </span>

            <span className="text-2xl font-bold tracking-tight">
              Expense
              <span className="text-[#F4C95D]"> Manager</span>
            </span>
          </Link>

          {/* =============================== */}
          {/* DESKTOP MENU */}
          {/* =============================== */}

          <div className="hidden md:flex items-center space-x-1">

            <Link
              href="/pages/dashboard"
              className="text-gray-200 hover:text-[#F4C95D] hover:bg-white/5 font-medium px-4 py-2 rounded-lg transition-all duration-200"
            >
              Dashboard
            </Link>

            <Link
              href="/pages/expenses/all-expense"
              className="text-gray-200 hover:text-[#F4C95D] hover:bg-white/5 font-medium px-4 py-2 rounded-lg transition-all duration-200"
            >
              Expenses
            </Link>

            <Link
              href="/pages/reports"
              className="text-gray-200 hover:text-[#F4C95D] hover:bg-white/5 font-medium px-4 py-2 rounded-lg transition-all duration-200"
            >
              Reports
            </Link>

            <Link
              href="/pages/profile"
              className="text-gray-200 hover:text-[#F4C95D] hover:bg-white/5 font-medium px-4 py-2 rounded-lg transition-all duration-200"
            >
              Profile
            </Link>

            {/* =============================== */}
            {/* AUTH BUTTONS */}
            {/* =============================== */}

            {isLoggedIn ? (
              <button
                onClick={() =>
                  signOut({
                    callbackUrl: "/pages/login",
                  })
                }
                className="ml-3 bg-[#F4C95D] text-[#111827] hover:bg-[#FDE68A] px-5 py-2 rounded-lg font-bold shadow-md shadow-yellow-500/10 transition-all duration-300"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  href="/pages/register"
                  className="ml-3 border border-[#F4C95D]/60 text-[#F4C95D] hover:bg-[#F4C95D] hover:text-[#111827] px-5 py-2 rounded-lg font-semibold transition-all duration-300"
                >
                  Register
                </Link>

                <Link
                  href="/pages/login"
                  className="ml-3 border border-[#F4C95D]/60 text-[#F4C95D] hover:bg-[#F4C95D] hover:text-[#111827] px-5 py-2 rounded-lg font-semibold transition-all duration-300"
                >
                  Login
                </Link>
              </>
            )}
          </div>

          {/* =============================== */}
          {/* MOBILE MENU BUTTON */}
          {/* =============================== */}

          <button
            className="md:hidden text-white text-3xl w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors duration-200"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* =============================== */}
        {/* MOBILE MENU */}
        {/* =============================== */}

        {menuOpen && (
          <div className="md:hidden bg-[#172554] border-t border-indigo-400/20 pb-4 pt-2">

            <Link
              href="/pages/dashboard"
              className="block px-4 py-3 text-gray-100 hover:text-[#F4C95D] hover:bg-white/5 rounded-lg font-medium transition-all duration-200"
            >
              Dashboard
            </Link>

            <Link
              href="/pages/expenses/all-expense"
              className="block px-4 py-3 text-gray-100 hover:text-[#F4C95D] hover:bg-white/5 rounded-lg font-medium transition-all duration-200"
            >
              Expenses
            </Link>

            <Link
              href="/pages/expenses/add-expense"
              className="block px-4 py-3 text-gray-100 hover:text-[#F4C95D] hover:bg-white/5 rounded-lg font-medium transition-all duration-200"
            >
              Add Expense
            </Link>

            <Link
              href="/pages/reports"
              className="block px-4 py-3 text-gray-100 hover:text-[#F4C95D] hover:bg-white/5 rounded-lg font-medium transition-all duration-200"
            >
              Reports
            </Link>

            <Link
              href="/pages/profile"
              className="block px-4 py-3 text-gray-100 hover:text-[#F4C95D] hover:bg-white/5 rounded-lg font-medium transition-all duration-200"
            >
              Profile
            </Link>

            {/* =============================== */}
            {/* MOBILE AUTH */}
            {/* =============================== */}

            {isLoggedIn ? (
              <button
                onClick={() =>
                  signOut({
                    callbackUrl: "/pages/login",
                  })
                }
                className="block w-full text-left px-4 py-3 mt-2 bg-[#F4C95D] text-[#111827] hover:bg-[#FDE68A] rounded-lg font-bold transition-all duration-300"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  href="/pages/register"
                  className="block px-4 py-3 mt-2 text-center border border-[#F4C95D]/60 text-[#F4C95D] hover:bg-[#F4C95D] hover:text-[#111827] rounded-lg font-semibold transition-all duration-300"
                >
                  Register
                </Link>

                <Link
                  href="/pages/login"
                  className="block px-4 py-3 mt-2 text-center border border-[#F4C95D]/60 text-[#F4C95D] hover:bg-[#F4C95D] hover:text-[#111827] rounded-lg font-semibold transition-all duration-300"
                >
                  Login
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}



