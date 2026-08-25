import React from "react";
import type { Metadata } from "next";
import AuthCard from "@/components/auth/AuthCard";

export const metadata: Metadata = {
  title: "Sign In / Register - Client & Expert Portal | CounselDesk",
  description: "Sign in to your CounselDesk account. Access scheduled consultations, case briefcase, and video hearings with verified advocates and CAs.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-light flex flex-col justify-center py-16 px-4 sm:px-6 lg:px-8">
      <AuthCard />
    </div>
  );
}
