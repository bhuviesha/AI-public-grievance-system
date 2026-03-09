"use client";

import { useState } from "react";
import { UserPlus, User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert("Registration Successful ✅");

    window.location.href = "/login";
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">

      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">

        {/* Icon */}
        <div className="flex justify-center mb-3">
          <UserPlus size={48} className="text-blue-800" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-blue-900 text-center mb-2">
          Citizen Registration
        </h2>

        <p className="text-sm text-gray-500 text-center mb-6">
          Create an account to submit complaints
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Full Name
            </label>

            <div className="flex items-center border border-gray-300 rounded-lg px-3">
              <User size={18} className="text-gray-400 mr-2" />

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full py-2 outline-none"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email Address
            </label>

            <div className="flex items-center border border-gray-300 rounded-lg px-3">
              <Mail size={18} className="text-gray-400 mr-2" />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full py-2 outline-none"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Password
            </label>

            <div className="flex items-center border border-gray-300 rounded-lg px-3">

              <Lock size={18} className="text-gray-400 mr-2" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
                className="w-full py-2 outline-none"
                required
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

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-blue-800 text-white py-2 rounded-lg hover:bg-blue-900 transition"
          >
            Register
          </button>

        </form>

        {/* Login Link */}
        <p className="text-sm text-center mt-6 text-gray-600">
          Already have an account?
          <Link
            href="/login"
            className="text-blue-700 ml-1 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>

    </main>
  );
}