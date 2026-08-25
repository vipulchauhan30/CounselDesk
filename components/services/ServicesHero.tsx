"use client";

import React from "react";
import { motion } from "framer-motion";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { SERVICE_CATEGORIES } from "@/utils/servicesData";
import { ShieldCheck, ArrowDown, Sparkles } from "lucide-react";

export default function ServicesHero() {
  const heroBg = getUnsplashUrl("photo-1486406146926-c627a92ad1ab", 1920, 900);

  return (
    <section className="relative bg-slate-dark text-brand-white pt-24 pb-16 overflow-hidden border-b border-blue-900/40">
      {/* Background Image Overlay */}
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
          className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight mb-6"
        >
          Our Professional <span className="text-accent-gold text-glow-gold">Services</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-brand-white/80 font-sans max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Comprehensive expertise across legal litigation, tax planning, company secretarial compliance, and corporate structuring. Verified practitioners, transparent flat fees, and ironclad confidentiality.
        </motion.p>

        {/* Category Jump Pills */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto pt-2"
        >
          {SERVICE_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.slug}`}
              className="px-4 py-2 rounded-lg bg-brand-white/10 hover:bg-accent-gold hover:text-slate-dark text-xs sm:text-sm font-semibold tracking-wide border border-brand-white/15 transition-all duration-200 flex items-center gap-1.5"
            >
              <span>{cat.title}</span>
              <ArrowDown className="w-3.5 h-3.5 opacity-60" />
            </a>
          ))}
          <a
            href="#pricing-overview"
            className="px-4 py-2 rounded-lg bg-accent-gold text-primary-blue text-xs sm:text-sm font-bold tracking-wide border border-accent-gold hover:bg-yellow-500 transition-all duration-200"
          >
            Pricing Matrix
          </a>
        </motion.div>

        {/* Trust Badges Bar */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-brand-white/10 text-xs text-brand-white/60 font-sans">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-accent-gold" />
            <span>100% Verified Bar Council & ICAI Members</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-accent-gold" />
            <span>Encrypted Video & Document Exchange</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-accent-gold" />
            <span>Flat Transparent Pricing with Zero Markup</span>
          </div>
        </div>
      </div>
    </section>
  );
}
