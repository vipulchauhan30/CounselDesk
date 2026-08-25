"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { HOW_IT_WORKS } from "@/utils/constants";
import { ClipboardList, Search, CalendarCheck, MessageSquareCode, ArrowRight, ArrowDown } from "lucide-react";

export default function HowItWorksSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "ClipboardList":
        return <ClipboardList className="w-6 h-6 text-brand-white" />;
      case "SearchCode":
        return <Search className="w-6 h-6 text-brand-white" />;
      case "Calendar":
        return <CalendarCheck className="w-6 h-6 text-brand-white" />;
      case "MessageSquareText":
        return <MessageSquareCode className="w-6 h-6 text-brand-white" />;
      default:
        return <ClipboardList className="w-6 h-6 text-brand-white" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="how-it-works-section" className="py-20 bg-slate-light border-y border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="How CounselDesk Works"
          subtitle="Get certified legal or accounting solutions in four simple steps designed to respect your schedule."
        />

        {/* Steps Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 relative"
        >
          {HOW_IT_WORKS.map((step, idx) => (
            <React.Fragment key={step.number}>
              {/* Step Card */}
              <motion.div
                variants={itemVariants}
                className="flex-1 flex flex-col items-center text-center max-w-sm w-full group relative"
              >
                {/* Step Circle with Icon */}
                <div className="w-16 h-16 rounded-full bg-primary-blue flex items-center justify-center relative mb-6 shadow-md border-2 border-accent-gold group-hover:scale-105 transition-transform duration-300">
                  {getIcon(step.icon)}
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent-gold text-primary-blue text-xs font-bold flex items-center justify-center border border-brand-white">
                    {step.number}
                  </div>
                </div>

                {/* Step Content */}
                <h3 className="text-xl font-bold font-serif text-primary-blue mb-3">
                  {step.title}
                </h3>
                <p className="text-sm font-sans text-slate-dark/75 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </motion.div>

              {/* Connector line - Hide for last item */}
              {idx < HOW_IT_WORKS.length - 1 && (
                <>
                  {/* Desktop arrow connector */}
                  <div className="hidden lg:flex items-center justify-center h-16 text-accent-gold">
                    <ArrowRight className="w-6 h-6 animate-pulse" />
                  </div>
                  {/* Mobile arrow connector */}
                  <div className="lg:hidden flex items-center justify-center my-2 text-accent-gold">
                    <ArrowDown className="w-6 h-6 animate-pulse" />
                  </div>
                </>
              )}
            </React.Fragment>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
