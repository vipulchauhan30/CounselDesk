"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { PRICING_TIERS } from "@/utils/servicesData";
import { Check, Clock, HelpCircle, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import Button from "../Button";

export default function PricingComparisonTable() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const comparisonRows = [
    { feature: "Consultant Qualification", legal: "10+ Yrs Bar Council Advocate", tax: "Certified Chartered Accountant (FCA)", startup: "Corporate Attorney + CS", cfo: "Senior Partner CA & Ex-CFO" },
    { feature: "Standard Turnaround SLA", legal: "24 Hours", tax: "24 - 48 Hours", startup: "5 - 7 Days (MCA standard)", cfo: "Priority Dedicated Queue" },
    { feature: "Confidentiality & NDA", legal: "Section 126 Privilege", tax: "ICAI Code Protected", startup: "Mutual NDA Included", cfo: "Enterprise Grade NDA" },
    { feature: "Follow-up Q&A Window", legal: "7 Days Free Follow-up", tax: "14 Days Revision Window", startup: "30 Days Onboarding Support", cfo: "Continuous Daily Access" },
    { feature: "Document Redlining / Review", legal: "Up to 10 Pages", tax: "Full Financials & Audit", startup: "Full SPICe+ & MoA/AoA", cfo: "Unlimited Corporate Docs" },
    { feature: "Refund Guarantee Policy", legal: "100% Satisfaction or Swap", tax: "Zero-Penalty Assurance", startup: "Govt-Fee Guaranteed", cfo: "Prorated Monthly Guarantee" },
  ];

  return (
    <section id="pricing-overview" className="py-20 bg-slate-light border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Transparent Pricing & Retainer Plans"
          subtitle="Fixed upfront consultation fees with zero hidden markups. Select a single engagement or an ongoing retainer for corporate needs."
        />

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {PRICING_TIERS.map((tier) => (
            <motion.div
              key={tier.id}
              whileHover={{ y: -6, boxShadow: "0 18px 36px -4px rgba(30, 58, 138, 0.1)" }}
              className={`bg-brand-white rounded-xl p-6 flex flex-col justify-between border ${
                tier.popular
                  ? "border-accent-gold ring-2 ring-accent-gold/20 shadow-md relative"
                  : "border-gray-200 shadow-sm"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent-gold text-primary-blue text-[10px] font-extrabold uppercase tracking-wider px-3 py-0.5 rounded-full shadow">
                  Most Popular
                </div>
              )}

              <div>
                <span className="text-xs font-bold text-accent-gold uppercase tracking-wider font-sans block mb-1">
                  {tier.category}
                </span>
                <h3 className="text-lg font-bold font-serif text-primary-blue mb-2">
                  {tier.name}
                </h3>
                <p className="text-xs font-sans text-slate-dark/70 mb-5 leading-relaxed">
                  {tier.description}
                </p>

                {/* Price Display */}
                <div className="mb-6 pb-4 border-b border-gray-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold font-serif text-primary-blue">
                      {tier.price}
                    </span>
                    <span className="text-xs text-slate-dark/60 font-sans">
                      /{tier.billing}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-dark/60 mt-1.5">
                    <Clock className="w-3 h-3 text-accent-gold" />
                    <span>SLA: {tier.sla}</span>
                  </div>
                </div>

                {/* Deliverables */}
                <div className="space-y-2.5 mb-6">
                  <span className="text-[11px] font-bold text-slate-dark/50 uppercase tracking-wider block">
                    Core Deliverables:
                  </span>
                  {tier.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-sans text-slate-dark/85">
                      <Check className="w-3.5 h-3.5 text-success-green flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 mt-auto">
                <Button
                  variant={tier.popular ? "accent" : "primary"}
                  size="sm"
                  className="w-full text-xs font-bold py-2.5"
                  onClick={() => alert(`Selected plan: ${tier.name}`)}
                >
                  Choose {tier.category}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Comparison Table */}
        <div className="bg-brand-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="p-6 bg-primary-blue text-brand-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold font-serif text-brand-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent-gold" />
                Detailed Service Matrix Comparison
              </h3>
              <p className="text-xs sm:text-sm text-brand-white/80 font-sans mt-0.5">
                Understand the specific verification, turnaround SLAs, and deliverables per domain.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-slate-light border-b border-gray-200 text-slate-dark uppercase font-bold text-[11px] tracking-wider">
                <tr>
                  <th className="py-4 px-6">Engagement Attribute</th>
                  <th className="py-4 px-6 text-primary-blue">Legal Advisory</th>
                  <th className="py-4 px-6 text-primary-blue">Tax & GST</th>
                  <th className="py-4 px-6 text-primary-blue">Startup Bundle</th>
                  <th className="py-4 px-6 text-primary-blue">Virtual CFO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-light/40 transition-colors">
                    <td className="py-3.5 px-6 font-bold text-slate-dark">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-6 text-slate-dark/80">{row.legal}</td>
                    <td className="py-3.5 px-6 text-slate-dark/80">{row.tax}</td>
                    <td className="py-3.5 px-6 text-slate-dark/80">{row.startup}</td>
                    <td className="py-3.5 px-6 text-slate-dark/80 font-medium text-primary-blue">{row.cfo}</td>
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
