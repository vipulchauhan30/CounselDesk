"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { PARTNER_BENEFITS } from "@/utils/partnerData";
import { Users, ShieldCheck, Clock, Globe } from "lucide-react";

export default function WhyPartnerWithUs() {
  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case "Users":
        return <Users className="w-6 h-6 text-accent-gold" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-accent-gold" />;
      case "Clock":
        return <Clock className="w-6 h-6 text-accent-gold" />;
      case "Globe":
        return <Globe className="w-6 h-6 text-accent-gold" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-accent-gold" />;
    }
  };

  return (
    <section id="partner-benefits" className="py-20 bg-brand-white border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Why Top Practitioners Partner with CounselDesk"
          subtitle="Designed by veteran advocates and senior CAs to eliminate the frustrations of traditional client acquisition and unpaid billing."
        />

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PARTNER_BENEFITS.map((ben) => (
            <motion.div
              key={ben.id}
              whileHover={{ y: -6, boxShadow: "0 18px 36px -4px rgba(30, 58, 138, 0.08)" }}
              className="bg-slate-light/60 rounded-2xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm transition-all duration-300 relative group hover:border-accent-gold/60"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-white border border-gray-200 flex items-center justify-center shadow-sm">
                    {getBenefitIcon(ben.icon)}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider font-sans text-primary-blue bg-blue-100 px-2 py-0.5 rounded-md">
                    {ben.metric}
                  </span>
                </div>

                <h3 className="text-base font-bold font-serif text-primary-blue mb-1 group-hover:text-yellow-600 transition-colors">
                  {ben.title}
                </h3>

                <span className="text-xs font-bold text-accent-gold uppercase tracking-wider font-sans block mb-3">
                  {ben.subtitle}
                </span>

                <p className="text-xs font-sans text-slate-dark/75 leading-relaxed">
                  {ben.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
