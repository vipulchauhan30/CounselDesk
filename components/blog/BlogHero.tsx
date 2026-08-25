"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, BookOpen, Sparkles } from "lucide-react";
import { BLOG_CATEGORIES } from "@/utils/blogData";

interface BlogHeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export default function BlogHero({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
}: BlogHeroProps) {
  return (
    <section className="relative bg-slate-dark text-brand-white pt-32 pb-16 overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-blue/30 via-slate-dark to-slate-dark pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-tight text-brand-white mb-4"
        >
          CounselDesk <span className="text-accent-gold text-glow-gold">Blog</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-brand-white/80 max-w-2xl mx-auto font-sans mb-8 leading-relaxed"
        >
          Authoritative legal analyses, taxation strategies, regulatory compliance updates, and startup guidance written directly by certified Indian advocates and CAs.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-xl mx-auto relative mb-8"
        >
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blogs by keyword, act, section, or topic..."
              className="w-full pl-12 pr-4 py-3.5 bg-brand-white/10 border border-brand-white/20 rounded-full text-brand-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent backdrop-blur-md text-sm font-sans"
            />
          </div>
        </motion.div>

        {/* Category Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold font-sans transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-accent-gold text-primary-blue shadow-md"
                  : "bg-brand-white/10 text-brand-white/80 hover:bg-brand-white/20 hover:text-brand-white border border-brand-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
