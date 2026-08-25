"use client";

import React from "react";
import Image from "next/image";
import { CURRENT_USER } from "@/utils/dashboardData";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { ShieldCheck, Plus, Calendar, FileText, IndianRupee, LogOut } from "lucide-react";
import Button from "../Button";

interface DashboardHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function DashboardHeader({ activeTab, onTabChange }: DashboardHeaderProps) {
  const user = CURRENT_USER;

  const tabs = [
    { id: "consultations", label: "Consultations & Bookings", icon: <Calendar className="w-4 h-4" /> },
    { id: "vault", label: "Encrypted Case Vault", icon: <FileText className="w-4 h-4" /> },
    { id: "billing", label: "Invoices & GST Ledger", icon: <IndianRupee className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-brand-white border-b border-gray-200">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          {/* User Profile Info */}
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-accent-gold shadow-md shrink-0">
              <Image
                src={getUnsplashUrl(user.avatar, 120, 120)}
                alt={user.name}
                fill
                className="object-cover"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-xl sm:text-2xl font-bold font-serif text-primary-blue">
                  {user.name}
                </h1>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-success-green/15 text-success-green flex items-center gap-1 font-sans">
                  <ShieldCheck className="w-3 h-3" />
                  Verified Client
                </span>
              </div>
              <p className="text-xs text-slate-dark/70 font-sans">
                {user.company} • {user.email}
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <a href="/professionals">
              <Button
                variant="accent"
                size="sm"
                className="font-bold text-xs"
                icon={<Plus className="w-4 h-4" />}
              >
                Book New Consultation
              </Button>
            </a>

            <a href="/auth/login">
              <Button
                variant="outline"
                size="sm"
                className="text-xs font-semibold py-2"
                icon={<LogOut className="w-3.5 h-3.5" />}
              >
                Sign Out
              </Button>
            </a>
          </div>

        </div>

        {/* Tab Navigation Navigation Pills */}
        <div className="flex flex-wrap gap-2 mt-8 border-t border-gray-150 pt-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-sans flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-primary-blue text-brand-white shadow"
                  : "bg-slate-light text-slate-dark hover:bg-gray-200"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
