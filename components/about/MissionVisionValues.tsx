"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { MISSION_VISION, COMPANY_VALUES } from "@/utils/aboutData";
import { Target, Compass, Scale, ShieldCheck, Lock, Zap } from "lucide-react";

export default function MissionVisionValues() {
  const getValueIcon = (iconName: string) => {
    switch (iconName) {
      case "Scale":
        return <Scale className="w-6 h-6 text-accent-gold" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-accent-gold" />;
      case "Lock":
        return <Lock className="w-6 h-6 text-accent-gold" />;
      case "Zap":
        return <Zap className="w-6 h-6 text-accent-gold" />;
      default:
        return <Scale className="w-6 h-6 text-accent-gold" />;
    }
  };

  return (
    <section id="our-mission" className="py-20 bg-brand-white border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Our Mission & Guiding Principles"
          subtitle="Redefining how individuals and businesses in India interact with legal and financial counsel."
        />

        {/* Mission & Vision Split Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Mission Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-gradient-to-br from-blue-50/70 to-white p-8 rounded-2xl border border-blue-100 shadow-sm relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-primary-blue flex items-center justify-center text-accent-gold mb-6 shadow-md">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-accent-gold uppercase tracking-wider font-sans block mb-1">
              Our Core Purpose
            </span>
            <h3 className="text-2xl font-bold font-serif text-primary-blue mb-4">
              Our Mission
            </h3>
            <p className="text-base text-slate-dark/80 font-sans leading-relaxed">
              {MISSION_VISION.mission}
            </p>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-gradient-to-br from-amber-50/50 to-white p-8 rounded-2xl border border-amber-100 shadow-sm relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-dark flex items-center justify-center text-accent-gold mb-6 shadow-md">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-accent-gold uppercase tracking-wider font-sans block mb-1">
              Where We Are Heading
            </span>
            <h3 className="text-2xl font-bold font-serif text-primary-blue mb-4">
              Our Vision
            </h3>
            <p className="text-base text-slate-dark/80 font-sans leading-relaxed">
              {MISSION_VISION.vision}
            </p>
          </motion.div>
        </div>

        {/* Company Values Grid */}
        <div className="mt-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold font-serif text-primary-blue">
              The 4 Pillars of CounselDesk
            </h3>
            <p className="text-sm text-slate-dark/70 font-sans mt-2">
              Every feature we build and every partner we verify is evaluated against these core principles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_VALUES.map((val) => (
              <motion.div
                key={val.id}
                whileHover={{ y: -5, boxShadow: "0 12px 24px -4px rgba(30, 58, 138, 0.08)" }}
                className="bg-slate-light/60 border border-gray-200 rounded-xl p-6 flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-brand-white border border-gray-200 flex items-center justify-center mb-4 shadow-sm">
                    {getValueIcon(val.icon)}
                  </div>
                  <h4 className="text-base font-bold font-serif text-primary-blue mb-2.5">
                    {val.title}
                  </h4>
                  <p className="text-xs font-sans text-slate-dark/75 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
