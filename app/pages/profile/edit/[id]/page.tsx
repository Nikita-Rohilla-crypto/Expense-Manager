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
          throw new Error(
            data.message || "Failed to load profile"
          );
        }

        const profile: Profile = data;

        if (id && profile.id !== id) {
          Swal.fire({
            icon: "error",
            title: "Invalid Profile",
            text: "This profile does not belong to the current user.",
            confirmButtonColor: "#4F46E5",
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
          confirmButtonColor: "#4F46E5",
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
        confirmButtonColor: "#4F46E5",
      });
      return;
    }

    if (!form.email.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Email Required",
        text: "Please enter your email.",
        confirmButtonColor: "#4F46E5",
      });
      return;
    }

    const budget = Number(form.budget);

    if (form.budget === "" || Number.isNaN(budget)) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Budget",
        text: "Please enter a valid budget.",
        confirmButtonColor: "#4F46E5",
      });
      return;
    }

    if (budget < 0) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Budget",
        text: "Budget cannot be negative.",
        confirmButtonColor: "#4F46E5",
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
        confirmButtonColor: "#4F46E5",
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
        confirmButtonColor: "#4F46E5",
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
      <div className="min-h-screen bg-[#F4F6FB] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-10 text-center">
          <div className="mx-auto mb-5 h-12 w-12 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin" />

          <h2 className="text-xl font-bold text-slate-800">
            Loading Profile
          </h2>

          <p className="mt-2 text-sm text-slate-500">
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
    <div className="min-h-screen bg-[#F4F6FB] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl">

        {/* =========================
            TOP HEADER
        ========================= */}
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-600">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              Account Settings
            </div>

            <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Edit Profile
            </h1>

            <p className="mt-2 text-slate-500">
              Update your personal information and monthly budget.
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/pages/profile")}
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            ← Back to Profile
          </button>
        </div>

        {/* =========================
            MAIN CARD
        ========================= */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">

          {/* =========================
              ROYAL HEADER
          ========================= */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#111827] via-[#312E81] to-[#4F46E5] px-6 py-10 md:px-10">

            {/* Decorative circles */}
            <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-indigo-400/10" />

            <div className="relative flex flex-col items-center text-center">

              {/* Profile Image */}
              <div className="rounded-full border-4 border-white/30 bg-white/10 p-1 shadow-2xl">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    form.name || form.email || "User"
                  )}&background=312E81&color=ffffff&size=200`}
                  alt="Profile"
                  className="h-32 w-32 rounded-full object-cover"
                />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-white md:text-3xl">
                {form.name || "Your Name"}
              </h2>

              <p className="mt-1 text-sm text-indigo-100">
                {form.email || "your@email.com"}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                <span className="text-yellow-300">✦</span>
                Expense Manager Account
              </div>
            </div>
          </div>

          {/* =========================
              FORM AREA
          ========================= */}
          <div className="p-6 md:p-10">

            <div className="mb-8">
              <h2 className="text-xl font-bold text-slate-900">
                Personal Information
              </h2>

              <p className="mt-1 text-sm text-slate-500">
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
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Full Name
                  </label>

                  <div className="relative">
                    <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500">
                      👤
                    </div>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />
                  </div>
                </div>

                {/* =========================
                    EMAIL
                ========================= */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500">
                      ✉️
                    </div>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />
                  </div>
                </div>

                {/* =========================
                    BUDGET
                ========================= */}
                <div className="md:col-span-2">

                  <label
                    htmlFor="budget"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Monthly Budget
                  </label>

                  <div className="relative">
                    <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-indigo-600">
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
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />
                  </div>

                  <div className="mt-3 flex items-start gap-2 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3">
                    <span className="text-indigo-600">💡</span>

                    <p className="text-xs leading-5 text-indigo-700">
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
              <div className="my-8 h-px bg-slate-100" />

              {/* =========================
                  ACTION BUTTONS
              ========================= */}
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                {/* Cancel */}
                <button
                  type="button"
                  onClick={() => router.push("/pages/profile")}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Cancel
                </button>

                {/* Update */}
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-gradient-to-r from-[#312E81] to-[#4F46E5] px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:from-[#27236B] hover:to-[#4338CA] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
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
        <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
          <span>🔒</span>
          <span>Your profile information is securely managed.</span>
        </div>
      </div>
    </div>
  );
}


