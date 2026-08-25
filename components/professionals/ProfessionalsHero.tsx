"use client";

import React from "react";
import { motion } from "framer-motion";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { Search, ShieldCheck, Sparkles, Gavel, FileSpreadsheet, Compass, Users } from "lucide-react";

interface ProfessionalsHeroProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onCategorySelect: (cat: string) => void;
  totalCount: number;
}

export default function ProfessionalsHero({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
  totalCount,
}: ProfessionalsHeroProps) {
  const heroBg = getUnsplashUrl("photo-1497366216548-37526070297c", 1920, 900);

  const categories = [
    { id: "all", label: "All Practitioners", icon: <Users className="w-4 h-4" /> },
    { id: "lawyer", label: "Advocates & Lawyers", icon: <Gavel className="w-4 h-4" /> },
    { id: "ca", label: "Chartered Accountants", icon: <FileSpreadsheet className="w-4 h-4" /> },
    { id: "consultant", label: "Corporate Consultants", icon: <Compass className="w-4 h-4" /> },
  ];

  return (
    <section className="relative bg-slate-dark text-brand-white pt-24 pb-14 overflow-hidden border-b border-blue-900/40">
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url('${heroBg}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-dark/95 via-slate-dark/90 to-slate-dark z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight mb-4"
        >
          Find Verified <span className="text-accent-gold text-glow-gold">Advocates & CAs</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-brand-white/80 font-sans max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Search across 2,400+ background-verified Advocates, Chartered Accountants, and Company Secretaries with transparent flat-rate fees.
        </motion.p>

        {/* Live Search Bar Container */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-3xl mx-auto mb-8"
        >
          <div className="relative flex items-center bg-brand-white rounded-2xl p-2 shadow-2xl border-2 border-accent-gold/40 focus-within:border-accent-gold">
            <Search className="w-5 h-5 text-accent-gold ml-3 mr-2 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by name, legal court, GST, property dispute, city (e.g. Delhi, Tax)..."
              className="w-full px-2 py-2.5 text-sm sm:text-base text-slate-dark focus:outline-none bg-transparent font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="text-xs font-semibold text-slate-dark/50 hover:text-primary-blue px-3 py-1.5 mr-2 rounded-lg bg-gray-100"
              >
                Clear
              </button>
            )}
          </div>
        </motion.div>

        {/* Quick Category Selection Pills */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategorySelect(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-accent-gold text-primary-blue shadow-lg scale-105"
                  : "bg-brand-white/10 hover:bg-brand-white/20 text-brand-white border border-brand-white/15"
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
