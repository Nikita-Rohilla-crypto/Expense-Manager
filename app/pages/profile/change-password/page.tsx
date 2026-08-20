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

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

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

    if (!form.currentPassword.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Current Password Required",
        text: "Please enter your current password.",
        confirmButtonColor: "#4F46E5",
      });
      return;
    }

    if (!form.newPassword.trim()) {
      Swal.fire({
        icon: "warning",
        title: "New Password Required",
        text: "Please enter a new password.",
        confirmButtonColor: "#4F46E5",
      });
      return;
    }

    if (form.newPassword.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Password Too Short",
        text: "New password must contain at least 6 characters.",
        confirmButtonColor: "#4F46E5",
      });
      return;
    }

    if (!form.confirmPassword.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Confirm Password",
        text: "Please confirm your new password.",
        confirmButtonColor: "#4F46E5",
      });
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Passwords Do Not Match",
        text: "New password and confirm password must be the same.",
        confirmButtonColor: "#4F46E5",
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
        confirmButtonColor: "#4F46E5",
      });

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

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
        confirmButtonColor: "#4F46E5",
      });
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // PASSWORD INPUT
  // =========================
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
    setShowPassword: React.Dispatch<React.SetStateAction<boolean>>;
  }) => {
    return (
      <div>
        <label
          htmlFor={id}
          className="mb-2 block text-sm font-semibold text-slate-700"
        >
          {label}
        </label>

        <div className="relative">
          {/* Lock Icon */}
          <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500">
            🔒
          </div>

          <input
            id={id}
            name={name}
            type={showPassword ? "text" : "password"}
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
          />

          {/* Show / Hide */}
          <button
            type="button"
            onClick={() =>
              setShowPassword((previous) => !previous)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-slate-400 transition hover:text-indigo-600"
            aria-label={
              showPassword
                ? "Hide password"
                : "Show password"
            }
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>
      </div>
    );
  };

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
              Security Settings
            </div>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Change Password
            </h1>

            <p className="mt-2 text-slate-500">
              Keep your Expense Manager account secure.
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/pages/profile")}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            ← Back to Profile
          </button>
        </div>

        {/* =========================
            MAIN GRID
        ========================= */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* =========================
              SECURITY INFO
          ========================= */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/50">

            {/* Royal Header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#111827] via-[#312E81] to-[#4F46E5] p-7">

              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/10" />

              <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-indigo-400/10" />

              <div className="relative">

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl backdrop-blur-sm">
                  🔐
                </div>

                <h2 className="text-xl font-bold text-white">
                  Account Security
                </h2>

                <p className="mt-2 text-sm leading-6 text-indigo-100">
                  Protect your account with a strong and
                  unique password.
                </p>
              </div>
            </div>

            {/* Security Tips */}
            <div className="p-6">

              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Password Tips
              </h3>

              <div className="mt-5 space-y-4">

                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    ✓
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      Use 6+ characters
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Longer passwords are generally harder
                      to guess.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    ✓
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      Avoid common passwords
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Don't use easily predictable passwords.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    ✓
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-700">
                      Keep it private
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Never share your password with anyone.
                    </p>
                  </div>
                </div>

              </div>

              {/* Security Badge */}
              <div className="mt-7 flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                <div className="text-xl">
                  🛡️
                </div>

                <div>
                  <p className="text-sm font-semibold text-indigo-800">
                    Secure Account
                  </p>

                  <p className="text-xs text-indigo-600">
                    Your password is protected.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* =========================
              PASSWORD FORM
          ========================= */}
          <div className="lg:col-span-2">

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">

              {/* Form Header */}
              <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-6 md:px-8">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-xl text-indigo-600">
                    🔑
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Update Password
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Enter your current password and choose
                      a new one.
                    </p>
                  </div>

                </div>
              </div>

              {/* Form */}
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
                      setShowPassword={setShowCurrent}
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
                        setShowPassword={setShowNew}
                      />

                      <p className="mt-2 text-xs text-slate-400">
                        Your new password must contain at least
                        6 characters.
                      </p>
                    </div>

                    {/* Confirm Password */}
                    <PasswordInput
                      id="confirmPassword"
                      name="confirmPassword"
                      label="Confirm New Password"
                      value={form.confirmPassword}
                      placeholder="Re-enter your new password"
                      showPassword={showConfirm}
                      setShowPassword={setShowConfirm}
                    />

                    {/* Password Match */}
                    {form.confirmPassword.length > 0 && (
                      <div
                        className={`rounded-xl px-4 py-3 text-sm font-medium ${
                          form.newPassword ===
                          form.confirmPassword
                            ? "border border-indigo-100 bg-indigo-50 text-indigo-700"
                            : "border border-red-100 bg-red-50 text-red-600"
                        }`}
                      >
                        {form.newPassword ===
                        form.confirmPassword
                          ? "✓ Passwords match"
                          : "✕ Passwords do not match"}
                      </div>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="my-8 h-px bg-slate-100" />

                  {/* Buttons */}
                  <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                    <button
                      type="button"
                      onClick={() =>
                        router.push("/pages/profile")
                      }
                      disabled={loading}
                      className="rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={loading}
                      className="rounded-xl bg-gradient-to-r from-[#312E81] to-[#4F46E5] px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:from-[#27236B] hover:to-[#4338CA] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Changing...
                        </span>
                      ) : (
                        "🔐 Change Password"
                      )}
                    </button>

                  </div>

                </form>
              </div>
            </div>

          </div>
        </div>

        {/* =========================
            FOOTER NOTE
        ========================= */}
        <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
          <span>🔒</span>
          <span>
            Your password is securely processed and never displayed.
          </span>
        </div>

      </div>
    </div>
  );
}

// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Swal from "sweetalert2";

// export default function ChangePasswordPage() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });

//   const [loading, setLoading] = useState(false);

//   // =========================
//   // HANDLE INPUT CHANGE
//   // =========================
//   const handleChange = (
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const { name, value } = event.target;

//     setForm((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   // =========================
//   // HANDLE SUBMIT
//   // =========================
//   const handleSubmit = async (
//     event: React.FormEvent<HTMLFormElement>
//   ) => {
//     event.preventDefault();

//     // Current password validation
//     if (!form.currentPassword.trim()) {
//       Swal.fire({
//         icon: "warning",
//         title: "Current Password Required",
//         text: "Please enter your current password.",
//         confirmButtonColor: "#5E3122",
//       });
//       return;
//     }

//     // New password validation
//     if (!form.newPassword.trim()) {
//       Swal.fire({
//         icon: "warning",
//         title: "New Password Required",
//         text: "Please enter a new password.",
//         confirmButtonColor: "#5E3122",
//       });
//       return;
//     }

//     // Password length validation
//     if (form.newPassword.length < 6) {
//       Swal.fire({
//         icon: "warning",
//         title: "Password Too Short",
//         text: "New password must contain at least 6 characters.",
//         confirmButtonColor: "#5E3122",
//       });
//       return;
//     }

//     // Confirm password validation
//     if (!form.confirmPassword.trim()) {
//       Swal.fire({
//         icon: "warning",
//         title: "Confirm Password",
//         text: "Please confirm your new password.",
//         confirmButtonColor: "#5E3122",
//       });
//       return;
//     }

//     // Match validation
//     if (form.newPassword !== form.confirmPassword) {
//       Swal.fire({
//         icon: "error",
//         title: "Passwords Do Not Match",
//         text: "New password and confirm password must be the same.",
//         confirmButtonColor: "#5E3122",
//       });
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await fetch(
//         "/api/profile/change-password",
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             currentPassword: form.currentPassword,
//             newPassword: form.newPassword,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data.message || "Unable to change password."
//         );
//       }

//       await Swal.fire({
//         icon: "success",
//         title: "Password Changed!",
//         text: "Your password has been changed successfully.",
//         confirmButtonColor: "#5E3122",
//       });

//       // Clear form
//       setForm({
//         currentPassword: "",
//         newPassword: "",
//         confirmPassword: "",
//       });

//       // Go back to profile
//       router.push("/pages/profile");
//       router.refresh();
//     } catch (error) {
//       console.error("Change Password Error:", error);

//       Swal.fire({
//         icon: "error",
//         title: "Password Change Failed",
//         text:
//           error instanceof Error
//             ? error.message
//             : "Something went wrong while changing your password.",
//         confirmButtonColor: "#5E3122",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4 py-8">

//       <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">

//         {/* Heading */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-[#5E3122]">
//             Change Password
//           </h1>

//           <p className="text-gray-500 mt-2">
//             Update your account password
//           </p>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit}>

//           {/* Current Password */}
//           <div className="mb-6">
//             <label
//               htmlFor="currentPassword"
//               className="block text-gray-700 font-semibold mb-2"
//             >
//               Current Password
//             </label>

//             <input
//               id="currentPassword"
//               name="currentPassword"
//               type="password"
//               value={form.currentPassword}
//               onChange={handleChange}
//               placeholder="Enter current password"
//               className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#5E3122] focus:border-[#5E3122]"
//             />
//           </div>

//           {/* New Password */}
//           <div className="mb-6">
//             <label
//               htmlFor="newPassword"
//               className="block text-gray-700 font-semibold mb-2"
//             >
//               New Password
//             </label>

//             <input
//               id="newPassword"
//               name="newPassword"
//               type="password"
//               value={form.newPassword}
//               onChange={handleChange}
//               placeholder="Enter new password"
//               className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#5E3122] focus:border-[#5E3122]"
//             />

//             <p className="text-sm text-gray-500 mt-2">
//               Password must contain at least 4 characters.
//             </p>
//           </div>

//           {/* Confirm Password */}
//           <div className="mb-8">
//             <label
//               htmlFor="confirmPassword"
//               className="block text-gray-700 font-semibold mb-2"
//             >
//               Confirm New Password
//             </label>

//             <input
//               id="confirmPassword"
//               name="confirmPassword"
//               type="password"
//               value={form.confirmPassword}
//               onChange={handleChange}
//               placeholder="Confirm new password"
//               className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#5E3122] focus:border-[#5E3122]"
//             />
//           </div>

//           {/* Buttons */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//             {/* Cancel */}
//             <button
//               type="button"
//               onClick={() => router.push("/pages/profile")}
//               disabled={loading}
//               className="border border-gray-400 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-100 transition disabled:opacity-50"
//             >
//               Cancel
//             </button>

//             {/* Change Password */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="bg-[#5E3122] hover:bg-[#472419] text-white py-3 rounded-lg font-semibold transition disabled:opacity-50"
//             >
//               {loading ? "Changing..." : "Change Password"}
//             </button>

//           </div>

//         </form>
//       </div>
//     </div>
//   );
// }