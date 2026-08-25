"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeading from "../SectionHeading";
import { PRACTICE_AREAS } from "@/utils/constants";
import { ArrowRight, Star } from "lucide-react";

export default function PracticeAreasSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  };

  return (
    <section id="practice-areas-section" className="py-20 bg-slate-light border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Explore Practice Areas"
          subtitle="Select an area of expertise that matches your specific legal or financial advisory requirement."
        />

        {/* Practice Areas Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {PRACTICE_AREAS.map((area) => (
            <motion.div
              key={area.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="bg-brand-white p-5 rounded-lg border border-gray-200 hover:border-accent-gold transition-colors duration-300 flex items-center justify-between cursor-pointer group shadow-sm"
              onClick={() => alert(`Navigating to ${area.name}`)}
            >
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-accent-gold" />
                <span className="font-bold text-sm text-primary-blue font-sans group-hover:text-yellow-600 transition-colors">
                  {area.name}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-primary-blue/30 group-hover:text-accent-gold group-hover:translate-x-1 transition-all duration-300" />
            </motion.div>
          ))}
        </motion.div>

        {/* View All Footer Link */}
        <div className="text-center mt-12">
          <Link
            href="#search-section"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary-blue hover:text-accent-gold transition-colors group"
          >
            <span>View All Practice Areas</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}
