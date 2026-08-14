"use client";

import Link from "next/link";
import { useState } from "react";

export default function navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-[#760031] text-white shadow-lg">
    <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-white">
            💰  Expense Manager
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/pages/dashboard"
              className="text-white hover:text-yellow-300 font-medium"
            >
              Dashboard
            </Link>

            <Link
              href="/pages/expenses"
              className="text-white hover:text-yellow-300 font-medium"
            >
              Expenses
            </Link>

            {/* <Link
              href="/pages/expenses/add-expense"
              className="text-white hover:text-yellow-300 font-medium"
            >
              Add Expense
            </Link> */}

            <Link
              href="/reports"
              className="text-white hover:text-yellow-300 font-medium"
            >
              Reports
            </Link>

            <Link
              href="/pages/profile"
              className="text-white hover:text-yellow-300 font-medium"
            >
              Profile
            </Link>

            <Link
              href="/pages/register"
              className="bg-[#66BB6A] hover:bg-[#F1E5A1] text-white px-4 py-2 rounded-lg"
            >
              Register
            </Link>

            <Link
              href="/pages/login"
              className="bg-[#66BB6A] hover:bg-[#F1E5A1] text-white px-4 py-2 rounded-lg"
            >
              Login
            </Link>

            <Link
              href="/pages/logout"
              className="bg-[#66BB6A] hover:bg-[#F1E5A1] text-white px-4 py-2 rounded-lg"
            >
              Logout
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-blue-700 pb-4">
            <Link
              href="/dashboard"
              className="block px-4 py-2 text-white hover:bg-blue-800"
            >
              Dashboard
            </Link>

            <Link
              href="/expenses"
              className="block px-4 py-2 text-white hover:bg-blue-800"
            >
              Expenses
            </Link>

            <Link
              href="/add-expense"
              className="block px-4 py-2 text-white hover:bg-blue-800"
            >
              Add Expense
            </Link>

            <Link
              href="/reports"
              className="block px-4 py-2 text-white hover:bg-blue-800"
            >
              Reports
            </Link>

            <Link
              href="/profile"
              className="block px-4 py-2 text-white hover:bg-blue-800"
            >
              Profile
            </Link>

            <Link
              href="/Register"
              className="block px-4 py-2 text-white hover:bg-[#F1E5A1]"
            >
              Register
            </Link>

            <Link
              href="/Login"
              className="block px-4 py-2 text-white hover:bg-[#F1E5A1]"
            >
              Login
            </Link>

            <Link
              href="/Logout"
              className="block px-4 py-2 text-white hover:bg-[#F1E5A1]"
            >
              Logout
            </Link>

            
          </div>
        )}
      </div>
    </nav>
  );
}