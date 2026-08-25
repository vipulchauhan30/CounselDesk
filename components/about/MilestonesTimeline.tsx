"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { TIMELINE_MILESTONES } from "@/utils/aboutData";
import { Award, CheckCircle2 } from "lucide-react";

export default function MilestonesTimeline() {
  return (
    <section id="key-milestones" className="py-20 bg-brand-white border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <SectionHeading
          title="Our Journey & Key Milestones"
          subtitle="From a humble idea in New Delhi to empowering over 50,000+ clients across 45+ cities nationwide."
        />

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto mt-12">
          {/* Vertical central connector line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary-blue via-accent-gold to-blue-900 transform -translate-x-1/2 hidden sm:block" />
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-accent-gold/40 sm:hidden" />

          <div className="space-y-10 sm:space-y-12">
            {TIMELINE_MILESTONES.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  } relative gap-6 sm:gap-0`}
                >
                  {/* Content Card */}
                  <div className="w-full sm:w-[45%] pl-12 sm:pl-0">
                    <div
                      className={`bg-slate-light p-6 rounded-2xl border border-gray-200 shadow-sm hover:border-accent-gold hover:shadow-md transition-all duration-300 ${
                        isEven ? "sm:text-left" : "sm:text-right"
                      }`}
                    >
                      <div className={`flex items-center gap-2 mb-2 ${isEven ? "sm:justify-start" : "sm:justify-end"}`}>
                        <span className="text-xs font-bold text-accent-gold bg-accent-gold/15 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-sans">
                          {item.year} • {item.quarter}
                        </span>
                        {item.metric && (
                          <span className="text-[11px] font-bold text-primary-blue bg-blue-100/70 px-2 py-0.5 rounded-md font-sans">
                            {item.metric}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-bold font-serif text-primary-blue mb-2">
                        {item.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm font-sans text-slate-dark/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Node Icon */}
                  <div className="absolute left-6 sm:left-1/2 transform -translate-x-1/2 top-4 w-9 h-9 rounded-full bg-primary-blue border-4 border-brand-white text-accent-gold flex items-center justify-center shadow-lg z-10">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>

                  {/* Empty spacer on the other side for desktop grid balance */}
                  <div className="hidden sm:block sm:w-[45%]" />
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
