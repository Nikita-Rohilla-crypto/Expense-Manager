"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function ProfilePage() {
  const [user] = useState({
    name: "Nikita Rohilla",
    email: "nikita@gmail.com",
    phone: "+91 9876543210",
    budget: 20000,
    currency: "INR (₹)",
  });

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
        window.location.href = "/login";
      }
    });
  };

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
            src="https://ui-avatars.com/api/?name=Nikita+Rohilla&background=5E3122&color=fff&size=200"
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-[#5E3122]"
          />

          <h2 className="mt-4 text-3xl font-bold text-gray-900">
            {user.name}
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
              {user.name}
            </h3>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 shadow">
            <p className="text-gray-500">Email</p>
            <h3 className="text-lg font-semibold text-gray-900">
              {user.email}
            </h3>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 shadow">
            <p className="text-gray-500">Phone</p>
            <h3 className="text-lg font-semibold text-gray-900">
              {user.phone}
            </h3>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 shadow">
            <p className="text-gray-500">Monthly Budget</p>
            <h3 className="text-lg font-semibold text-gray-900">
              ₹ {user.budget}
            </h3>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 shadow md:col-span-2">
            <p className="text-gray-500">Currency</p>
            <h3 className="text-lg font-semibold text-gray-900">
              {user.currency}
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

// "use client";

// import { useState } from "react";
// import Swal from "sweetalert2";

// export default function ProfilePage() {
//   const [user] = useState({
//     name: "Nikita Rohilla",
//     email: "nikita@gmail.com",
//     phone: "+91 9876543210",
//     budget: 20000,
//     currency: "INR (₹)",
//   });

//   const handleEdit = () => {
//     Swal.fire({
//       icon: "info",
//       title: "Edit Profile",
//       text: "Edit Profile feature will be added soon.",
//       confirmButtonColor: "#5E3122",
//     });
//   };

//   const handlePassword = () => {
//     Swal.fire({
//       icon: "info",
//       title: "Change Password",
//       text: "Change Password feature will be added soon.",
//       confirmButtonColor: "#5E3122",
//     });
//   };

//   const handleLogout = () => {
//     Swal.fire({
//       title: "Logout?",
//       text: "Are you sure you want to logout?",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#5E3122",
//       cancelButtonColor: "rgba(113, 51, 221, 0.29)",
//       confirmButtonText: "Logout",
//     }).then((result) => {
//       if (result.isConfirmed) {
//         window.location.href = "/login";
//       }
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
//       <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8">

//         {/* Profile Image */}
//         <div className="flex flex-col items-center">
//           <img
//             src="https://ui-avatars.com/api/?name=Nikita+Rohilla&background=5E3122&color=fff&size=200"
//             alt="Profile"
//             className="w-32 h-32 rounded-full border-4 border-[2C2C2C]"
//           />

//           <h2 className="mt-4 text-3xl font-bold text-[#5E3122]">
//             {user.name}
//           </h2>

//           <p className="text-gray-500">
//             Expense Manager User
//           </p>
//         </div>

//         {/* Profile Details */}
//         <div className="mt-8 space-y-5">

//           <div className="flex justify-between border-b pb-3">
//             <span className="font-semibold text-gray-700">
//               Full Name
//             </span>

//             <span>{user.name}</span>
//           </div>

//           <div className="flex justify-between border-b pb-3">
//             <span className="font-semibold text-gray-700">
//               Email
//             </span>

//             <span>{user.email}</span>
//           </div>

//           <div className="flex justify-between border-b pb-3">
//             <span className="font-semibold text-gray-700">
//               Phone
//             </span>

//             <span>{user.phone}</span>
//           </div>

//           <div className="flex justify-between border-b pb-3">
//             <span className="font-semibold text-gray-700">
//               Monthly Budget
//             </span>

//             <span>₹ {user.budget}</span>
//           </div>

//           <div className="flex justify-between border-b pb-3">
//             <span className="font-semibold text-gray-700">
//               Currency
//             </span>

//             <span>{user.currency}</span>
//           </div>

//         </div>

//         {/* Buttons */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">

//           <button
//             onClick={handleEdit}
//             className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
//           >
//             Edit Profile
//           </button>

//           <button
//             onClick={handlePassword}
//             className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold"
//           >
//             Change Password
//           </button>

//           <button
//             onClick={handleLogout}
//             className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
//           >
//             Logout
//           </button>

//         </div>
//       </div>
//     </div>
//   );
// }