"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
  Wallet,
  Sparkles,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] text-white">

      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/10 blur-[120px]" />

        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/10 blur-[120px]" />

        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.02] blur-[100px]" />
      </div>

      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <nav className="relative z-20 border-b border-white/[0.07] bg-black/40 backdrop-blur-xl">

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

          {/* LOGO */}

          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37] shadow-lg shadow-[#D4AF37]/10">
              <Wallet
                size={22}
                className="text-black"
              />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                Expense<span className="text-[#D4AF37]">Flow</span>
              </h1>

              <p className="text-[10px] tracking-[0.15em] text-gray-500">
                SMART EXPENSE MANAGEMENT
              </p>
            </div>
          </Link>

          {/* NAV LINKS */}

          <div className="hidden items-center gap-8 md:flex">

            <a
              href="#features"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              Features
            </a>

            <a
              href="#why-us"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              Why ExpenseFlow
            </a>

          </div>

          {/* NAV ACTIONS */}

          <div className="flex items-center gap-3">

            <Link
              href="/pages/login"
              className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-300 transition hover:bg-white/5 hover:text-white sm:block"
            >
              Login
            </Link>

            <Link
              href="/pages/register"
              className="group flex items-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-sm font-bold text-black transition hover:bg-[#E5C454] hover:shadow-lg hover:shadow-[#D4AF37]/20"
            >
              Get Started

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </div>

        </div>
      </nav>

      {/* =====================================================
          HERO SECTION
      ====================================================== */}

      <section className="relative z-10">

        <div className="mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-8 md:pb-28 md:pt-28 lg:px-10">

          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

            {/* LEFT CONTENT */}

            <div>

              {/* BADGE */}

              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-4 py-2">

                <Sparkles
                  size={14}
                  className="text-[#D4AF37]"
                />

                <span className="text-xs font-semibold tracking-wide text-[#D4AF37]">
                  SMART FINANCIAL MANAGEMENT
                </span>

              </div>

              {/* HEADING */}

              <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">

                Take control of

                <span className="block text-[#D4AF37]">
                  your money.
                </span>

              </h1>

              {/* DESCRIPTION */}

              <p className="mt-7 max-w-xl text-base leading-7 text-gray-400 sm:text-lg">
                Track your expenses, manage your budget, and
                understand your spending habits — all from one
                simple and powerful dashboard.
              </p>

              {/* BUTTONS */}

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">

                <Link
                  href="/pages/register"
                  className="group flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-black shadow-xl shadow-[#D4AF37]/10 transition hover:bg-[#E5C454] hover:shadow-[#D4AF37]/20"
                >
                  Start Managing Expenses

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href="/pages/login"
                  className="flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/[0.06]"
                >
                  Sign In
                </Link>

              </div>

              {/* TRUST POINTS */}

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <CheckCircle2
                    size={15}
                    className="text-[#D4AF37]"
                  />
                  Easy to use
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <CheckCircle2
                    size={15}
                    className="text-[#D4AF37]"
                  />
                  Smart insights
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <CheckCircle2
                    size={15}
                    className="text-[#D4AF37]"
                  />
                  Secure account
                </div>

              </div>

            </div>


            {/* RIGHT DASHBOARD PREVIEW */}

            <div className="relative">

              {/* Glow */}

              <div className="absolute inset-0 rounded-[40px] bg-[#D4AF37]/10 blur-[70px]" />

              {/* Dashboard Card */}

              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0D0D0D] p-4 shadow-2xl shadow-black">

                {/* Top Bar */}

                <div className="flex items-center justify-between border-b border-white/[0.07] px-3 pb-4">

                  <div className="flex items-center gap-2">

                    <div className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                    <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <div className="h-2.5 w-2.5 rounded-full bg-green-400/70" />

                  </div>

                  <div className="text-[10px] text-gray-600">
                    EXPENSEFLOW
                  </div>

                </div>


                {/* Dashboard */}

                <div className="p-4 sm:p-6">

                  <div className="flex items-center justify-between">

                    <div>

                      <p className="text-xs text-gray-500">
                        Total Spending
                      </p>

                      <h2 className="mt-2 text-3xl font-bold">
                        ₹24,850
                      </h2>

                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10">

                      <Wallet
                        size={21}
                        className="text-[#D4AF37]"
                      />

                    </div>

                  </div>


                  {/* Graph */}

                  <div className="mt-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">

                    <div className="flex items-center justify-between">

                      <p className="text-xs font-semibold text-gray-400">
                        Spending Overview
                      </p>

                      <span className="rounded-lg bg-[#D4AF37]/10 px-2.5 py-1 text-[10px] font-semibold text-[#D4AF37]">
                        Monthly
                      </span>

                    </div>

                    {/* Fake Graph */}

                    <div className="mt-6 flex h-32 items-end gap-2">

                      {[35, 55, 42, 70, 48, 82, 62, 92, 68, 78, 58, 88].map(
                        (height, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-t-md bg-[#D4AF37]/70 transition hover:bg-[#D4AF37]"
                            style={{
                              height: `${height}%`,
                            }}
                          />
                        )
                      )}

                    </div>

                    <div className="mt-3 flex justify-between text-[9px] text-gray-600">
                      <span>Jan</span>
                      <span>Feb</span>
                      <span>Mar</span>
                      <span>Apr</span>
                      <span>May</span>
                      <span>Jun</span>
                    </div>

                  </div>


                  {/* Stats */}

                  <div className="mt-4 grid grid-cols-2 gap-3">

                    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">

                      <div className="flex items-center gap-2">

                        <TrendingUp
                          size={16}
                          className="text-[#D4AF37]"
                        />

                        <span className="text-[10px] text-gray-500">
                          This Month
                        </span>

                      </div>

                      <p className="mt-2 text-lg font-bold">
                        ₹8,420
                      </p>

                    </div>


                    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">

                      <div className="flex items-center gap-2">

                        <BarChart3
                          size={16}
                          className="text-[#D4AF37]"
                        />

                        <span className="text-[10px] text-gray-500">
                          Transactions
                        </span>

                      </div>

                      <p className="mt-2 text-lg font-bold">
                        48
                      </p>

                    </div>

                  </div>

                </div>

              </div>


              {/* Floating Card */}

              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/10 bg-[#111111] p-4 shadow-2xl sm:block">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/10">

                    <ShieldCheck
                      size={19}
                      className="text-[#D4AF37]"
                    />

                  </div>

                  <div>

                    <p className="text-xs font-bold">
                      Secure & Private
                    </p>

                    <p className="mt-1 text-[10px] text-gray-500">
                      Your financial data
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          STATS
      ====================================================== */}

      <section className="relative z-10 border-y border-white/[0.06] bg-white/[0.015]">

        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/[0.06] sm:grid-cols-4">

          <div className="px-5 py-8 text-center">
            <p className="text-2xl font-bold sm:text-3xl">
              100%
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Simple Tracking
            </p>
          </div>

          <div className="px-5 py-8 text-center">
            <p className="text-2xl font-bold sm:text-3xl">
              24/7
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Access
            </p>
          </div>

          <div className="border-t border-white/[0.06] px-5 py-8 text-center sm:border-t-0">
            <p className="text-2xl font-bold sm:text-3xl">
              3+
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Report Views
            </p>
          </div>

          <div className="border-t border-white/[0.06] px-5 py-8 text-center sm:border-t-0">
            <p className="text-2xl font-bold sm:text-3xl">
              ₹
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Budget Focused
            </p>
          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURES
      ====================================================== */}

      <section
        id="features"
        className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10"
      >

        <div className="max-w-2xl">

          <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37]">
            EVERYTHING IN ONE PLACE
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Manage your money
            <span className="text-[#D4AF37]">
              {" "}smarter.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-gray-500">
            Everything you need to stay organized, understand
            your spending, and make better financial decisions.
          </p>

        </div>


        <div className="mt-12 grid gap-5 md:grid-cols-3">

          {/* CARD 1 */}

          <div className="group rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/30">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10">

              <Wallet
                size={22}
                className="text-[#D4AF37]"
              />

            </div>

            <h3 className="mt-6 text-lg font-bold">
              Expense Tracking
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Record and organize your daily expenses
              without complicated processes.
            </p>

          </div>


          {/* CARD 2 */}

          <div className="group rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/30">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10">

              <BarChart3
                size={22}
                className="text-[#D4AF37]"
              />

            </div>

            <h3 className="mt-6 text-lg font-bold">
              Smart Reports
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              View weekly, monthly and yearly reports to
              understand where your money goes.
            </p>

          </div>


          {/* CARD 3 */}

          <div className="group rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/30">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10">

              <ShieldCheck
                size={22}
                className="text-[#D4AF37]"
              />

            </div>

            <h3 className="mt-6 text-lg font-bold">
              Secure Account
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Keep your profile and expense information
              protected with a secure account system.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          WHY US
      ====================================================== */}

      <section
        id="why-us"
        className="relative z-10 border-y border-white/[0.06] bg-white/[0.015]"
      >

        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:px-10">

          <div>

            <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37]">
              BUILT FOR BETTER HABITS
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Know where your money goes.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-500">
              ExpenseFlow turns everyday spending into useful
              information. Instead of wondering where your
              money disappeared, get a clear picture of your
              financial habits.
            </p>

            <Link
              href="/pages/register"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#D4AF37]"
            >
              Create your account

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

          </div>


          <div className="grid gap-4 sm:grid-cols-2">

            {[
              "Track daily expenses",
              "Set monthly budgets",
              "Analyze spending patterns",
              "View detailed reports",
              "Manage payment methods",
              "Make smarter decisions",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-black/30 p-4"
              >

                <CheckCircle2
                  size={18}
                  className="shrink-0 text-[#D4AF37]"
                />

                <span className="text-sm font-medium text-gray-300">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ====================================================== */}

      <section className="relative z-10 px-5 py-24 sm:px-8">

        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-[#D4AF37]/20 bg-gradient-to-br from-[#151515] to-[#0A0A0A] px-6 py-16 text-center sm:px-12">

          <div className="absolute left-1/2 top-0 h-40 w-80 -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[80px]" />

          <div className="relative">

            <p className="text-xs font-bold tracking-[0.2em] text-[#D4AF37]">
              START TODAY
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
              Your money.
              <br />
              <span className="text-[#D4AF37]">
                Your control.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-gray-500">
              Start tracking your expenses and build better
              financial habits with ExpenseFlow.
            </p>

            <Link
              href="/pages/register"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-7 py-3.5 text-sm font-bold text-black transition hover:bg-[#E5C454] hover:shadow-xl hover:shadow-[#D4AF37]/20"
            >
              Create Free Account

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer className="relative z-10 border-t border-white/[0.06]">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:px-8 md:flex-row lg:px-10">

          <div className="flex items-center gap-2">

            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4AF37]">

              <Wallet
                size={16}
                className="text-black"
              />

            </div>

            <span className="text-sm font-bold">
              Expense<span className="text-[#D4AF37]">Flow</span>
            </span>

          </div>

          <p className="text-xs text-gray-600">
            © 2026 ExpenseFlow. All rights reserved.
          </p>

          <div className="flex gap-5 text-xs text-gray-500">

            <Link
              href="/pages/login"
              className="transition hover:text-white"
            >
              Login
            </Link>

            <Link
              href="/pages/register"
              className="transition hover:text-[#D4AF37]"
            >
              Register
            </Link>

          </div>

        </div>

      </footer>

    </main>
  );
}






