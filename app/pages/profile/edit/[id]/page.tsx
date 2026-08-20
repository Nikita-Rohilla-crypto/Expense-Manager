


"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Swal from "sweetalert2";

type Profile = {
  id: string;
  name: string | null;
  email: string;
  budget: number;
};

export default function EditProfilePage() {
  const router = useRouter();
  const params = useParams();

  const id = params?.id as string;

  const [form, setForm] = useState({
    name: "",
    email: "",
    budget: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // =========================
  // LOAD PROFILE
  // =========================
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);

        const response = await fetch(`/api/profile/${id}`, {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load profile");
        }

        const profile: Profile = data;

        if (id && profile.id !== id) {
          Swal.fire({
            icon: "error",
            title: "Invalid Profile",
            text: "This profile does not belong to the current user.",
            confirmButtonColor: "#6366F1",
            background: "#111827",
            color: "#FFFFFF",
          }).then(() => {
            router.push("/pages/profile");
          });

          return;
        }

        setForm({
          name: profile.name || "",
          email: profile.email || "",
          budget: profile.budget?.toString() || "0",
        });
      } catch (error) {
        console.error("Profile Error:", error);

        Swal.fire({
          icon: "error",
          title: "Error",
          text:
            error instanceof Error
              ? error.message
              : "Unable to load profile.",
          confirmButtonColor: "#6366F1",
          background: "#111827",
          color: "#FFFFFF",
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProfile();
    }
  }, [id, router]);

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =========================
  // UPDATE PROFILE
  // =========================
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!form.name.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Name Required",
        text: "Please enter your name.",
        confirmButtonColor: "#6366F1",
        background: "#111827",
        color: "#FFFFFF",
      });
      return;
    }

    if (!form.email.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Email Required",
        text: "Please enter your email.",
        confirmButtonColor: "#6366F1",
        background: "#111827",
        color: "#FFFFFF",
      });
      return;
    }

    const budget = Number(form.budget);

    if (form.budget === "" || Number.isNaN(budget)) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Budget",
        text: "Please enter a valid budget.",
        confirmButtonColor: "#6366F1",
        background: "#111827",
        color: "#FFFFFF",
      });
      return;
    }

    if (budget < 0) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Budget",
        text: "Budget cannot be negative.",
        confirmButtonColor: "#6366F1",
        background: "#111827",
        color: "#FFFFFF",
      });
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(`/api/profile/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          name: form.name.trim(),
          email: form.email.trim(),
          budget,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Profile update failed"
        );
      }

      await Swal.fire({
        icon: "success",
        title: "Profile Updated!",
        text: "Your profile has been updated successfully.",
        confirmButtonColor: "#6366F1",
        background: "#111827",
        color: "#FFFFFF",
      });

      router.push("/pages/profile");
      router.refresh();
    } catch (error) {
      console.error("Update Profile Error:", error);

      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text:
          error instanceof Error
            ? error.message
            : "Something went wrong while updating your profile.",
        confirmButtonColor: "#6366F1",
        background: "#111827",
        color: "#FFFFFF",
      });
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // LOADING SCREEN
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111111] p-10 text-center shadow-2xl shadow-black/50">
          <div className="mx-auto mb-5 h-12 w-12 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin" />

          <h2 className="text-xl font-bold text-white">
            Loading Profile
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Please wait while we load your information...
          </p>
        </div>
      </div>
    );
  }

  // =========================
  // EDIT PROFILE PAGE
  // =========================
  return (
    <div className="min-h-screen bg-[#050505] px-4 py-8 md:px-8">

      <div className="mx-auto max-w-5xl">

        {/* =========================
            TOP HEADER
        ========================= */}
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-400">
              <span className="h-2 w-2 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" />
              Account Settings
            </div>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Edit Profile
            </h1>

            <p className="mt-2 text-gray-500">
              Update your personal information and monthly budget.
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/pages/profile")}
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111111] px-5 py-3 font-semibold text-gray-300 shadow-lg transition hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            ← Back to Profile
          </button>
        </div>

        {/* =========================
            MAIN CARD
        ========================= */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0D0D0D] shadow-2xl shadow-black/50">

          {/* =========================
              DARK HERO HEADER
          ========================= */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#050505] via-[#111827] to-[#1E1B4B] px-6 py-10 md:px-10">

            {/* Decorative Glow */}
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-indigo-600/10 blur-3xl" />

            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl" />

            <div className="absolute right-20 top-10 h-32 w-32 rounded-full border border-indigo-500/10" />

            <div className="absolute left-20 bottom-8 h-20 w-20 rounded-full border border-purple-500/10" />

            <div className="relative flex flex-col items-center text-center">

              {/* Profile Image */}
              <div className="rounded-full border-4 border-indigo-500/30 bg-black/50 p-1 shadow-2xl shadow-indigo-900/30">

                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    form.name || form.email || "User"
                  )}&background=111827&color=818CF8&size=200`}
                  alt="Profile"
                  className="h-32 w-32 rounded-full object-cover"
                />

              </div>

              <h2 className="mt-5 text-2xl font-bold text-white md:text-3xl">
                {form.name || "Your Name"}
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                {form.email || "your@email.com"}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-300 backdrop-blur-sm">
                <span className="text-indigo-400">✦</span>
                Expense Manager Account
              </div>

            </div>
          </div>

          {/* =========================
              FORM AREA
          ========================= */}
          <div className="p-6 md:p-10">

            <div className="mb-8">
              <h2 className="text-xl font-bold text-white">
                Personal Information
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Keep your account details up to date.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                {/* =========================
                    NAME
                ========================= */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-gray-300"
                  >
                    Full Name
                  </label>

                  <div className="relative">

                    <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400">
                      👤
                    </div>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-white/10 bg-[#151515] py-3.5 pl-12 pr-4 text-white outline-none transition placeholder:text-gray-600 hover:border-white/20 focus:border-indigo-500 focus:bg-[#181818] focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>
                </div>

                {/* =========================
                    EMAIL
                ========================= */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-gray-300"
                  >
                    Email Address
                  </label>

                  <div className="relative">

                    <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400">
                      ✉️
                    </div>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-white/10 bg-[#151515] py-3.5 pl-12 pr-4 text-white outline-none transition placeholder:text-gray-600 hover:border-white/20 focus:border-indigo-500 focus:bg-[#181818] focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>
                </div>

                {/* =========================
                    BUDGET
                ========================= */}
                <div className="md:col-span-2">

                  <label
                    htmlFor="budget"
                    className="mb-2 block text-sm font-semibold text-gray-300"
                  >
                    Monthly Budget
                  </label>

                  <div className="relative">

                    <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-indigo-400">
                      ₹
                    </div>

                    <input
                      id="budget"
                      name="budget"
                      type="number"
                      min="0"
                      value={form.budget}
                      onChange={handleChange}
                      placeholder="Enter your monthly budget"
                      className="w-full rounded-xl border border-white/10 bg-[#151515] py-3.5 pl-12 pr-4 text-white outline-none transition placeholder:text-gray-600 hover:border-white/20 focus:border-indigo-500 focus:bg-[#181818] focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>

                  {/* Budget Info */}
                  <div className="mt-3 flex items-start gap-3 rounded-xl border border-indigo-500/10 bg-indigo-500/5 px-4 py-3">

                    <span className="text-indigo-400">
                      💡
                    </span>

                    <p className="text-xs leading-5 text-indigo-300/80">
                      Your monthly budget helps Expense Manager
                      track your spending and understand your
                      remaining budget.
                    </p>

                  </div>
                </div>
              </div>

              {/* =========================
                  DIVIDER
              ========================= */}
              <div className="my-8 h-px bg-white/10" />

              {/* =========================
                  ACTION BUTTONS
              ========================= */}
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                {/* Cancel */}
                <button
                  type="button"
                  onClick={() => router.push("/pages/profile")}
                  disabled={saving}
                  className="rounded-xl border border-white/10 bg-[#151515] px-7 py-3.5 font-semibold text-gray-300 transition hover:border-white/20 hover:bg-[#1A1A1A] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Cancel
                </button>

                {/* Update */}
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-900/30 transition hover:from-indigo-500 hover:to-violet-500 hover:shadow-xl hover:shadow-indigo-900/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <span className="flex items-center justify-center gap-2">

                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                      Updating...

                    </span>
                  ) : (
                    "✓ Update Profile"
                  )}
                </button>

              </div>
            </form>
          </div>
        </div>

        {/* =========================
            SECURITY NOTE
        ========================= */}
        <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-gray-600">
          <span>🔒</span>
          <span>
            Your profile information is securely managed.
          </span>
        </div>

      </div>
    </div>
  );
}




