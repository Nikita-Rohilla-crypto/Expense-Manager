"use client";

import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout",
      text: "Are you sure you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      // Remove saved login data
      localStorage.removeItem("user");

      await Swal.fire({
        icon: "success",
        title: "Logged Out",
        text: "You have been logged out successfully.",
        timer: 1500,
        showConfirmButton: false,
      });

      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#E8A07C] px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-[#5E3122] mb-4">
          Logout
        </h1>

        <p className="text-gray-600 mb-8">
          Click the button below to logout from your account.
        </p>

        <button
          onClick={handleLogout}
          className="w-full bg-[#5E3122] hover:bg-[#4a251a] text-white font-semibold py-3 rounded-lg transition duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  );
}