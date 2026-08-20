"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { signOut } from "next-auth/react";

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
      confirmButtonColor: "#182848",
      cancelButtonColor: "#7562B8",
      confirmButtonText: "Logout",
      cancelButtonText: "Cancel",
      background: "#FAF9FD",
      color: "#29243D",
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
      <div className="min-h-screen bg-[#F3F1F7] flex items-center justify-center px-4">

        <div className="w-full max-w-sm rounded-3xl border border-[#DDD8EA] bg-[#FAF9FD] p-8 text-center shadow-[0_15px_45px_rgba(38,31,70,0.10)]">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECE8F5]">
            <div className="h-7 w-7 animate-spin rounded-full border-4 border-[#D8D1E7] border-t-[#5B3FA8]" />
          </div>

          <h2 className="text-lg font-bold text-[#29243D]">
            Loading Profile
          </h2>

          <p className="mt-1 text-sm text-[#858091]">
            Please wait while we load your account.
          </p>

        </div>
      </div>
    );
  }

  // ==========================================
  // USER NOT FOUND
  // ==========================================

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F3F1F7] flex items-center justify-center px-4">

        <div className="w-full max-w-md rounded-3xl border border-[#DDD8EA] bg-[#FAF9FD] p-8 text-center shadow-[0_15px_45px_rgba(38,31,70,0.10)]">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECE8F5] text-2xl text-[#5B3FA8]">
            !
          </div>

          <h1 className="text-2xl font-bold text-[#29243D]">
            Login Required
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#858091]">
            Please login to view your profile and account information.
          </p>

          <button
            onClick={() => router.push("/pages/login")}
            className="mt-6 w-full rounded-xl bg-[#182848] px-5 py-3.5 font-semibold text-white shadow-lg shadow-[#182848]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#24375F]"
          >
            Go to Login
          </button>

        </div>
      </div>
    );
  }

  // ==========================================
  // MAIN PROFILE
  // ==========================================

  return (
    <div className="min-h-screen bg-[#F3F1F7] px-4 py-8 md:px-8">

      <div className="mx-auto max-w-5xl">

        {/* ======================================
            PAGE HEADER
        ======================================= */}

        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7562B8]">
              Account
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#29243D] md:text-4xl">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-[#858091]">
              Manage your personal information and account settings.
            </p>
          </div>

          <button
            onClick={() => router.push("/pages/dashboard")}
            className="w-fit rounded-xl border border-[#D8D2E3] bg-[#FAF9FD] px-5 py-3 text-sm font-semibold text-[#4C4660] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#BFB5D2] hover:bg-white"
          >
            ← Dashboard
          </button>

        </div>

        {/* ======================================
            PROFILE HERO
        ======================================= */}

        <div className="relative overflow-hidden rounded-[28px] bg-[#182848] shadow-[0_20px_50px_rgba(24,40,72,0.18)]">

          {/* Decorative circles */}

          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#5B3FA8]/30 blur-2xl" />

          <div className="absolute -bottom-20 left-20 h-40 w-40 rounded-full bg-[#7562B8]/20 blur-2xl" />

          <div className="relative flex flex-col items-center gap-6 p-7 text-center md:flex-row md:p-9 md:text-left">

            {/* Avatar */}

            <div className="relative shrink-0">

              <div className="rounded-full bg-white/10 p-2 backdrop-blur-sm">

                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    user.name || user.email
                  )}&background=5B3FA8&color=fff&size=200`}
                  alt="Profile"
                  className="h-28 w-28 rounded-full border-4 border-white/20 object-cover md:h-32 md:w-32"
                />

              </div>

              <div className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full border-4 border-[#182848] bg-[#5B3FA8] text-xs text-white">
                ✓
              </div>

            </div>

            {/* User Info */}

            <div className="min-w-0 flex-1">

              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#CFC8E2]">
                Expense Manager Account
              </p>

              <h2 className="mt-2 truncate text-3xl font-bold text-white md:text-4xl">
                {user.name || "Unnamed User"}
              </h2>

              <p className="mt-2 break-all text-sm text-[#D5D0E4]">
                {user.email}
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium text-[#E5E1EF]">
                <span className="h-2 w-2 rounded-full bg-[#8E7AC7]" />
                Active Account
              </div>

            </div>

          </div>

          {/* Bottom Accent */}

          <div className="h-1 bg-[#5B3FA8]" />

        </div>

        {/* ======================================
            ACCOUNT INFORMATION
        ======================================= */}

        <div className="mt-7">

          <div className="mb-4">

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7562B8]">
              Personal Information
            </p>

            <h2 className="mt-1 text-xl font-bold text-[#29243D]">
              Account Details
            </h2>

          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Full Name */}

            <div className="group rounded-2xl border border-[#DDD8EA] bg-[#FAF9FD] p-5 shadow-[0_6px_20px_rgba(38,31,70,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CFC7E0] hover:shadow-[0_12px_28px_rgba(38,31,70,0.08)]">

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECE8F5] text-sm font-bold text-[#5B3FA8]">
                  ID
                </div>

                <div className="min-w-0">

                  <p className="text-xs font-bold uppercase tracking-wider text-[#858091]">
                    Full Name
                  </p>

                  <p className="mt-1 truncate text-lg font-bold text-[#29243D]">
                    {user.name || "—"}
                  </p>

                </div>

              </div>

            </div>

            {/* Email */}

            <div className="group rounded-2xl border border-[#DDD8EA] bg-[#FAF9FD] p-5 shadow-[0_6px_20px_rgba(38,31,70,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CFC7E0] hover:shadow-[0_12px_28px_rgba(38,31,70,0.08)]">

              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECE8F5] text-sm font-bold text-[#5B3FA8]">
                  @
                </div>

                <div className="min-w-0">

                  <p className="text-xs font-bold uppercase tracking-wider text-[#858091]">
                    Email Address
                  </p>

                  <p className="mt-1 truncate text-lg font-bold text-[#29243D]">
                    {user.email}
                  </p>

                </div>

              </div>

            </div>

            {/* Budget */}

            <div className="group rounded-2xl border border-[#DDD8EA] bg-[#FAF9FD] p-5 shadow-[0_6px_20px_rgba(38,31,70,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CFC7E0] hover:shadow-[0_12px_28px_rgba(38,31,70,0.08)] md:col-span-2">

              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ECE8F5] text-lg font-bold text-[#5B3FA8]">
                    ₹
                  </div>

                  <div>

                    <p className="text-xs font-bold uppercase tracking-wider text-[#858091]">
                      Monthly Budget
                    </p>

                    <p className="mt-1 text-2xl font-bold text-[#29243D]">
                      ₹ {user.budget.toLocaleString("en-IN")}
                    </p>

                  </div>

                </div>

                <div className="hidden rounded-full bg-[#ECE8F5] px-3 py-1.5 text-xs font-semibold text-[#5B3FA8] sm:block">
                  Monthly Limit
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ======================================
            ACCOUNT ACTIONS
        ======================================= */}

        <div className="mt-8">

          <div className="mb-4">

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7562B8]">
              Settings
            </p>

            <h2 className="mt-1 text-xl font-bold text-[#29243D]">
              Account Actions
            </h2>

          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            {/* Edit */}

            <button
              onClick={handleEdit}
              className="group rounded-2xl border border-[#DDD8EA] bg-[#FAF9FD] p-5 text-left shadow-[0_6px_20px_rgba(38,31,70,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#CFC7E0] hover:shadow-[0_14px_30px_rgba(38,31,70,0.10)]"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECE8F5] text-lg font-bold text-[#5B3FA8] transition-transform duration-300 group-hover:scale-105">
                  ✎
                </div>

                <span className="text-lg text-[#AAA3B8] transition-all group-hover:translate-x-1 group-hover:text-[#5B3FA8]">
                  →
                </span>

              </div>

              <h3 className="mt-4 font-bold text-[#29243D]">
                Edit Profile
              </h3>

              <p className="mt-1 text-xs leading-5 text-[#858091]">
                Update your name and account information.
              </p>

            </button>

            {/* Password */}

            <button
              onClick={handlePassword}
              className="group rounded-2xl border border-[#DDD8EA] bg-[#FAF9FD] p-5 text-left shadow-[0_6px_20px_rgba(38,31,70,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#CFC7E0] hover:shadow-[0_14px_30px_rgba(38,31,70,0.10)]"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECE8F5] text-lg font-bold text-[#5B3FA8] transition-transform duration-300 group-hover:scale-105">
                  *
                </div>

                <span className="text-lg text-[#AAA3B8] transition-all group-hover:translate-x-1 group-hover:text-[#5B3FA8]">
                  →
                </span>

              </div>

              <h3 className="mt-4 font-bold text-[#29243D]">
                Change Password
              </h3>

              <p className="mt-1 text-xs leading-5 text-[#858091]">
                Keep your account secure with a new password.
              </p>

            </button>

            {/* Logout */}

            <button
              onClick={handleLogout}
              className="group rounded-2xl border border-[#DDD8EA] bg-[#FAF9FD] p-5 text-left shadow-[0_6px_20px_rgba(38,31,70,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B9B0C9] hover:shadow-[0_14px_30px_rgba(38,31,70,0.10)]"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECE8F5] text-lg font-bold text-[#5B3FA8] transition-transform duration-300 group-hover:scale-105">
                  ↪
                </div>

                <span className="text-lg text-[#AAA3B8] transition-all group-hover:translate-x-1 group-hover:text-[#5B3FA8]">
                  →
                </span>

              </div>

              <h3 className="mt-4 font-bold text-[#29243D]">
                Logout
              </h3>

              <p className="mt-1 text-xs leading-5 text-[#858091]">
                Sign out safely from your Expense Manager account.
              </p>

            </button>

          </div>

        </div>

        {/* ======================================
            FOOTER
        ======================================= */}

        <div className="mt-8 pb-4 text-center">

          <p className="text-xs font-medium text-[#9992A5]">
            Expense Manager
          </p>

          <p className="mt-1 text-[11px] text-[#B0AABA]">
            Manage your money. Understand your spending.
          </p>

        </div>

      </div>
    </div>
  );
}


// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import Swal from "sweetalert2";
// import { signOut } from "next-auth/react";

// type Profile = {
//   id: string;
//   name: string | null;
//   email: string;
//   budget: number;
// };

// export default function ProfilePage() {
//   const router = useRouter();

//   const [user, setUser] = useState<Profile | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadProfile = async () => {
//       try {
//         const response = await fetch("/api/profile", { cache: "no-store" });
//         const data = await response.json();

//         if (response.ok) {
//           setUser(data);
//         }
//       } catch (error) {
//         console.error("Profile Error:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadProfile();
//   }, []);

//   const handleEdit = () => {
//     if (!user) return;

//     router.push(`/pages/profile/edit/${user.id}`);
//   };

//  const handlePassword = () => {
//   router.push("/pages/profile/change-password");
// };

//   const handleLogout = () => {
//     Swal.fire({
//       title: "Logout?",
//       text: "Are you sure you want to logout?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#5E3122",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Logout",
//     }).then((result) => {
//       if (result.isConfirmed) {
//         signOut({ callbackUrl: "/pages/login" });
//       }
//     });
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-100 flex justify-center items-center">
//         <p className="text-xl font-semibold text-gray-700">
//           Loading Profile...
//         </p>
//       </div>
//     );
//   }

//   if (!user) {
//     return (
//       <div className="min-h-screen bg-gray-100 flex justify-center items-center">
//         <p className="text-xl font-semibold text-gray-700">
//           Please login to view your profile.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4 py-8">
//       <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8">
//         {/* Heading */}
//         <h1 className="text-4xl font-bold text-center text-[#5E3122] mb-8">
//           My Profile
//         </h1>

//         {/* Profile Image */}
//         <div className="flex flex-col items-center">
//           <img
//             src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
//               user.name || user.email,
//             )}&background=5E3122&color=fff&size=200`}
//             alt="Profile"
//             className="w-32 h-32 rounded-full border-4 border-[#5E3122]"
//           />

//           <h2 className="mt-4 text-3xl font-bold text-gray-900">
//             {user.name || "Unnamed User"}
//           </h2>

//           <p className="text-gray-500 mt-1">Expense Manager User</p>
//         </div>

//         {/* Profile Details */}
//         <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="bg-gray-50 rounded-lg p-4 shadow">
//             <p className="text-gray-500">Full Name</p>
//             <h3 className="text-lg font-semibold text-gray-900">
//               {user.name || "—"}
//             </h3>
//           </div>

//           <div className="bg-gray-50 rounded-lg p-4 shadow">
//             <p className="text-gray-500">Email</p>
//             <h3 className="text-lg font-semibold text-gray-900">
//               {user.email}
//             </h3>
//           </div>

//           <div className="bg-gray-50 rounded-lg p-4 shadow md:col-span-2">
//             <p className="text-gray-500">Monthly Budget</p>
//             <h3 className="text-lg font-semibold text-gray-900">
//               ₹ {user.budget.toLocaleString("en-IN")}
//             </h3>
//           </div>
//         </div>

//         {/* Buttons */}
//         <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
//           <button
//             onClick={handleEdit}
//             className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
//           >
//             Edit Profile
//           </button>

//           <button
//             onClick={handlePassword}
//             className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition"
//           >
//             Change Password
//           </button>

//           <button
//             onClick={handleLogout}
//             className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
