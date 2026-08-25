"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield, Lock, Mail, ArrowRight, AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import Button from "@/components/Button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@counseldesk.in");
  const [password, setPassword] = useState("Admin@12345");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessMsg("Authentication verified. Redirecting to Admin Dashboard...");
        setTimeout(() => {
          router.push(data.redirectUrl || "/login/admin");
        }, 800);
      } else {
        setErrorMsg(data.message || "Invalid credentials. Please verify and try again.");
      }
    } catch (err: any) {
      setErrorMsg("Connection error. Please check your network or try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] bg-slate-900 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Subtle Gradient & Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-blue via-slate-900 to-slate-950 opacity-90 z-0" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl pointer-events-none" />

      {/* Admin Card */}
      <div className="max-w-md w-full relative z-10 bg-brand-white rounded-2xl shadow-2xl border border-gray-200/80 p-8 sm:p-10">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-blue text-accent-gold mb-4 shadow-lg border border-blue-900">
            <Shield className="w-7 h-7 fill-current" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-primary-blue tracking-tight">
            Counsel<span className="text-accent-gold font-sans font-medium">Desk</span>
          </h1>
          <p className="text-xs uppercase tracking-widest text-accent-gold font-bold mt-1">
            Admin Management Portal
          </p>
          <p className="text-sm text-slate-dark/70 font-sans mt-2">
            Secure JWT Authorization for Cases, Services & Operations
          </p>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3 text-sm text-red-700">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-6 p-4 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-sm text-emerald-800">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email Field */}
          <div>
            <label className="block text-xs font-bold font-sans text-primary-blue uppercase tracking-wider mb-2">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@counseldesk.in"
                className="w-full pl-10 pr-4 py-3 bg-slate-light border border-gray-200 rounded-lg font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:bg-brand-white transition-all text-slate-dark"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold font-sans text-primary-blue uppercase tracking-wider">
                Password
              </label>
              <span className="text-xs text-accent-gold font-sans font-medium">Default: Admin@12345</span>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-12 py-3 bg-slate-light border border-gray-200 rounded-lg font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:bg-brand-white transition-all text-slate-dark"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-gray-400 hover:text-slate-dark transition-colors cursor-pointer"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isLoading}
            className="w-full mt-2 font-bold justify-center cursor-pointer shadow-lg shadow-primary-blue/20"
            icon={!isLoading ? <ArrowRight className="w-4 h-4" /> : undefined}
          >
            {isLoading ? "Verifying Authorization..." : "Log In to Admin Portal"}
          </Button>
        </form>

        {/* Back to Home Link */}
        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <Link
            href="/"
            className="text-xs font-sans text-slate-dark/70 hover:text-primary-blue transition-colors font-medium"
          >
            &larr; Back to CounselDesk Public Website
          </Link>
        </div>

      </div>
    </div>
  );
}
