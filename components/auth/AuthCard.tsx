"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheck, Mail, Lock, Phone, User, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import Button from "../Button";

export default function AuthCard() {
  const router = useRouter();
  const [role, setRole] = useState<"client" | "professional">("client");
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("vikram.malhotra@zenithtech.in");
  const [password, setPassword] = useState("••••••••••••");
  const [name, setName] = useState("Vikram Malhotra");
  const [phone, setPhone] = useState("+91 98102 45890");
  const [isLoading, setIsLoading] = useState(false);

  const fillTestCredentials = (userRole: "client" | "professional") => {
    setRole(userRole);
    if (userRole === "client") {
      setEmail("vikram.malhotra@zenithtech.in");
      setName("Vikram Malhotra");
      setPhone("+91 98102 45890");
    } else {
      setEmail("adv.rajeshwar@counseldesk.in");
      setName("Adv. Rajeshwar Sharma");
      setPhone("+91 98765 43210");
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 800);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-brand-white rounded-3xl border border-gray-200 shadow-2xl p-6 sm:p-8 relative overflow-hidden">
      {/* Top Gold Ambient Glow */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-blue via-accent-gold to-primary-blue" />

      {/* Role Switcher Pill */}
      <div className="flex bg-slate-light p-1 rounded-xl mb-6 border border-gray-200">
        <button
          type="button"
          onClick={() => fillTestCredentials("client")}
          className={`flex-1 py-2 rounded-lg text-xs font-bold font-sans transition-all cursor-pointer ${
            role === "client"
              ? "bg-primary-blue text-brand-white shadow"
              : "text-slate-dark/70 hover:text-primary-blue"
          }`}
        >
          Client Portal
        </button>
        <button
          type="button"
          onClick={() => fillTestCredentials("professional")}
          className={`flex-1 py-2 rounded-lg text-xs font-bold font-sans transition-all cursor-pointer ${
            role === "professional"
              ? "bg-primary-blue text-brand-white shadow"
              : "text-slate-dark/70 hover:text-primary-blue"
          }`}
        >
          Advocate / CA Portal
        </button>
      </div>

      {/* Mode Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold font-serif text-primary-blue mb-1">
          {authMode === "signin" ? "Welcome Back" : "Create Your Account"}
        </h2>
        <p className="text-xs text-slate-dark/70 font-sans">
          {role === "client"
            ? "Access your scheduled legal consultations & case vault"
            : "Sign in to your digital chamber & view client appointments"}
        </p>
      </div>

      {/* Quick Autofill Helper */}
      <div className="bg-amber-50/70 border border-amber-200/80 p-3 rounded-xl mb-6 flex items-center justify-between">
        <div className="text-[11px] font-sans text-amber-900">
          <span className="font-bold block">Demo Fast-Fill:</span>
          <span>Click to load demo {role} credentials</span>
        </div>
        <button
          type="button"
          onClick={() => fillTestCredentials(role)}
          className="px-2.5 py-1 rounded bg-accent-gold text-primary-blue text-[10px] font-extrabold hover:bg-yellow-500 transition-colors cursor-pointer"
        >
          Auto-Fill
        </button>
      </div>

      {/* Auth Form */}
      <form onSubmit={handleAuthSubmit} className="space-y-4">
        {authMode === "signup" && (
          <div>
            <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-dark/50 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
            Corporate / Official Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-dark/50 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-bold text-slate-dark font-sans">
              Password
            </label>
            {authMode === "signin" && (
              <a href="#" className="text-[11px] font-semibold text-accent-gold hover:underline">
                Forgot password?
              </a>
            )}
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-dark/50 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold"
            />
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={isLoading}
          disabled={isLoading}
          className="w-full font-bold justify-center mt-2 py-2.5"
          icon={<ArrowRight className="w-4 h-4" />}
        >
          {authMode === "signin" ? "Sign In to Dashboard" : "Register & Open Vault"}
        </Button>
      </form>

      {/* Toggle Auth Mode Footer */}
      <div className="pt-6 border-t border-gray-200 mt-6 text-center text-xs font-sans text-slate-dark/70">
        {authMode === "signin" ? (
          <p>
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => setAuthMode("signup")}
              className="font-bold text-accent-gold hover:underline cursor-pointer"
            >
              Sign up now
            </button>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => setAuthMode("signin")}
              className="font-bold text-accent-gold hover:underline cursor-pointer"
            >
              Sign in here
            </button>
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-slate-dark/50 font-sans">
        <ShieldCheck className="w-3.5 h-3.5 text-success-green" />
        <span>256-Bit Encrypted TLS 1.3 Security</span>
      </div>
    </div>
  );
}
