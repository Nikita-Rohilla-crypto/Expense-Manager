"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function ChangePasswordPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  // =========================
  // HANDLE INPUT CHANGE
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
  // HANDLE SUBMIT
  // =========================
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
        confirmButtonColor: "#5E3122",
      });
      return;
    }

    // New password validation
    if (!form.newPassword.trim()) {
      Swal.fire({
        icon: "warning",
        title: "New Password Required",
        text: "Please enter a new password.",
        confirmButtonColor: "#5E3122",
      });
      return;
    }

    // Password length validation
    if (form.newPassword.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Password Too Short",
        text: "New password must contain at least 6 characters.",
        confirmButtonColor: "#5E3122",
      });
      return;
    }

    // Confirm password validation
    if (!form.confirmPassword.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Confirm Password",
        text: "Please confirm your new password.",
        confirmButtonColor: "#5E3122",
      });
      return;
    }

    // Match validation
    if (form.newPassword !== form.confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Passwords Do Not Match",
        text: "New password and confirm password must be the same.",
        confirmButtonColor: "#5E3122",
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
        confirmButtonColor: "#5E3122",
      });

      // Clear form
      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      // Go back to profile
      router.push("/pages/profile");
      router.refresh();
    } catch (error) {
      console.error("Change Password Error:", error);

      Swal.fire({
        icon: "error",
        title: "Password Change Failed",
        text:
          error instanceof Error
            ? error.message
            : "Something went wrong while changing your password.",
        confirmButtonColor: "#5E3122",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4 py-8">

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#5E3122]">
            Change Password
          </h1>

          <p className="text-gray-500 mt-2">
            Update your account password
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>

          {/* Current Password */}
          <div className="mb-6">
            <label
              htmlFor="currentPassword"
              className="block text-gray-700 font-semibold mb-2"
            >
              Current Password
            </label>

            <input
              id="currentPassword"
              name="currentPassword"
              type="password"
              value={form.currentPassword}
              onChange={handleChange}
              placeholder="Enter current password"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#5E3122] focus:border-[#5E3122]"
            />
          </div>

          {/* New Password */}
          <div className="mb-6">
            <label
              htmlFor="newPassword"
              className="block text-gray-700 font-semibold mb-2"
            >
              New Password
            </label>

            <input
              id="newPassword"
              name="newPassword"
              type="password"
              value={form.newPassword}
              onChange={handleChange}
              placeholder="Enter new password"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#5E3122] focus:border-[#5E3122]"
            />

            <p className="text-sm text-gray-500 mt-2">
              Password must contain at least 4 characters.
            </p>
          </div>

          {/* Confirm Password */}
          <div className="mb-8">
            <label
              htmlFor="confirmPassword"
              className="block text-gray-700 font-semibold mb-2"
            >
              Confirm New Password
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm new password"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#5E3122] focus:border-[#5E3122]"
            />
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Cancel */}
            <button
              type="button"
              onClick={() => router.push("/pages/profile")}
              disabled={loading}
              className="border border-gray-400 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-100 transition disabled:opacity-50"
            >
              Cancel
            </button>

            {/* Change Password */}
            <button
              type="submit"
              disabled={loading}
              className="bg-[#5E3122] hover:bg-[#472419] text-white py-3 rounded-lg font-semibold transition disabled:opacity-50"
            >
              {loading ? "Changing..." : "Change Password"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}