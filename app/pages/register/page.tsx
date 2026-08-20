"use client";

import { useState } from "react";
import Swal from "sweetalert2";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Wallet,
  BarChart3,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        await Swal.fire({
          icon: "success",
          title: "Registration Successful!",
          text: data.message,
          confirmButtonColor: "#6366F1",
          background: "#111111",
          color: "#FFFFFF",
        });

        setForm({
          name: "",
          email: "",
          password: "",
        });

        router.push("/pages/login");
      } else {
        Swal.fire({
          icon: "error",
          title: "Registration Failed",
          text: data.message,
          confirmButtonColor: "#6366F1",
          background: "#111111",
          color: "#FFFFFF",
        });
      }
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Unable to connect to server.",
        confirmButtonColor: "#6366F1",
        background: "#111111",
        color: "#FFFFFF",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] flex items-center justify-center px-4 py-6 md:px-8">

      {/* Main Container */}
      <div className="w-full max-w-6xl min-h-[700px] overflow-hidden rounded-[30px] border border-white/10 bg-[#0D0D0D] shadow-2xl shadow-black/60 flex flex-col lg:flex-row">

        {/* =====================================================
            LEFT SIDE
        ===================================================== */}

        <section className="hidden lg:flex lg:w-[47%] relative overflow-hidden bg-gradient-to-br from-[#050505] via-[#0F172A] to-[#1E1B4B] p-12 xl:p-14 flex-col justify-between">

          {/* Background Glow */}

          <div className="absolute -top-40 -right-40 h-[420px] w-[420px] rounded-full bg-indigo-600/10 blur-3xl" />

          <div className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-3xl" />

          <div className="absolute right-16 top-1/2 h-28 w-28 rounded-full border border-indigo-500/10" />

          <div className="absolute left-20 bottom-32 h-16 w-16 rounded-full border border-violet-500/10" />

          {/* Logo */}

          <div className="relative z-10 flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-900/40">
              <Wallet size={24} className="text-white" />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                Expense<span className="text-indigo-400">Flow</span>
              </h2>

              <p className="mt-0.5 text-xs text-gray-500">
                Smart Expense Management
              </p>
            </div>

          </div>

          {/* Main Content */}

          <div className="relative z-10 max-w-md">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5">

              <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-lg shadow-indigo-500/50" />

              <span className="text-[11px] font-semibold tracking-wider text-indigo-300">
                SMART FINANCIAL MANAGEMENT
              </span>

            </div>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white xl:text-5xl">

              Take control
              <br />

              of your{" "}

              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                finances.
              </span>

            </h1>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-500">
              Track expenses, manage your budget and understand
              your spending habits with a simple and powerful
              expense management platform.
            </p>

            {/* Features */}

            <div className="mt-10 space-y-4">

              {/* Feature 1 */}

              <div className="group flex items-center gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10">

                  <Wallet
                    size={19}
                    className="text-indigo-400"
                  />

                </div>

                <div>

                  <p className="text-sm font-semibold text-gray-200">
                    Expense Tracking
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Keep all your expenses organized.
                  </p>

                </div>

              </div>

              {/* Feature 2 */}

              <div className="group flex items-center gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10">

                  <BarChart3
                    size={19}
                    className="text-indigo-400"
                  />

                </div>

                <div>

                  <p className="text-sm font-semibold text-gray-200">
                    Financial Insights
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Understand your spending patterns.
                  </p>

                </div>

              </div>

              {/* Feature 3 */}

              <div className="group flex items-center gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10">

                  <TrendingUp
                    size={19}
                    className="text-indigo-400"
                  />

                </div>

                <div>

                  <p className="text-sm font-semibold text-gray-200">
                    Better Decisions
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Build smarter spending habits.
                  </p>

                </div>

              </div>

              {/* Feature 4 */}

              <div className="group flex items-center gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] transition group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10">

                  <ShieldCheck
                    size={19}
                    className="text-indigo-400"
                  />

                </div>

                <div>

                  <p className="text-sm font-semibold text-gray-200">
                    Secure Account
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    Your account stays protected.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Footer */}

          <p className="relative z-10 text-xs text-gray-700">
            © 2026 ExpenseFlow. All rights reserved.
          </p>

        </section>

        {/* =====================================================
            RIGHT SIDE
        ===================================================== */}

        <section className="flex w-full items-center justify-center bg-[#0D0D0D] px-6 py-10 sm:px-10 md:px-16 lg:w-[53%]">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}

            <div className="mb-10 flex items-center gap-3 lg:hidden">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600">

                <Wallet
                  size={21}
                  className="text-white"
                />

              </div>

              <div>

                <h2 className="text-lg font-bold text-white">

                  Expense
                  <span className="text-indigo-400">
                    Flow
                  </span>

                </h2>

                <p className="text-[11px] text-gray-600">
                  Smart Expense Management
                </p>

              </div>

            </div>

            {/* Heading */}

            <div className="mb-8">

              <p className="mb-3 text-xs font-bold tracking-[0.18em] text-indigo-400">
                GET STARTED
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                Create your account
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Join ExpenseFlow and start managing your money
                smarter.
              </p>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Name */}

              <div>

                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-gray-300"
                >
                  Full Name
                </label>

                <div className="relative">

                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
                  />

                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    className="h-12 w-full rounded-xl border border-white/10 bg-[#151515] pl-11 pr-4 text-sm text-white outline-none placeholder:text-gray-600 transition-all hover:border-white/20 focus:border-indigo-500 focus:bg-[#181818] focus:ring-4 focus:ring-indigo-500/10"
                  />

                </div>

              </div>

              {/* Email */}

              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-gray-300"
                >
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className="h-12 w-full rounded-xl border border-white/10 bg-[#151515] pl-11 pr-4 text-sm text-white outline-none placeholder:text-gray-600 transition-all hover:border-white/20 focus:border-indigo-500 focus:bg-[#181818] focus:ring-4 focus:ring-indigo-500/10"
                  />

                </div>

              </div>

              {/* Password */}

              <div>

                <div className="mb-2 flex items-center justify-between">

                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-gray-300"
                  >
                    Password
                  </label>

                  <span className="text-[11px] text-gray-600">
                    Minimum 6 characters
                  </span>

                </div>

                <div className="relative">

                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    className="h-12 w-full rounded-xl border border-white/10 bg-[#151515] pl-11 pr-12 text-sm text-white outline-none placeholder:text-gray-600 transition-all hover:border-white/20 focus:border-indigo-500 focus:bg-[#181818] focus:ring-4 focus:ring-indigo-500/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 transition hover:text-indigo-400"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* Submit */}

              <button
                type="submit"
                disabled={loading}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-lg shadow-indigo-900/30 transition-all duration-300 hover:from-indigo-500 hover:to-violet-500 hover:shadow-xl hover:shadow-indigo-900/40 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account

                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}

              </button>

            </form>

            {/* Divider */}

            <div className="my-7 flex items-center gap-4">

              <div className="h-px flex-1 bg-white/10" />

              <span className="text-[11px] font-medium uppercase text-gray-600">
                OR
              </span>

              <div className="h-px flex-1 bg-white/10" />

            </div>

            {/* Google */}

            <button
              type="button"
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/pages/dashboard",
                })
              }
              className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-[#151515] text-sm font-semibold text-gray-300 transition-all hover:border-white/20 hover:bg-[#1A1A1A] hover:text-white"
            >

              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="h-5 w-5"
              />

              Continue with Google

            </button>

            {/* Login */}

            <p className="mt-7 text-center text-sm text-gray-500">

              Already have an account?{" "}

              <Link
                href="/pages/login"
                className="font-semibold text-indigo-400 transition-colors hover:text-indigo-300"
              >
                Sign in
              </Link>

            </p>

            {/* Terms */}

            <p className="mt-6 px-4 text-center text-[11px] leading-5 text-gray-700">

              By creating an account, you agree to our{" "}

              <span className="text-gray-500">
                Terms of Service
              </span>{" "}

              and{" "}

              <span className="text-gray-500">
                Privacy Policy
              </span>

              .

            </p>

          </div>

        </section>

      </div>
    </main>
  );
}







