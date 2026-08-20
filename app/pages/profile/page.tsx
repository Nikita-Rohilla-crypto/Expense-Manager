"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { signOut } from "next-auth/react";

import {
  User,
  Mail,
  Wallet,
  ShieldCheck,
  Pencil,
  Lock,
  LogOut,
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  Settings,
} from "lucide-react";

type Profile = {
  id: string;
  name: string | null;
  email: string;
  budget: number;
};

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // LOAD PROFILE
  // ==========================================

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch("/api/profile", {
          cache: "no-store",
        });

        const data = await response.json();

        if (response.ok) {
          setUser(data);
        }
      } catch (error) {
        console.error("Profile Error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  // ==========================================
  // EDIT PROFILE
  // ==========================================

  const handleEdit = () => {
    if (!user) return;

    router.push(`/pages/profile/edit/${user.id}`);
  };

  // ==========================================
  // CHANGE PASSWORD
  // ==========================================

  const handlePassword = () => {
    router.push("/pages/profile/change-password");
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#f5b942",
      cancelButtonColor: "#27272a",
      confirmButtonText: "Logout",
      cancelButtonText: "Cancel",
      background: "#090909",
      color: "#ffffff",
      customClass: {
        popup: "rounded-2xl border border-white/10",
        title: "text-white",
        htmlContainer: "text-zinc-400",
        confirmButton: "rounded-lg font-semibold",
        cancelButton: "rounded-lg font-semibold",
      },
    }).then((result) => {
      if (result.isConfirmed) {
        signOut({
          callbackUrl: "/pages/login",
        });
      }
    });
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 text-white">

        {/* Background Glow */}

        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-yellow-500/5 blur-[120px]" />

        {/* Loading Card */}

        <div className="relative z-10 w-full max-w-sm rounded-[28px] border border-white/10 bg-[#0a0a0a] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.8)]">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#111111]">

            <div className="h-7 w-7 animate-spin rounded-full border-4 border-white/10 border-t-[#f5b942]" />

          </div>

          <h2 className="text-lg font-bold text-white">
            Loading Profile
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Please wait while we load your account.
          </p>

        </div>
      </main>
    );
  }

  // ==========================================
  // USER NOT FOUND
  // ==========================================

  if (!user) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 text-white">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-yellow-500/5 blur-[120px]" />

        <div className="relative z-10 w-full max-w-md rounded-[28px] border border-white/10 bg-[#0a0a0a] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.8)]">

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-[#111111]">

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-purple-500/10">

              <ShieldCheck
                size={28}
                className="text-purple-400"
              />

            </div>

          </div>

          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
            Account Access
          </p>

          <h1 className="mt-3 text-3xl font-bold text-white">
            Login Required
          </h1>

          <p className="mt-3 text-sm leading-6 text-zinc-500">
            Please login to view your profile and account information.
          </p>

          <button
            onClick={() => router.push("/pages/login")}
            className="group mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#f5b942] px-5 font-bold text-black transition-all duration-300 hover:bg-[#ffd166] hover:shadow-[0_10px_30px_rgba(245,185,66,0.25)]"
          >
            Go to Login

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>

        </div>
      </main>
    );
  }

  // ==========================================
  // MAIN PROFILE
  // ==========================================

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-4 py-6 text-white md:px-8 md:py-10">

      {/* ==========================================
          BACKGROUND EFFECTS
      ========================================== */}

      <div className="pointer-events-none fixed -right-60 -top-60 h-[700px] w-[700px] rounded-full bg-purple-600/8 blur-[150px]" />

      <div className="pointer-events-none fixed -bottom-60 -left-60 h-[700px] w-[700px] rounded-full bg-yellow-500/5 blur-[150px]" />

      <div className="pointer-events-none fixed left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/[0.02] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ======================================
            PAGE HEADER
        ======================================= */}

        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

          <div>

            <div className="flex items-center gap-2">

              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/20 bg-purple-500/10">

                <User
                  size={15}
                  className="text-purple-400"
                />

              </div>

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-purple-400">
                Account
              </p>

            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Manage your personal information and account settings.
            </p>

          </div>

          {/* Dashboard Button */}

          <button
            onClick={() => router.push("/pages/dashboard")}
            className="group flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-[#0b0b0b] px-5 py-3 text-sm font-semibold text-zinc-400 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-500/30 hover:bg-[#111111] hover:text-white"
          >

            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />

            Dashboard

          </button>

        </div>


        {/* ======================================
            PROFILE HERO
        ======================================= */}

        <section className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#0a0a0a] shadow-[0_30px_90px_rgba(0,0,0,0.75)]">

          {/* Purple Glow */}

          <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-purple-600/10 blur-[100px]" />

          {/* Gold Glow */}

          <div className="pointer-events-none absolute -bottom-32 left-20 h-80 w-80 rounded-full bg-yellow-500/5 blur-[100px]" />

          {/* Decorative Ring */}

          <div className="absolute right-16 top-12 hidden h-28 w-28 rounded-full border border-purple-500/10 md:block" />

          <div className="absolute right-24 top-20 hidden h-12 w-12 rounded-full border border-yellow-400/10 md:block" />

          <div className="relative flex flex-col items-center gap-7 p-7 text-center md:flex-row md:p-10 md:text-left">

            {/* ==================================
                AVATAR
            ================================== */}

            <div className="relative shrink-0">

              <div className="rounded-full border border-white/10 bg-[#111111] p-2 shadow-[0_0_40px_rgba(168,85,247,0.08)]">

                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    user.name || user.email
                  )}&background=7c3aed&color=fff&size=200`}
                  alt="Profile"
                  className="h-28 w-28 rounded-full border-4 border-purple-500/20 object-cover md:h-32 md:w-32"
                />

              </div>

              {/* Active Badge */}

              <div className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#0a0a0a] bg-[#f5b942]">

                <CircleCheck
                  size={15}
                  className="text-black"
                />

              </div>

            </div>


            {/* ==================================
                USER INFORMATION
            ================================== */}

            <div className="min-w-0 flex-1">

              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">

                <Wallet
                  size={13}
                  className="text-[#f5b942]"
                />

                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500">
                  Expense Manager Account
                </span>

              </div>

              <h2 className="mt-4 truncate text-3xl font-bold tracking-tight text-white md:text-4xl">
                {user.name || "Unnamed User"}
              </h2>

              <div className="mt-2 flex items-center justify-center gap-2 md:justify-start">

                <Mail
                  size={15}
                  className="shrink-0 text-zinc-600"
                />

                <p className="break-all text-sm text-zinc-500">
                  {user.email}
                </p>

              </div>

              {/* Active Account */}

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-300">

                <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />

                Active Account

              </div>

            </div>

          </div>

          {/* Gold Accent */}

          <div className="h-1 bg-gradient-to-r from-purple-600 via-purple-400 to-[#f5b942]" />

        </section>


        {/* ======================================
            ACCOUNT DETAILS
        ======================================= */}

        <section className="mt-10">

          <div className="mb-5">

            <div className="flex items-center gap-2">

              <Settings
                size={15}
                className="text-[#f5b942]"
              />

              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f5b942]">
                Personal Information
              </p>

            </div>

            <h2 className="mt-2 text-xl font-bold text-white">
              Account Details
            </h2>

          </div>


          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {/* ==================================
                FULL NAME
            ================================== */}

            <div className="group rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:bg-[#0e0e0e] hover:shadow-[0_15px_45px_rgba(0,0,0,0.6)]">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10">

                  <User
                    size={19}
                    className="text-purple-400"
                  />

                </div>

                <div className="min-w-0">

                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                    Full Name
                  </p>

                  <p className="mt-1 truncate text-lg font-bold text-white">
                    {user.name || "—"}
                  </p>

                </div>

              </div>

            </div>


            {/* ==================================
                EMAIL
            ================================== */}

            <div className="group rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:bg-[#0e0e0e] hover:shadow-[0_15px_45px_rgba(0,0,0,0.6)]">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10">

                  <Mail
                    size={19}
                    className="text-purple-400"
                  />

                </div>

                <div className="min-w-0">

                  <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                    Email Address
                  </p>

                  <p className="mt-1 truncate text-lg font-bold text-white">
                    {user.email}
                  </p>

                </div>

              </div>

            </div>


            {/* ==================================
                MONTHLY BUDGET
            ================================== */}

            <div className="group rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#f5b942]/30 hover:bg-[#0e0e0e] hover:shadow-[0_15px_45px_rgba(0,0,0,0.6)] md:col-span-2">

              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#f5b942]/20 bg-[#f5b942]/10">

                    <Wallet
                      size={19}
                      className="text-[#f5b942]"
                    />

                  </div>

                  <div>

                    <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-600">
                      Monthly Budget
                    </p>

                    <p className="mt-1 text-2xl font-bold text-white">
                      ₹ {user.budget.toLocaleString("en-IN")}
                    </p>

                  </div>

                </div>

                <div className="hidden rounded-full border border-[#f5b942]/20 bg-[#f5b942]/10 px-3 py-1.5 text-[11px] font-bold text-[#f5b942] sm:block">
                  Monthly Limit
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ======================================
            ACCOUNT ACTIONS
        ======================================= */}

        <section className="mt-10">

          <div className="mb-5">

            <div className="flex items-center gap-2">

              <Settings
                size={15}
                className="text-purple-400"
              />

              <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple-400">
                Settings
              </p>

            </div>

            <h2 className="mt-2 text-xl font-bold text-white">
              Account Actions
            </h2>

          </div>


          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            {/* ==================================
                EDIT PROFILE
            ================================== */}

            <button
              onClick={handleEdit}
              className="group rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/30 hover:bg-[#0e0e0e] hover:shadow-[0_15px_45px_rgba(0,0,0,0.6)]"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 transition-transform duration-300 group-hover:scale-105">

                  <Pencil
                    size={18}
                    className="text-purple-400"
                  />

                </div>

                <ArrowRight
                  size={18}
                  className="text-zinc-700 transition-all group-hover:translate-x-1 group-hover:text-purple-400"
                />

              </div>

              <h3 className="mt-5 font-bold text-white">
                Edit Profile
              </h3>

              <p className="mt-1 text-xs leading-5 text-zinc-600">
                Update your name and account information.
              </p>

            </button>


            {/* ==================================
                CHANGE PASSWORD
            ================================== */}

            <button
              onClick={handlePassword}
              className="group rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#f5b942]/30 hover:bg-[#0e0e0e] hover:shadow-[0_15px_45px_rgba(0,0,0,0.6)]"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#f5b942]/20 bg-[#f5b942]/10 transition-transform duration-300 group-hover:scale-105">

                  <Lock
                    size={18}
                    className="text-[#f5b942]"
                  />

                </div>

                <ArrowRight
                  size={18}
                  className="text-zinc-700 transition-all group-hover:translate-x-1 group-hover:text-[#f5b942]"
                />

              </div>

              <h3 className="mt-5 font-bold text-white">
                Change Password
              </h3>

              <p className="mt-1 text-xs leading-5 text-zinc-600">
                Keep your account secure with a new password.
              </p>

            </button>


            {/* ==================================
                LOGOUT
            ================================== */}

            <button
              onClick={handleLogout}
              className="group rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-red-500/30 hover:bg-[#0e0e0e] hover:shadow-[0_15px_45px_rgba(0,0,0,0.6)]"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 transition-transform duration-300 group-hover:scale-105">

                  <LogOut
                    size={18}
                    className="text-red-400"
                  />

                </div>

                <ArrowRight
                  size={18}
                  className="text-zinc-700 transition-all group-hover:translate-x-1 group-hover:text-red-400"
                />

              </div>

              <h3 className="mt-5 font-bold text-white">
                Logout
              </h3>

              <p className="mt-1 text-xs leading-5 text-zinc-600">
                Sign out safely from your Expense Manager account.
              </p>

            </button>

          </div>

        </section>


        {/* ======================================
            FOOTER
        ======================================= */}

        <footer className="mt-10 pb-6 text-center">

          <div className="mx-auto mb-5 h-px max-w-lg bg-white/5" />

          <div className="flex items-center justify-center gap-2">

            <ShieldCheck
              size={14}
              className="text-[#f5b942]"
            />

            <p className="text-xs text-zinc-600">
              Your account information is securely protected
            </p>

          </div>

          <p className="mt-3 text-[11px] text-zinc-800">
            © 2026 Expense Manager · Smart Expense Management
          </p>

        </footer>

      </div>
    </main>
  );
}


