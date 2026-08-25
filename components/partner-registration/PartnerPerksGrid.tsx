"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { PARTNER_TOOLKIT } from "@/utils/partnerData";
import { Video, FileSpreadsheet, Briefcase, Scale, Laptop, Zap } from "lucide-react";

export default function PartnerPerksGrid() {
  const getPerkIcon = (iconName: string) => {
    switch (iconName) {
      case "Video":
        return <Video className="w-6 h-6 text-accent-gold" />;
      case "FileSpreadsheet":
        return <FileSpreadsheet className="w-6 h-6 text-accent-gold" />;
      case "Briefcase":
        return <Briefcase className="w-6 h-6 text-accent-gold" />;
      case "Scale":
        return <Scale className="w-6 h-6 text-accent-gold" />;
      default:
        return <Zap className="w-6 h-6 text-accent-gold" />;
    }
  };

  return (
    <section id="partner-toolkit" className="py-20 bg-brand-white border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Enterprise Digital Chamber Toolkit"
          subtitle="Everything you need to manage appointments, conduct HD video hearings, and receive automated weekly payouts seamlessly."
        />

        {/* 4 Tool Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PARTNER_TOOLKIT.map((tk) => (
            <motion.div
              key={tk.id}
              whileHover={{ y: -5 }}
              className="bg-slate-light/60 rounded-2xl border border-gray-200 p-6 flex flex-col justify-between shadow-sm transition-all duration-300 relative group hover:border-accent-gold/60"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-brand-white border border-gray-200 flex items-center justify-center mb-4 shadow-sm">
                  {getPerkIcon(tk.icon)}
                </div>

                <h3 className="text-base font-bold font-serif text-primary-blue mb-2 group-hover:text-yellow-600 transition-colors">
                  {tk.title}
                </h3>

                <p className="text-xs font-sans text-slate-dark/75 leading-relaxed">
                  {tk.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
