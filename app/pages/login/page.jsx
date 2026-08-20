"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Wallet,
  BarChart3,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email: form.email,
        password: form.password,
      });

      if (result?.error) {
        setError("Invalid email or password.");
        return;
      }

      router.push("/pages/dashboard");
    } catch (error) {
      console.error("Login Error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-4 md:p-8">

      {/* Main Card */}
      <div className="w-full max-w-6xl min-h-[680px] bg-[#0A0A0A] border border-white/10 rounded-[28px] overflow-hidden flex flex-col lg:flex-row shadow-[0_30px_100px_rgba(0,0,0,0.7)]">

        {/* =====================================================
            LEFT BRANDING SECTION
        ====================================================== */}

        <section className="hidden lg:flex lg:w-[46%] bg-black relative overflow-hidden p-12 xl:p-14 flex-col justify-between border-r border-white/10">

          {/* Background Glow */}

          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#10B981]/10 blur-3xl" />

          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#10B981]/5 blur-3xl" />

          <div className="absolute top-1/2 right-10 w-24 h-24 rounded-full border border-[#10B981]/20" />

          <div className="absolute top-1/2 right-20 w-10 h-10 rounded-full bg-[#10B981]/10 blur-xl" />

          {/* Logo */}

          <div className="relative z-10 flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-[#10B981] flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.2)]">

              <Wallet
                size={24}
                className="text-black"
              />

            </div>

            <div>

              <h2 className="text-xl font-bold tracking-tight text-white">
                Expense
                <span className="text-[#10B981]">
                  Flow
                </span>
              </h2>

              <p className="text-xs text-zinc-500 mt-0.5">
                Smart Expense Management
              </p>

            </div>

          </div>

          {/* Main Content */}

          <div className="relative z-10 max-w-md">

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-6">

              <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_10px_rgba(16,185,129,0.8)]" />

              <span className="text-[11px] font-semibold tracking-wider text-zinc-400">
                WELCOME BACK
              </span>

            </div>

            <h1 className="text-4xl xl:text-5xl font-bold leading-[1.1] tracking-tight text-white">

              Manage your money.
              <br />

              <span className="text-[#10B981]">
                Smarter every day.
              </span>

            </h1>

            <p className="mt-6 text-zinc-500 text-sm leading-7 max-w-sm">
              Your expenses, budget and financial insights are all
              in one place. Sign in and continue your journey toward
              better financial management.
            </p>

            {/* Features */}

            <div className="mt-10 space-y-4">

              {/* Feature 1 */}

              <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">

                  <Wallet
                    size={19}
                    className="text-[#10B981]"
                  />

                </div>

                <div>

                  <p className="font-semibold text-sm text-white">
                    Track Your Expenses
                  </p>

                  <p className="text-xs text-zinc-600 mt-1">
                    Keep your daily spending organized.
                  </p>

                </div>

              </div>

              {/* Feature 2 */}

              <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">

                  <BarChart3
                    size={19}
                    className="text-[#10B981]"
                  />

                </div>

                <div>

                  <p className="font-semibold text-sm text-white">
                    Analyze Your Spending
                  </p>

                  <p className="text-xs text-zinc-600 mt-1">
                    Get clear insights from your reports.
                  </p>

                </div>

              </div>

              {/* Feature 3 */}

              <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">

                  <TrendingUp
                    size={19}
                    className="text-[#10B981]"
                  />

                </div>

                <div>

                  <p className="font-semibold text-sm text-white">
                    Stay Within Budget
                  </p>

                  <p className="text-xs text-zinc-600 mt-1">
                    Make smarter financial decisions.
                  </p>

                </div>

              </div>

              {/* Feature 4 */}

              <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">

                  <ShieldCheck
                    size={19}
                    className="text-[#10B981]"
                  />

                </div>

                <div>

                  <p className="font-semibold text-sm text-white">
                    Secure & Private
                  </p>

                  <p className="text-xs text-zinc-600 mt-1">
                    Your account information stays protected.
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Footer */}

          <p className="relative z-10 text-xs text-zinc-700">
            © 2026 ExpenseFlow. All rights reserved.
          </p>

        </section>


        {/* =====================================================
            RIGHT LOGIN SECTION
        ====================================================== */}

        <section className="w-full lg:w-[54%] bg-[#0A0A0A] flex items-center justify-center px-6 py-10 sm:px-10 md:px-16">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}

            <div className="flex lg:hidden items-center gap-3 mb-10">

              <div className="w-11 h-11 bg-[#10B981] rounded-xl flex items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.2)]">

                <Wallet
                  size={21}
                  className="text-black"
                />

              </div>

              <div>

                <h2 className="text-lg font-bold text-white">

                  Expense
                  <span className="text-[#10B981]">
                    Flow
                  </span>

                </h2>

                <p className="text-[11px] text-zinc-600">
                  Smart Expense Management
                </p>

              </div>

            </div>


            {/* Heading */}

            <div className="mb-8">

              <p className="text-xs font-bold tracking-[0.18em] text-[#10B981] mb-3">
                WELCOME BACK
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Sign in to your account
              </h1>

              <p className="text-sm text-zinc-500 mt-3 leading-6">
                Enter your credentials to access your expense
                dashboard.
              </p>

            </div>


            {/* Error Message */}

            {error && (

              <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">

                <AlertCircle
                  size={18}
                  className="text-red-400 mt-0.5 shrink-0"
                />

                <div>

                  <p className="text-sm font-semibold text-red-400">
                    Login failed
                  </p>

                  <p className="text-xs text-red-300/80 mt-1">
                    {error}
                  </p>

                </div>

              </div>

            )}


            {/* Login Form */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Email */}

              <div>

                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-zinc-300 mb-2"
                >
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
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
                    className="w-full h-12 pl-11 pr-4 rounded-xl border border-white/10 bg-[#111111] text-sm text-white outline-none placeholder:text-zinc-700 transition-all focus:bg-[#151515] focus:border-[#10B981]/60 focus:ring-4 focus:ring-[#10B981]/10"
                  />

                </div>

              </div>


              {/* Password */}

              <div>

                <div className="flex items-center justify-between mb-2">

                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-zinc-300"
                  >
                    Password
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-xs font-semibold text-[#10B981] hover:text-[#34D399] transition"
                  >
                    Forgot Password?
                  </Link>

                </div>

                <div className="relative">

                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                    className="w-full h-12 pl-11 pr-12 rounded-xl border border-white/10 bg-[#111111] text-sm text-white outline-none placeholder:text-zinc-700 transition-all focus:bg-[#151515] focus:border-[#10B981]/60 focus:ring-4 focus:ring-[#10B981]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-[#10B981] transition-colors"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >

                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}

                  </button>

                </div>

              </div>


              {/* Remember Me */}

              <div className="flex items-center">

                <label className="flex items-center gap-2 cursor-pointer">

                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-white/20 bg-[#111111] text-[#10B981] focus:ring-[#10B981]"
                  />

                  <span className="text-sm text-zinc-500">
                    Remember me
                  </span>

                </label>

              </div>


              {/* Login Button */}

              <button
                type="submit"
                disabled={loading}
                className="group w-full h-12 bg-[#10B981] hover:bg-[#34D399] disabled:opacity-60 disabled:cursor-not-allowed text-black rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_10px_30px_rgba(16,185,129,0.15)]"
              >

                {loading ? (

                  <>
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />

                    Signing in...
                  </>

                ) : (

                  <>
                    Sign In

                    <ArrowRight
                      size={17}
                      className="group-hover:translate-x-1 transition-transform"
                    />

                  </>

                )}

              </button>

            </form>


            {/* Divider */}

            <div className="flex items-center gap-4 my-7">

              <div className="flex-1 h-px bg-white/10" />

              <span className="text-[11px] font-medium text-zinc-700 uppercase tracking-wider">
                OR CONTINUE WITH
              </span>

              <div className="flex-1 h-px bg-white/10" />

            </div>


            {/* Google Login */}

            <button
              type="button"
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/pages/dashboard",
                })
              }
              className="w-full h-12 border border-white/10 bg-[#111111] hover:bg-[#161616] hover:border-white/20 rounded-xl flex items-center justify-center gap-3 text-sm font-semibold text-zinc-300 transition-all duration-200"
            >

              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-5 h-5"
              />

              Continue with Google

            </button>


            {/* Register */}

            <p className="text-center text-sm text-zinc-500 mt-7">

              Don't have an account?{" "}

              <Link
                href="/pages/register"
                className="font-semibold text-[#10B981] hover:text-[#34D399] transition-colors"
              >
                Create account
              </Link>

            </p>


            {/* Security */}

            <div className="flex items-center justify-center gap-2 mt-6">

              <ShieldCheck
                size={14}
                className="text-[#10B981]"
              />

              <p className="text-[11px] text-zinc-700">
                Your information is securely protected
              </p>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}





