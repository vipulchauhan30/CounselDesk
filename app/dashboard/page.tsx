"use client";

import React, { useState } from "react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import ConsultationsTab from "@/components/dashboard/ConsultationsTab";
import DocumentsVaultTab from "@/components/dashboard/DocumentsVaultTab";
import BillingInvoicesTab from "@/components/dashboard/BillingInvoicesTab";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<string>("consultations");

  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-light">
      {/* 1. Header with Profile & Tabs */}
      <DashboardHeader activeTab={activeTab} onTabChange={setActiveTab} />

      {/* 2. Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === "consultations" && <ConsultationsTab />}
        {activeTab === "vault" && <DocumentsVaultTab />}
        {activeTab === "billing" && <BillingInvoicesTab />}
      </main>
    </div>
  );
}
