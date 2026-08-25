"use client";

import React from "react";
import { motion } from "framer-motion";
import StatCard from "../StatCard";
import { STATS } from "@/utils/constants";
import { Award, Landmark, Users, Scale, Clock } from "lucide-react";

export default function StatsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section className="py-24 bg-slate-dark text-brand-white relative overflow-hidden border-t border-gray-800">
      {/* Decorative Dua Associates Ambient Glow */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-primary-crimson/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-accent-gold/15 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Custom Section Heading for Dark Background */}
        <div className="flex flex-col mb-16 text-center items-center">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-gold mb-3 font-sans">
            Institutional Track Record
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-brand-white tracking-tight">
            Nationwide Reach & Legal Excellence
          </h2>
          <p className="mt-4 text-base sm:text-lg text-brand-white/75 font-sans max-w-2xl leading-relaxed">
            Delivering counsel across 25+ High Courts, NCLT Benches, and arbitral forums across India.
          </p>
          <div className="h-0.5 w-16 bg-accent-gold mt-6 rounded" />
        </div>

        {/* 5-Column Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
        >
          {STATS.map((stat) => (
            <motion.div key={stat.label} variants={itemVariants}>
              <StatCard
                value={stat.value}
                label={stat.label}
                suffix={stat.suffix}
                iconName={stat.icon}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
