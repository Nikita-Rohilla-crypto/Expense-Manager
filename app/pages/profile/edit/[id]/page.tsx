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

        // Check URL ID and logged-in user's ID
        if (id && profile.id !== id) {
          Swal.fire({
            icon: "error",
            title: "Invalid Profile",
            text: "This profile does not belong to the current user.",
            confirmButtonColor: "#5E3122",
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
          confirmButtonColor: "#5E3122",
        });
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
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
        confirmButtonColor: "#5E3122",
      });
      return;
    }

    if (!form.email.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Email Required",
        text: "Please enter your email.",
        confirmButtonColor: "#5E3122",
      });
      return;
    }

    const budget = Number(form.budget);

    if (form.budget === "" || Number.isNaN(budget)) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Budget",
        text: "Please enter a valid budget.",
        confirmButtonColor: "#5E3122",
      });
      return;
    }

    if (budget < 0) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Budget",
        text: "Budget cannot be negative.",
        confirmButtonColor: "#5E3122",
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
          id: id,
          name: form.name.trim(),
          email: form.email.trim(),
          budget: budget,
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
        confirmButtonColor: "#5E3122",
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
        confirmButtonColor: "#5E3122",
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
        <div className="min-h-screen bg-gray-100 flex justify-center items-center">
          <p className="text-xl font-semibold text-gray-700">
            Loading Profile...
          </p>
        </div>
      );
    }

  // =========================
  // EDIT PROFILE PAGE
  // =========================
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4 py-8">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#5E3122]">
            Edit Profile
          </h1>

          <p className="text-gray-500 mt-2">
            Update your profile information
          </p>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center mb-8">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
              form.name || form.email || "User"
            )}&background=5E3122&color=fff&size=200`}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-[#5E3122]"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block text-gray-700 font-semibold mb-2"
            >
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#5E3122] focus:border-[#5E3122]"
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-gray-700 font-semibold mb-2"
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#5E3122] focus:border-[#5E3122]"
            />
          </div>

          {/* Budget */}
          <div className="mb-8">
            <label
              htmlFor="budget"
              className="block text-gray-700 font-semibold mb-2"
            >
              Monthly Budget
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 font-semibold">
                ₹
              </span>

              <input
                id="budget"
                name="budget"
                type="number"
                min="0"
                value={form.budget}
                onChange={handleChange}
                placeholder="Enter monthly budget"
                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-[#5E3122] focus:border-[#5E3122]"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Cancel */}
            <button
              type="button"
              onClick={() => router.push("/pages/profile")}
              disabled={saving}
              className="border border-gray-400 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-100 transition disabled:opacity-50"
            >
              Cancel
            </button>

            {/* Update */}
            <button
              type="submit"
              disabled={saving}
              className="bg-[#5E3122] hover:bg-[#472419] text-white py-3 rounded-lg font-semibold transition disabled:opacity-50"
            >
              {saving ? "Updating..." : "Update Profile"}
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}