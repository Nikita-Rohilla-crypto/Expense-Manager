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
          confirmButtonColor: "#0F172A",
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
          confirmButtonColor: "#0F172A",
        });
      }
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Unable to connect to server.",
        confirmButtonColor: "#0F172A",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-6xl min-h-[680px] bg-white rounded-[28px] overflow-hidden flex flex-col lg:flex-row shadow-[0_25px_80px_rgba(15,23,42,0.12)]">

        {/* ================= LEFT SECTION ================= */}

        <section className="hidden lg:flex lg:w-[46%] bg-[#0F172A] text-white relative overflow-hidden p-12 xl:p-14 flex-col justify-between">

          {/* Background decorations */}

          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#10B981]/10" />

          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full border border-white/5" />

          <div className="absolute top-1/2 right-10 w-20 h-20 rounded-full border border-[#10B981]/20" />

          {/* Logo */}

          <div className="relative z-10 flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-[#10B981] flex items-center justify-center">
              <Wallet
                size={24}
                className="text-white"
              />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Expense<span className="text-[#10B981]">Flow</span>
              </h2>

              <p className="text-xs text-slate-400 mt-0.5">
                Smart Expense Management
              </p>
            </div>

          </div>


          {/* Main Content */}

          <div className="relative z-10 max-w-md">

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">

              <span className="w-2 h-2 rounded-full bg-[#10B981]" />

              <span className="text-[11px] font-semibold tracking-wider text-slate-300">
                SMART FINANCIAL MANAGEMENT
              </span>

            </div>

            <h1 className="text-4xl xl:text-5xl font-bold leading-[1.1] tracking-tight">

              Your money.
              <br />

              <span className="text-[#10B981]">
                Your control.
              </span>

            </h1>

            <p className="mt-6 text-slate-400 text-sm leading-7 max-w-sm">
              Track expenses, manage your budget and understand
              your spending habits with a powerful financial
              management platform.
            </p>


            {/* Features */}

            <div className="mt-10 space-y-4">

              <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">

                  <Wallet
                    size={19}
                    className="text-[#10B981]"
                  />

                </div>

                <div>

                  <p className="font-semibold text-sm">
                    Expense Tracking
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Keep all your expenses organized.
                  </p>

                </div>

              </div>


              <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">

                  <BarChart3
                    size={19}
                    className="text-[#10B981]"
                  />

                </div>

                <div>

                  <p className="font-semibold text-sm">
                    Financial Insights
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Understand your spending patterns.
                  </p>

                </div>

              </div>


              <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">

                  <TrendingUp
                    size={19}
                    className="text-[#10B981]"
                  />

                </div>

                <div>

                  <p className="font-semibold text-sm">
                    Better Financial Decisions
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Build smarter spending habits.
                  </p>

                </div>

              </div>


              <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">

                  <ShieldCheck
                    size={19}
                    className="text-[#10B981]"
                  />

                </div>

                <div>

                  <p className="font-semibold text-sm">
                    Secure Account
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Your account stays protected.
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* Footer */}

          <p className="relative z-10 text-xs text-slate-600">
            © 2026 ExpenseFlow. All rights reserved.
          </p>

        </section>


        {/* ================= RIGHT SECTION ================= */}

        <section className="w-full lg:w-[54%] flex items-center justify-center px-6 py-10 sm:px-10 md:px-16">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}

            <div className="flex lg:hidden items-center gap-3 mb-10">

              <div className="w-11 h-11 bg-[#0F172A] rounded-xl flex items-center justify-center">

                <Wallet
                  size={21}
                  className="text-[#10B981]"
                />

              </div>

              <div>

                <h2 className="text-lg font-bold text-[#0F172A]">

                  Expense
                  <span className="text-[#10B981]">
                    Flow
                  </span>

                </h2>

                <p className="text-[11px] text-slate-400">
                  Smart Expense Management
                </p>

              </div>

            </div>


            {/* Heading */}

            <div className="mb-8">

              <p className="text-xs font-bold tracking-[0.18em] text-[#10B981] mb-3">
                GET STARTED
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-[#0F172A] tracking-tight">
                Create your account
              </h1>

              <p className="text-sm text-slate-500 mt-3 leading-6">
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
                  className="block text-sm font-semibold text-[#1E293B] mb-2"
                >
                  Full Name
                </label>

                <div className="relative">

                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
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
                    className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-[#F8FAFC] text-sm text-[#0F172A] outline-none placeholder:text-slate-400 transition-all focus:bg-white focus:border-[#10B981] focus:ring-4 focus:ring-[#10B981]/10"
                  />

                </div>

              </div>


              {/* Email */}

              <div>

                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-[#1E293B] mb-2"
                >
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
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
                    className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-[#F8FAFC] text-sm text-[#0F172A] outline-none placeholder:text-slate-400 transition-all focus:bg-white focus:border-[#10B981] focus:ring-4 focus:ring-[#10B981]/10"
                  />

                </div>

              </div>


              {/* Password */}

              <div>

                <div className="flex justify-between items-center mb-2">

                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-[#1E293B]"
                  >
                    Password
                  </label>

                  <span className="text-[11px] text-slate-400">
                    Minimum 6 characters
                  </span>

                </div>

                <div className="relative">

                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    placeholder="Create your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    className="w-full h-12 pl-11 pr-12 rounded-xl border border-slate-200 bg-[#F8FAFC] text-sm text-[#0F172A] outline-none placeholder:text-slate-400 transition-all focus:bg-white focus:border-[#10B981] focus:ring-4 focus:ring-[#10B981]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#10B981] transition"
                  >

                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}

                  </button>

                </div>

              </div>


              {/* Submit Button */}

              <button
                type="submit"
                disabled={loading}
                className="group w-full h-12 bg-[#0F172A] hover:bg-[#1E293B] disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-slate-900/15"
              >

                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />

                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account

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

              <div className="flex-1 h-px bg-slate-200" />

              <span className="text-[11px] font-medium text-slate-400 uppercase">
                OR
              </span>

              <div className="flex-1 h-px bg-slate-200" />

            </div>


            {/* Google */}

            <button
              type="button"
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/pages/dashboard",
                })
              }
              className="w-full h-12 border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 rounded-xl flex items-center justify-center gap-3 text-sm font-semibold text-[#1E293B] transition-all"
            >

              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-5 h-5"
              />

              Continue with Google

            </button>


            {/* Login */}

            <p className="text-center text-sm text-slate-500 mt-7">

              Already have an account?{" "}

              <Link
                href="/pages/login"
                className="font-semibold text-[#10B981] hover:text-[#059669] transition-colors"
              >
                Sign in
              </Link>

            </p>


            {/* Terms */}

            <p className="text-center text-[11px] text-slate-400 leading-5 mt-6 px-4">

              By creating an account, you agree to our{" "}

              <span className="text-slate-500">
                Terms of Service
              </span>{" "}

              and{" "}

              <span className="text-slate-500">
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




