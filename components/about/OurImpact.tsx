"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { IMPACT_METRICS } from "@/utils/aboutData";
import { TrendingUp, Users, Building, ShieldCheck, Quote } from "lucide-react";

export default function OurImpact() {
  const caseStudies = [
    {
      title: "Fintech Startup Series A Structuring",
      category: "Corporate & FDI",
      outcome: "Completed FEMA & FC-GPR compliance in 8 days, saving ₹12L in standard law firm retainer costs.",
      author: "Aditya Verma, Founder & CEO (Bengaluru)",
    },
    {
      title: "Commercial Property Inheritance Resolution",
      category: "Real Estate Litigation",
      outcome: "Successfully negotiated 12-year pending family partition dispute in 3 virtual mediation rounds.",
      author: "Pooja Singhania, Business Owner (Mumbai)",
    },
    {
      title: "High-Value GST Notice Defense",
      category: "Taxation & Audit",
      outcome: "Defended ₹45L scrutiny notice under Section 73 with zero penalty assessed.",
      author: "Ramesh Aggarwal, MD (Delhi NCR)",
    },
  ];

  return (
    <section id="our-impact" className="py-20 bg-slate-light border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Measurable Impact Nationwide"
          subtitle="Delivering tangible legal protection, tax savings, and operational speed across India's economic sectors."
        />

        {/* 4 Impact Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {IMPACT_METRICS.map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-brand-white p-6 rounded-2xl border border-gray-200 shadow-sm text-center flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold font-serif text-primary-blue block mb-1">
                  {stat.value}
                </span>
                <h3 className="text-sm font-bold text-accent-gold uppercase tracking-wider font-sans mb-3">
                  {stat.label}
                </h3>
                <p className="text-xs font-sans text-slate-dark/70 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Success Stories Grid */}
        <div className="mt-8">
          <h3 className="text-2xl font-bold font-serif text-primary-blue text-center mb-8">
            Real Stories, Real Results
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="bg-brand-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-extrabold font-sans text-primary-blue bg-blue-50 px-2.5 py-1 rounded-md uppercase tracking-wider block w-max mb-3">
                    {cs.category}
                  </span>
                  <h4 className="text-base font-bold font-serif text-primary-blue mb-2.5">
                    {cs.title}
                  </h4>
                  <p className="text-xs font-sans text-slate-dark/80 leading-relaxed mb-6">
                    "{cs.outcome}"
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center gap-2 text-[11px] font-sans font-semibold text-slate-dark/60">
                  <Quote className="w-3.5 h-3.5 text-accent-gold flex-shrink-0" />
                  <span className="truncate">{cs.author}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
