"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { WHY_CHOOSE_US } from "@/utils/constants";
import { ShieldCheck, CalendarRange, CreditCard, HeartHandshake, Lock, PhoneCall } from "lucide-react";

export default function WhySection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "ShieldCheck":
        return <ShieldCheck className="w-7 h-7 text-accent-gold" />;
      case "CalendarCheck":
        return <CalendarRange className="w-7 h-7 text-accent-gold" />;
      case "CreditCard":
        return <CreditCard className="w-7 h-7 text-accent-gold" />;
      case "Users":
        return <HeartHandshake className="w-7 h-7 text-accent-gold" />;
      case "Lock":
        return <Lock className="w-7 h-7 text-accent-gold" />;
      case "PhoneCall":
        return <PhoneCall className="w-7 h-7 text-accent-gold" />;
      default:
        return <ShieldCheck className="w-7 h-7 text-accent-gold" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  return (
    <section id="why-section" className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Institutional Standards & Ethics"
          subtitle="Delivering the integrity, responsiveness, and statutory privilege expected from India's most distinguished legal chambers."
        />

        {/* 6 Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {WHY_CHOOSE_US.map((feat) => (
            <motion.div
              key={feat.title}
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: "0 15px 30px -5px rgba(11, 21, 40, 0.08)" }}
              className="p-7 bg-slate-light border border-gray-200/90 rounded-xl hover:border-accent-gold transition-all duration-300 flex flex-col sm:flex-row gap-5 shadow-sm"
            >
              {/* Animated Icon Container */}
              <div className="flex-shrink-0 w-14 h-14 bg-primary-blue rounded-xl flex items-center justify-center shadow-md">
                {getIcon(feat.icon)}
              </div>

              <div>
                <h3 className="text-lg font-bold font-serif text-primary-blue mb-2.5">
                  {feat.title}
                </h3>
                <p className="text-sm font-sans text-slate-dark/75 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
