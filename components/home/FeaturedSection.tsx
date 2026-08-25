"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import ProfessionalCard from "../ProfessionalCard";
import { FEATURED_PROFESSIONALS } from "@/utils/constants";

export default function FeaturedSection() {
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
    hidden: { opacity: 0, y: 35 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="professionals-section" className="py-20 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Meet Our Top Professionals"
          subtitle="Consult with vetted, top-rated Advocates, Chartered Accountants, and Corporate Advisors with outstanding client track records."
        />

        {/* 2-Column Responsive Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {FEATURED_PROFESSIONALS.map((prof) => (
            <motion.div key={prof.id} variants={itemVariants}>
              <ProfessionalCard
                name={prof.name}
                type={prof.type}
                image={prof.image}
                qualification={prof.qualification}
                experience={prof.experience}
                practiceAreas={prof.practiceAreas}
                location={prof.location}
                fee={prof.fee}
                rating={prof.rating}
                consultationModes={prof.consultationModes}
                onViewProfile={() => alert(`Viewing Profile of ${prof.name}`)}
                onBook={() => alert(`Booking consultation with ${prof.name}`)}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
