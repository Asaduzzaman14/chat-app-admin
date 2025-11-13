"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-300 text-white">
      {/* Status Bar */}
      <div className="flex justify-between items-center p-4 text-sm">
        <span>5:13 PM</span>
        <div className="flex items-center gap-1">
          <span>📶</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center p-4">
        <ArrowLeft size={24} className="text-white" />
      </div>

      {/* Content */}
      <div className="px-6 pb-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-4">Welcome to "AC MARKET"</h1>
          <p className="text-white/90 text-sm leading-relaxed">
            Create your account to meet with some of the best sellers out there
            who are ready to help buy or sell your desired account.
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4 mb-6">
          <Input
            type="text"
            placeholder="First name"
            className="bg-white text-gray-900 placeholder:text-gray-500 border-0 rounded-lg h-12"
          />
          <Input
            type="text"
            placeholder="Last name"
            className="bg-white text-gray-900 placeholder:text-gray-500 border-0 rounded-lg h-12"
          />
          <Input
            type="email"
            placeholder="Your email"
            className="bg-white text-gray-900 placeholder:text-gray-500 border-0 rounded-lg h-12"
          />
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              className="bg-white text-gray-900 placeholder:text-gray-500 border-0 rounded-lg h-12 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <div className="relative">
            <Input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm password"
              className="bg-white text-gray-900 placeholder:text-gray-500 border-0 rounded-lg h-12 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Create Account Button */}
        <Button className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-full h-12 text-base font-medium mb-6">
          Create account
        </Button>

        {/* Social Login */}
        <div className="text-center mb-6">
          <p className="text-white/80 text-sm mb-4">Or Continue with</p>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full bg-white text-gray-900 border-0 rounded-full h-12 flex items-center justify-center gap-3"
            >
              <div className="w-5 h-5 bg-gradient-to-r from-blue-500 via-red-500 via-yellow-500 to-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">G</span>
              </div>
              Google
            </Button>
            <Button
              variant="outline"
              className="w-full bg-white text-gray-900 border-0 rounded-full h-12 flex items-center justify-center gap-3"
            >
              <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">f</span>
              </div>
              Facebook
            </Button>
          </div>
        </div>

        {/* Terms */}
        <p className="text-center text-xs text-white/80 mb-6">
          By creating an account you agree with our{" "}
          <Link href="#" className="text-blue-200 underline">
            Terms of Service
          </Link>{" "}
          and our{" "}
          <Link href="#" className="text-blue-200 underline">
            Privacy Policy
          </Link>
        </p>

        {/* Login Link */}
        <div className="text-center">
          <p className="text-white/80 text-sm">Already have an account?</p>
          <Link href="#" className="text-blue-200 underline text-sm">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}
