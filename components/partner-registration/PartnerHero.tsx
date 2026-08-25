"use client";

import React from "react";
import { motion } from "framer-motion";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { ShieldCheck, Award, ArrowDown, Users, IndianRupee, Sparkles } from "lucide-react";
import Button from "../Button";

export default function PartnerHero() {
  const heroBg = getUnsplashUrl("photo-1497366216548-37526070297c", 1920, 900);

  return (
    <section className="relative bg-slate-dark text-brand-white pt-24 pb-16 overflow-hidden border-b border-blue-900/40">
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
          Expand Your Practice on <span className="text-accent-gold text-glow-gold">CounselDesk</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-brand-white/80 font-sans max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Join India's most prestigious digital consultation platform. Gain pre-qualified client briefs, 100% upfront fee security, and zero administrative hassles.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a href="#partner-registration-form">
            <Button
              variant="accent"
              size="lg"
              className="font-bold text-sm px-8"
              icon={<ArrowDown className="w-4 h-4" />}
            >
              Start Partner Onboarding (5 Mins)
            </Button>
          </a>
          <a
            href="#partner-benefits"
            className="px-6 py-3 rounded-lg border border-brand-white/25 hover:bg-brand-white/10 text-xs sm:text-sm font-semibold text-brand-white transition-colors"
          >
            Explore Partner Benefits
          </a>
        </motion.div>

        {/* Practitioner Trust & Earnings Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-8 border-t border-brand-white/10 text-center font-sans">
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold font-serif text-accent-gold block mb-1">
              ₹1.5L - ₹4L
            </span>
            <span className="text-xs text-brand-white/70">Average Monthly Partner Earnings</span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold font-serif text-accent-gold block mb-1">
              2,400+
            </span>
            <span className="text-xs text-brand-white/70">Verified Indian Advocates & CAs</span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold font-serif text-accent-gold block mb-1">
              Weekly
            </span>
            <span className="text-xs text-brand-white/70">Automated Direct Bank Payouts</span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold font-serif text-accent-gold block mb-1">
              100%
            </span>
            <span className="text-xs text-brand-white/70">Fee & Schedule Autonomy</span>
          </div>
        </div>
      </div>
    </section>
  );
}
