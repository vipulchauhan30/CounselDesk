"use client";

import React from "react";
import { motion } from "framer-motion";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { ShieldCheck, Award, Users, Sparkles } from "lucide-react";

export default function AboutHero() {
  const heroBg = getUnsplashUrl("photo-1497366216548-37526070297c", 1920, 900);

  return (
    <section className="relative bg-slate-dark text-brand-white pt-24 pb-16 overflow-hidden border-b border-blue-900/40">
      {/* Background Image with Dark Blue Overlay */}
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
          About <span className="text-accent-gold text-glow-gold">CounselDesk</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-brand-white/80 font-sans max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Building trust, absolute pricing transparency, and instant accessibility into professional legal, taxation, and business advisory services across India.
        </motion.p>

        {/* Quick Nav Jump Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto pt-2"
        >
          <a
            href="#our-mission"
            className="px-4 py-2 rounded-lg bg-brand-white/10 hover:bg-accent-gold hover:text-slate-dark text-xs sm:text-sm font-semibold tracking-wide border border-brand-white/15 transition-all duration-200"
          >
            Mission & Vision
          </a>
          <a
            href="#our-story"
            className="px-4 py-2 rounded-lg bg-brand-white/10 hover:bg-accent-gold hover:text-slate-dark text-xs sm:text-sm font-semibold tracking-wide border border-brand-white/15 transition-all duration-200"
          >
            Our Story
          </a>
          <a
            href="#key-milestones"
            className="px-4 py-2 rounded-lg bg-brand-white/10 hover:bg-accent-gold hover:text-slate-dark text-xs sm:text-sm font-semibold tracking-wide border border-brand-white/15 transition-all duration-200"
          >
            Milestones
          </a>
          <a
            href="#leadership-team"
            className="px-4 py-2 rounded-lg bg-brand-white/10 hover:bg-accent-gold hover:text-slate-dark text-xs sm:text-sm font-semibold tracking-wide border border-brand-white/15 transition-all duration-200"
          >
            Leadership Team
          </a>
          <a
            href="#why-different"
            className="px-4 py-2 rounded-lg bg-accent-gold text-primary-blue text-xs sm:text-sm font-bold tracking-wide border border-accent-gold hover:bg-yellow-500 transition-all duration-200"
          >
            Why We're Different
          </a>
        </motion.div>

        {/* Stats Row */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 mt-12 pt-8 border-t border-brand-white/10 text-xs sm:text-sm text-brand-white/70 font-sans">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-accent-gold" />
            <span className="font-semibold text-brand-white">2,400+ Verified Advocates & CAs</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-accent-gold" />
            <span className="font-semibold text-brand-white">50,000+ Consultations</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-accent-gold" />
            <span className="font-semibold text-brand-white">45+ Cities Covered</span>
          </div>
        </div>
      </div>
    </section>
  );
}
