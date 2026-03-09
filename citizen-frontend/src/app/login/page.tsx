"use client";

import { useState } from "react";
import Link from "next/link";
import { UserCircle, Mail, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Login Successful ✅");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
      
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">

        {/* Login Icon */}
        <div className="flex justify-center mb-4">
          <UserCircle size={50} className="text-blue-800" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-blue-900 mb-2">
          Citizen Login
        </h2>

        <p className="text-center text-gray-500 text-sm mb-6">
          Access your grievance dashboard
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email Address
            </label>

            <div className="flex items-center border border-gray-300 rounded-lg px-3">
              <Mail size={18} className="text-gray-400 mr-2" />

              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full py-2 outline-none"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Password
            </label>

            <div className="flex items-center border border-gray-300 rounded-lg px-3">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                required
                className="w-full py-2 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={18} className="text-gray-500"/>
                ) : (
                  <Eye size={18} className="text-gray-500"/>
                )}
              </button>

            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-800 text-white py-2 rounded-lg hover:bg-blue-900 transition"
          >
            Login
          </button>

        </form>

        {/* Register Link */}
        <p className="text-sm text-center mt-6 text-gray-600">
          Don&apos;t have an account?
          <Link
            href="/register"
            className="text-blue-700 ml-1 hover:underline"
          >
            Register
          </Link>
        </p>

      </div>

    </main>
  );
}