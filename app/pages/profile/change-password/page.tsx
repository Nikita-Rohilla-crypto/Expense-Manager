"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import {
  Lock,
  ShieldCheck,
  Check,
  X,
  Eye,
  EyeOff,
  ArrowLeft,
  KeyRound,
  UserRoundCheck,
  AlertCircle,
} from "lucide-react";

export default function ChangePasswordPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ==========================================
  // HANDLE SUBMIT
  // ==========================================

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    // Current password validation
    if (!form.currentPassword.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Current Password Required",
        text: "Please enter your current password.",
        confirmButtonColor: "#10B981",
        background: "#0A0A0A",
        color: "#FFFFFF",
      });
      return;
    }

    // New password validation
    if (!form.newPassword.trim()) {
      Swal.fire({
        icon: "warning",
        title: "New Password Required",
        text: "Please enter a new password.",
        confirmButtonColor: "#10B981",
        background: "#0A0A0A",
        color: "#FFFFFF",
      });
      return;
    }

    // Password length
    if (form.newPassword.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Password Too Short",
        text: "New password must contain at least 6 characters.",
        confirmButtonColor: "#10B981",
        background: "#0A0A0A",
        color: "#FFFFFF",
      });
      return;
    }

    // Confirm password
    if (!form.confirmPassword.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Confirm Password",
        text: "Please confirm your new password.",
        confirmButtonColor: "#10B981",
        background: "#0A0A0A",
        color: "#FFFFFF",
      });
      return;
    }

    // Password match
    if (form.newPassword !== form.confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Passwords Do Not Match",
        text: "New password and confirm password must be the same.",
        confirmButtonColor: "#10B981",
        background: "#0A0A0A",
        color: "#FFFFFF",
      });
      return;
    }

    // Same password check
    if (form.currentPassword === form.newPassword) {
      Swal.fire({
        icon: "warning",
        title: "Choose a Different Password",
        text: "Your new password should be different from your current password.",
        confirmButtonColor: "#10B981",
        background: "#0A0A0A",
        color: "#FFFFFF",
      });
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/profile/change-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentPassword: form.currentPassword,
            newPassword: form.newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to change password."
        );
      }

      await Swal.fire({
        icon: "success",
        title: "Password Changed!",
        text: "Your password has been changed successfully.",
        confirmButtonColor: "#10B981",
        background: "#0A0A0A",
        color: "#FFFFFF",
      });

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      router.push("/pages/profile");
      router.refresh();
    } catch (error) {
      console.error(
        "Change Password Error:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Password Change Failed",
        text:
          error instanceof Error
            ? error.message
            : "Something went wrong while changing your password.",
        confirmButtonColor: "#10B981",
        background: "#0A0A0A",
        color: "#FFFFFF",
      });
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // PASSWORD INPUT COMPONENT
  // ==========================================

  const PasswordInput = ({
    id,
    name,
    label,
    value,
    placeholder,
    showPassword,
    setShowPassword,
  }: {
    id: string;
    name: string;
    label: string;
    value: string;
    placeholder: string;
    showPassword: boolean;
    setShowPassword: React.Dispatch<
      React.SetStateAction<boolean>
    >;
  }) => {
    return (
      <div>
        <label
          htmlFor={id}
          className="mb-2.5 block text-xs font-bold uppercase tracking-[0.12em] text-zinc-500"
        >
          {label}
        </label>

        <div className="relative">
          {/* Left Icon */}
          <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
            <Lock
              size={17}
              className="text-zinc-600"
            />
          </div>

          {/* Input */}
          <input
            id={id}
            name={name}
            type={
              showPassword
                ? "text"
                : "password"
            }
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={loading}
            className="w-full rounded-xl border border-white/10 bg-[#111111] py-3.5 pl-12 pr-12 text-sm text-white outline-none transition-all duration-300 placeholder:text-zinc-700 hover:border-white/15 focus:border-[#10B981]/50 focus:bg-[#121212] focus:ring-4 focus:ring-[#10B981]/10 disabled:cursor-not-allowed disabled:opacity-60"
          />

          {/* Show / Hide */}
          <button
            type="button"
            onClick={() =>
              setShowPassword(
                (previous) => !previous
              )
            }
            disabled={loading}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 transition-colors hover:text-[#10B981] disabled:cursor-not-allowed"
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
    );
  };

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-4 py-6 text-white md:px-8 md:py-10">

      {/* =====================================
          BACKGROUND GLOW
      ====================================== */}

      <div className="pointer-events-none fixed -right-64 -top-64 h-[700px] w-[700px] rounded-full bg-[#10B981]/5 blur-3xl" />

      <div className="pointer-events-none fixed -bottom-64 -left-64 h-[700px] w-[700px] rounded-full bg-[#10B981]/5 blur-3xl" />

      <div className="pointer-events-none fixed left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.015] blur-3xl" />

      {/* =====================================
          MAIN CONTAINER
      ====================================== */}

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* =====================================
            HEADER
        ====================================== */}

        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <div className="flex items-center gap-2">

              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#10B981]/20 bg-[#10B981]/10">
                <ShieldCheck
                  size={15}
                  className="text-[#10B981]"
                />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">
                Security Settings
              </p>

            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Change Password
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Keep your Expense Manager account secure.
            </p>
          </div>

          {/* Back Button */}

          <button
            type="button"
            onClick={() =>
              router.push("/pages/profile")
            }
            disabled={loading}
            className="group flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-[#0A0A0A] px-5 py-3 text-sm font-semibold text-zinc-400 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#111111] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            Back to Profile
          </button>

        </div>

        {/* =====================================
            MAIN GRID
        ====================================== */}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* ===================================
              SECURITY CARD
          ==================================== */}

          <section className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0A0A0A] shadow-[0_25px_80px_rgba(0,0,0,0.6)]">

            {/* Security Header */}

            <div className="relative overflow-hidden border-b border-white/10 bg-[#0D0D0D] p-7">

              {/* Glow */}

              <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#10B981]/10 blur-3xl" />

              <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#10B981]/5 blur-3xl" />

              <div className="relative">

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/20 bg-[#10B981]/10">
                  <ShieldCheck
                    size={25}
                    className="text-[#10B981]"
                  />
                </div>

                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#10B981]">
                  Account Protection
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white">
                  Account Security
                </h2>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  Protect your account with a strong
                  and unique password.
                </p>

              </div>
            </div>

            {/* Security Tips */}

            <div className="p-6">

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-600">
                Password Guidelines
              </p>

              <div className="mt-5 space-y-4">

                {/* Tip 1 */}

                <div className="flex gap-3">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#10B981]/20 bg-[#10B981]/10">
                    <Check
                      size={15}
                      className="text-[#10B981]"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Use 6+ characters
                    </p>

                    <p className="mt-1 text-xs leading-5 text-zinc-600">
                      Longer passwords are generally
                      harder to guess.
                    </p>
                  </div>

                </div>

                {/* Tip 2 */}

                <div className="flex gap-3">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#10B981]/20 bg-[#10B981]/10">
                    <Check
                      size={15}
                      className="text-[#10B981]"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Avoid common passwords
                    </p>

                    <p className="mt-1 text-xs leading-5 text-zinc-600">
                      Avoid easily predictable
                      passwords.
                    </p>
                  </div>

                </div>

                {/* Tip 3 */}

                <div className="flex gap-3">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#10B981]/20 bg-[#10B981]/10">
                    <Check
                      size={15}
                      className="text-[#10B981]"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Keep it private
                    </p>

                    <p className="mt-1 text-xs leading-5 text-zinc-600">
                      Never share your password
                      with anyone.
                    </p>
                  </div>

                </div>

              </div>

              {/* Secure Badge */}

              <div className="mt-7 rounded-2xl border border-[#10B981]/20 bg-[#10B981]/5 p-4">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#10B981]/20 bg-[#10B981]/10">
                    <Lock
                      size={17}
                      className="text-[#10B981]"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Secure Account
                    </p>

                    <p className="mt-1 text-xs text-zinc-600">
                      Your password is protected.
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </section>

          {/* ===================================
              PASSWORD FORM
          ==================================== */}

          <section className="lg:col-span-2">

            <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0A0A0A] shadow-[0_25px_80px_rgba(0,0,0,0.6)]">

              {/* Form Header */}

              <div className="border-b border-white/10 bg-[#0D0D0D] px-6 py-6 md:px-8">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#10B981]/20 bg-[#10B981]/10">
                    <KeyRound
                      size={20}
                      className="text-[#10B981]"
                    />
                  </div>

                  <div>

                    <h2 className="text-xl font-bold text-white">
                      Update Password
                    </h2>

                    <p className="mt-1 text-sm text-zinc-600">
                      Enter your current password and
                      choose a new one.
                    </p>

                  </div>

                </div>

              </div>

              {/* Form Body */}

              <div className="p-6 md:p-8">

                <form onSubmit={handleSubmit}>

                  <div className="space-y-6">

                    {/* Current Password */}

                    <PasswordInput
                      id="currentPassword"
                      name="currentPassword"
                      label="Current Password"
                      value={form.currentPassword}
                      placeholder="Enter your current password"
                      showPassword={showCurrent}
                      setShowPassword={
                        setShowCurrent
                      }
                    />

                    {/* New Password */}

                    <div>

                      <PasswordInput
                        id="newPassword"
                        name="newPassword"
                        label="New Password"
                        value={form.newPassword}
                        placeholder="Enter your new password"
                        showPassword={showNew}
                        setShowPassword={
                          setShowNew
                        }
                      />

                      <div className="mt-2 flex items-center gap-2">
                        <AlertCircle
                          size={13}
                          className="text-zinc-700"
                        />

                        <p className="text-xs text-zinc-600">
                          Your new password must contain
                          at least 6 characters.
                        </p>
                      </div>

                    </div>

                    {/* Confirm Password */}

                    <PasswordInput
                      id="confirmPassword"
                      name="confirmPassword"
                      label="Confirm New Password"
                      value={form.confirmPassword}
                      placeholder="Re-enter your new password"
                      showPassword={showConfirm}
                      setShowPassword={
                        setShowConfirm
                      }
                    />

                    {/* Password Match */}

                    {form.confirmPassword.length > 0 && (
                      <div
                        className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${
                          form.newPassword ===
                          form.confirmPassword
                            ? "border-[#10B981]/20 bg-[#10B981]/5 text-[#10B981]"
                            : "border-red-500/20 bg-red-500/5 text-red-400"
                        }`}
                      >

                        {form.newPassword ===
                        form.confirmPassword ? (
                          <>
                            <Check size={17} />
                            Passwords match
                          </>
                        ) : (
                          <>
                            <X size={17} />
                            Passwords do not match
                          </>
                        )}

                      </div>
                    )}

                  </div>

                  {/* Divider */}

                  <div className="my-8 h-px bg-white/5" />

                  {/* Buttons */}

                  <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                    {/* Cancel */}

                    <button
                      type="button"
                      onClick={() =>
                        router.push(
                          "/pages/profile"
                        )
                      }
                      disabled={loading}
                      className="rounded-xl border border-white/10 bg-[#111111] px-7 py-3.5 font-semibold text-zinc-400 transition-all duration-300 hover:border-white/20 hover:bg-[#151515] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Cancel
                    </button>

                    {/* Submit */}

                    <button
                      type="submit"
                      disabled={loading}
                      className="group flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-7 py-3.5 font-bold text-black shadow-[0_10px_30px_rgba(16,185,129,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#34D399] hover:shadow-[0_15px_35px_rgba(16,185,129,0.18)] disabled:cursor-not-allowed disabled:opacity-50"
                    >

                      {loading ? (
                        <>
                          <span className="h-5 w-5 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                          Changing...
                        </>
                      ) : (
                        <>
                          <Lock
                            size={17}
                            className="transition-transform duration-300 group-hover:scale-110"
                          />
                          Change Password
                        </>
                      )}

                    </button>

                  </div>

                </form>

              </div>

            </div>

          </section>

        </div>

        {/* =====================================
            BOTTOM SECURITY MESSAGE
        ====================================== */}

        <footer className="mt-10 pb-5 text-center">

          <div className="mx-auto mb-5 h-px max-w-lg bg-white/5" />

          <div className="flex items-center justify-center gap-2">

            <UserRoundCheck
              size={14}
              className="text-[#10B981]"
            />

            <p className="text-xs text-zinc-600">
              Your password is securely processed
              and never displayed.
            </p>

          </div>

          <p className="mt-3 text-[11px] text-zinc-800">
            © 2026 ExpenseFlow · Smart Expense Management
          </p>

        </footer>

      </div>
    </main>
  );
}




