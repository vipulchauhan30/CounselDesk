"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "../SectionHeading";
import ServiceCard from "../ServiceCard";
import {
  Scale,
  FileCheck,
  Calculator,
  TrendingUp,
  ShieldCheck,
  Gavel,
  Landmark,
  Building2,
  Briefcase,
} from "lucide-react";

interface PracticeItem {
  id: string;
  category: "all" | "corporate" | "litigation" | "tax" | "banking";
  categoryLabel: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  price: string;
}

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const tabs = [
    { id: "all", label: "All Practice Areas" },
    { id: "corporate", label: "Corporate & M&A" },
    { id: "litigation", label: "Dispute & Arbitration" },
    { id: "tax", label: "Taxation & Regulatory" },
    { id: "banking", label: "Banking & Real Estate" },
  ];

  const practiceItems: PracticeItem[] = [
    {
      id: "p1",
      category: "corporate",
      categoryLabel: "Corporate Law",
      title: "Mergers, Acquisitions & Joint Ventures",
      description:
        "Comprehensive deal structuring, cross-border investment advisory, shareholder agreements, and FDI regulatory filings under FEMA.",
      icon: <Briefcase className="w-6 h-6" />,
      price: "₹2,500 / Session",
    },
    {
      id: "p2",
      category: "litigation",
      categoryLabel: "Dispute Resolution",
      title: "Commercial Arbitration & High Court Litigation",
      description:
        "Senior counsel representation across High Courts, NCLT, and arbitral tribunals under the Arbitration and Conciliation Act.",
      icon: <Gavel className="w-6 h-6" />,
      price: "₹3,000 / Session",
    },
    {
      id: "p3",
      category: "tax",
      categoryLabel: "Direct & Indirect Tax",
      title: "GST Assessment & ITAT Appeal Representation",
      description:
        "Advisory on complex GST classification notices, show-cause defenses, corporate tax structuring, and appellate tribunal petitions.",
      icon: <Calculator className="w-6 h-6" />,
      price: "₹1,800 / Session",
    },
    {
      id: "p4",
      category: "banking",
      categoryLabel: "Banking & Finance",
      title: "Insolvency, IBC & Project Debt Structuring",
      description:
        "Legal advisory for lenders and corporate debtors in NCLT proceedings under IBC 2016, syndicated loan documentation, and securitization.",
      icon: <Landmark className="w-6 h-6" />,
      price: "₹2,200 / Session",
    },
    {
      id: "p5",
      category: "banking",
      categoryLabel: "Real Estate & Infrastructure",
      title: "RERA Due Diligence & Property Title Vetting",
      description:
        "30-year property title scrutiny, builder-buyer dispute resolution under RERA, joint development agreements, and land acquisition legal audits.",
      icon: <Building2 className="w-6 h-6" />,
      price: "₹1,500 / Session",
    },
    {
      id: "p6",
      category: "litigation",
      categoryLabel: "Criminal & White Collar",
      title: "Economic Offenses & White-Collar Defense",
      description:
        "Strategic defense before Special Courts, ED (PMLA), CBI, SFIO inquiries, and anticipatory bail petitions before High Courts.",
      icon: <Scale className="w-6 h-6" />,
      price: "₹3,500 / Session",
    },
  ];

  const filteredItems =
    activeTab === "all"
      ? practiceItems
      : practiceItems.filter((item) => item.category === activeTab);

  return (
    <section id="services-section" className="py-24 bg-slate-light border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Practice Areas & Legal Solutions"
          subtitle="Delivering strategic counsel across corporate, commercial dispute, taxation, and financial regulatory domains across India."
        />

        {/* Dua Associates Style Practice Area Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-14">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold font-sans transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "text-brand-white bg-primary-blue shadow-md"
                    : "text-slate-dark/70 bg-brand-white hover:text-primary-blue hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="activePracticeTab"
                    className="absolute inset-0 rounded-full border-2 border-accent-gold pointer-events-none"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Practice Area Cards Grid with AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="h-full"
              >
                <ServiceCard
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  price={item.price}
                  category={item.categoryLabel}
                  link="/professionals"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
