"use client";

import Swal from "sweetalert2";
import { signOut } from "next-auth/react";
import {
  LogOut,
  ShieldCheck,
  Wallet,
  ArrowRight,
} from "lucide-react";

export default function LogoutPage() {
  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout",
      text: "Are you sure you want to logout?",
      icon: "warning",
      background: "#0A0A0A",
      color: "#FFFFFF",
      showCancelButton: true,
      confirmButtonColor: "#10B981",
      cancelButtonColor: "#27272A",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
      customClass: {
        popup: "rounded-2xl border border-white/10",
        title: "text-white",
        htmlContainer: "text-zinc-500",
        confirmButton: "rounded-lg font-semibold",
        cancelButton: "rounded-lg font-semibold",
      },
    });

    if (result.isConfirmed) {
      await Swal.fire({
        icon: "success",
        title: "Logged Out",
        text: "You have been logged out successfully.",
        timer: 1500,
        showConfirmButton: false,
        background: "#0A0A0A",
        color: "#FFFFFF",
        customClass: {
          popup: "rounded-2xl border border-white/10",
        },
      });

      // Clears the NextAuth session cookie and redirects.
      await signOut({
        callbackUrl: "/pages/login",
      });
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-8 relative overflow-hidden">

      {/* =========================
          BACKGROUND GLOW
      ========================== */}

      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#10B981]/10 blur-3xl" />

      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#10B981]/5 blur-3xl" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-[#10B981]/5" />

      {/* =========================
          LOGOUT CARD
      ========================== */}

      <div className="relative z-10 w-full max-w-md">

        <div className="bg-[#0A0A0A] border border-white/10 rounded-[28px] p-8 sm:p-10 shadow-[0_30px_100px_rgba(0,0,0,0.7)]">

          {/* =========================
              LOGO
          ========================== */}

          <div className="flex justify-center mb-8">

            <div className="w-16 h-16 rounded-2xl bg-[#10B981] flex items-center justify-center shadow-[0_0_35px_rgba(16,185,129,0.2)]">

              <Wallet
                size={29}
                className="text-black"
              />

            </div>

          </div>


          {/* =========================
              BRAND
          ========================== */}

          <div className="text-center mb-8">

            <h2 className="text-xl font-bold tracking-tight text-white">

              Expense
              <span className="text-[#10B981]">
                Flow
              </span>

            </h2>

            <p className="text-xs text-zinc-600 mt-1">
              Smart Expense Management
            </p>

          </div>


          {/* =========================
              LOGOUT ICON
          ========================== */}

          <div className="flex justify-center mb-6">

            <div className="w-20 h-20 rounded-full bg-[#111111] border border-white/10 flex items-center justify-center">

              <div className="w-14 h-14 rounded-full bg-[#10B981]/10 flex items-center justify-center">

                <LogOut
                  size={25}
                  className="text-[#10B981]"
                />

              </div>

            </div>

          </div>


          {/* =========================
              HEADING
          ========================== */}

          <div className="text-center">

            <p className="text-[11px] font-bold tracking-[0.2em] text-[#10B981] mb-3">
              ACCOUNT
            </p>

            <h1 className="text-3xl font-bold text-white tracking-tight">
              Ready to logout?
            </h1>

            <p className="text-sm text-zinc-500 mt-4 leading-6 max-w-sm mx-auto">
              Click the button below to securely logout from
              your ExpenseFlow account.
            </p>

          </div>


          {/* =========================
              LOGOUT BUTTON
          ========================== */}

          <button
            onClick={handleLogout}
            className="group w-full h-12 mt-8 bg-[#10B981] hover:bg-[#34D399] text-black font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_10px_30px_rgba(16,185,129,0.15)]"
          >

            <LogOut
              size={17}
              className="group-hover:-translate-x-0.5 transition-transform"
            />

            Logout

            <ArrowRight
              size={17}
              className="group-hover:translate-x-1 transition-transform"
            />

          </button>


          {/* =========================
              SECURITY
          ========================== */}

          <div className="flex items-center justify-center gap-2 mt-7">

            <ShieldCheck
              size={14}
              className="text-[#10B981]"
            />

            <p className="text-[11px] text-zinc-700">
              Your session will be securely ended
            </p>

          </div>


          {/* =========================
              FOOTER
          ========================== */}

          <div className="mt-8 pt-6 border-t border-white/5">

            <p className="text-center text-[11px] text-zinc-700">
              © 2026 ExpenseFlow. All rights reserved.
            </p>

          </div>

        </div>

      </div>

    </main>
  );
}


