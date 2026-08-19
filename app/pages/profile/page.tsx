"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { signOut } from "next-auth/react";

type Profile = {
  id: string;
  name: string | null;
  email: string;
  budget: number;
};

export default function ProfilePage() {
  const [user, setUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch("/api/profile", { cache: "no-store" });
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

  const handleEdit = () => {
    Swal.fire({
      icon: "info",
      title: "Edit Profile",
      text: "Edit Profile feature will be added soon.",
      confirmButtonColor: "#5E3122",
    });
  };

  const handlePassword = () => {
    Swal.fire({
      icon: "info",
      title: "Change Password",
      text: "Change Password feature will be added soon.",
      confirmButtonColor: "#5E3122",
    });
  };

  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#5E3122",
      cancelButtonColor: "#d33",
      confirmButtonText: "Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        signOut({ callbackUrl: "/pages/login" });
      }
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">
        <p className="text-xl font-semibold text-gray-700">
          Loading Profile...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">
        <p className="text-xl font-semibold text-gray-700">
          Please login to view your profile.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4 py-8">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-[#5E3122] mb-8">
          My Profile
        </h1>

        {/* Profile Image */}
        <div className="flex flex-col items-center">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
              user.name || user.email
            )}&background=5E3122&color=fff&size=200`}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-[#5E3122]"
          />

          <h2 className="mt-4 text-3xl font-bold text-gray-900">
            {user.name || "Unnamed User"}
          </h2>

          <p className="text-gray-500 mt-1">
            Expense Manager User
          </p>
        </div>

        {/* Profile Details */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="bg-gray-50 rounded-lg p-4 shadow">
            <p className="text-gray-500">Full Name</p>
            <h3 className="text-lg font-semibold text-gray-900">
              {user.name || "—"}
            </h3>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 shadow">
            <p className="text-gray-500">Email</p>
            <h3 className="text-lg font-semibold text-gray-900">
              {user.email}
            </h3>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 shadow md:col-span-2">
            <p className="text-gray-500">Monthly Budget</p>
            <h3 className="text-lg font-semibold text-gray-900">
              ₹ {user.budget.toLocaleString("en-IN")}
            </h3>
          </div>

        </div>

        {/* Buttons */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">

          <button
            onClick={handleEdit}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Edit Profile
          </button>

          <button
            onClick={handlePassword}
            className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Change Password
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Logout
          </button>

        </div>
      </div>
    </div>
  );
}
