"use client";

import React, { useState } from "react";
import ProfessionalsHero from "@/components/professionals/ProfessionalsHero";
import ProfessionalDirectoryGrid from "@/components/professionals/ProfessionalDirectoryGrid";
import PartnerOnboardingCallout from "@/components/professionals/PartnerOnboardingCallout";
import { PROFESSIONALS_LIST } from "@/utils/professionalsData";

export default function ProfessionalsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  return (
    <div className="flex flex-col w-full min-h-screen bg-slate-light">
      {/* 1. Directory Search Hero */}
      <ProfessionalsHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        totalCount={PROFESSIONALS_LIST.length}
      />

      {/* 2. Main Filterable Directory Grid with Sidebar */}
      <ProfessionalDirectoryGrid
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
      />

      {/* 3. Partner Registration Banner */}
      <PartnerOnboardingCallout />
    </div>
  );
}
