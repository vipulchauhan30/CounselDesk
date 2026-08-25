"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { WHY_DIFFERENT_ITEMS, COMPARISON_MATRIX } from "@/utils/aboutData";
import { CheckCircle2, ShieldAlert, XCircle, Sparkles, Scale } from "lucide-react";

export default function WhyWereDifferent() {
  return (
    <section id="why-different" className="py-20 bg-brand-white border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Why CounselDesk Stands Apart"
          subtitle="How our technology-driven, vetting-first approach delivers unmatched speed, reliability, and cost-effectiveness."
        />

        {/* 6 Key Differentiator Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {WHY_DIFFERENT_ITEMS.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className="bg-slate-light/60 border border-gray-200 rounded-xl p-6 transition-all duration-300 shadow-sm"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-100/70 flex items-center justify-center text-primary-blue">
                  <CheckCircle2 className="w-4 h-4 text-accent-gold" />
                </div>
                <h3 className="text-base font-bold font-serif text-primary-blue">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm font-sans text-slate-dark/75 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Side-by-side Industry Comparison Matrix */}
        <div className="bg-brand-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="p-6 bg-primary-blue text-brand-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold font-serif text-brand-white flex items-center gap-2">
                <Scale className="w-5 h-5 text-accent-gold" />
                Industry Comparison Matrix
              </h3>
              <p className="text-xs sm:text-sm text-brand-white/80 font-sans mt-0.5">
                How CounselDesk compares to conventional alternatives.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-slate-light border-b border-gray-200 text-slate-dark uppercase font-bold text-[11px] tracking-wider">
                <tr>
                  <th className="py-4 px-6">Criteria</th>
                  <th className="py-4 px-6 text-primary-blue bg-blue-50/50">CounselDesk Platform</th>
                  <th className="py-4 px-6 text-slate-dark/70">Traditional Walk-in Firms</th>
                  <th className="py-4 px-6 text-slate-dark/70">Unverified Lead Directories</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150">
                {COMPARISON_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-light/40 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-dark">
                      {row.criteria}
                    </td>
                    <td className="py-4 px-6 font-bold text-primary-blue bg-blue-50/30 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-success-green shrink-0" />
                      <span>{row.counselDesk}</span>
                    </td>
                    <td className="py-4 px-6 text-slate-dark/70">
                      {row.traditional}
                    </td>
                    <td className="py-4 px-6 text-slate-dark/70 flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5 text-danger-red shrink-0" />
                      <span>{row.onlineDirectories}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
