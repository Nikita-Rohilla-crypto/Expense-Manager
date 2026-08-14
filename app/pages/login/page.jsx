// "use client";

// import { useState } from "react";
// import { GoogleOAuthProvider,  GoogleLogin  } from '@react-oauth/google';
// import { jwtDecode } from "jwt-decode";

// export default function LoginPage() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (event) => {
//     setFormData({
//       ...formData,
//       [event.target.name]: event.target.value,
//     });
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     const response = await fetch("/api/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(formData),
//     });

//     const data = await response.json();

//     alert(data.message);
//   };

//   async function signUp(decoded) {
//     const userData = {
//       email: decoded.email,
//       name: decoded.name,
//     };

//     const response = await fetch("/api/register", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(userData),
//     });

//     if (response.ok) {
//       const data = await response.json();
//       alert(data.message);
//     } else {
//       const errorData = await response.json();
//       alert(errorData.message);
//     }

//   }

//   return (
//     <div
//       style={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         height: "100vh",
//         background: "#f5f5f5",
//       }}
//     >
//       <form
//         onSubmit={handleSubmit}
//         style={{
//           width: "350px",
//           padding: "20px",
//           background: "#95c0c4",
//           borderRadius: "10px",
//           boxShadow: "0 0 10px rgba(0,0,0,0.2)",
//         }}
//       >

//         <GoogleOAuthProvider clientId="97118223596-pehud8n1s2micq6b9hjt9i0irmt5oc99.apps.googleusercontent.com"><GoogleLogin
//   onSuccess={credentialResponse => {
//     const decoded = jwtDecode(credentialResponse.credential);
//     signUp(decoded);

//   }}
//   onError={() => {
//     console.log('Login Failed');
//   }}
// />;
// </GoogleOAuthProvider>;

//         <h2 style={{ textAlign: "center" }}>Login</h2>

//         <input
//           type="email"
//           name="email"
//           placeholder="Enter Email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//           style={inputStyle}
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Enter Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//           style={inputStyle}
//         />

//         <button type="submit" style={buttonStyle}>
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

// const inputStyle = {
//   width: "100%",
//   padding: "10px",
//   margin: "10px 0",
//   borderRadius: "5px",
//   border: "1px solid #33a43e",
//   fontSize: "16px",
// } ;

// const buttonStyle = {
//   width: "100%",
//   padding: "10px",
//   backgroundColor: "#bf926b",
//   color: "#fff",
//   border: "none",
//   borderRadius: "5px",
//   cursor: "pointer",
//   fontSize: "16px",
// } ;

"use client";

import { useState } from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import Link from "next/link";

export default function LoginPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(form);

    //API Call
    const res = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#E8A07C] p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-[#827148] mb-2">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mb-8">Login to your account</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <GoogleOAuthProvider clientId="97118223596-pehud8n1s2micq6b9hjt9i0irmt5oc99.apps.googleusercontent.com">
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                const decoded = jwtDecode(credentialResponse.credential);
                signUp(decoded);
              }}
              onError={() => {
                console.log("Login Failed");
              }}
            />
            ;
          </GoogleOAuthProvider>
          ;{/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2 ">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
            />
          </div>
          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
            />
          </div>
          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="w-4 h-4 text-blue-600" />
              Remember me
            </label>

            <Link
              href="/forgot-password"
              className="text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#5E3122] hover:bg-[#4a251a] text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
