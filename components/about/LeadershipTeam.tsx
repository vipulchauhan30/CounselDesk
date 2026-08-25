"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { LEADERSHIP_TEAM } from "@/utils/aboutData";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { GraduationCap, Briefcase, Award } from "lucide-react";

export default function LeadershipTeam() {
  return (
    <section id="leadership-team" className="py-20 bg-slate-light border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Guided by Veteran Practitioners"
          subtitle="Our executive team combines decades of Supreme Court litigation, Big 4 financial auditing, and high-growth technology leadership."
        />

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {LEADERSHIP_TEAM.map((member) => (
            <motion.div
              key={member.id}
              whileHover={{ y: -6, boxShadow: "0 18px 36px -4px rgba(30, 58, 138, 0.1)" }}
              className="bg-brand-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm flex flex-col justify-between transition-all duration-300 group"
            >
              <div>
                {/* Photo container */}
                <div className="relative h-64 w-full overflow-hidden bg-slate-200">
                  <Image
                    src={getUnsplashUrl(member.image, 400, 500)}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-dark/80 via-transparent to-transparent opacity-60" />
                  
                  {/* Experience Badge */}
                  <div className="absolute bottom-3 left-3 bg-primary-blue/90 backdrop-blur-sm text-brand-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-brand-white/20">
                    {member.experience}
                  </div>
                </div>

                {/* Profile info */}
                <div className="p-6">
                  <h3 className="text-lg font-bold font-serif text-primary-blue mb-1 group-hover:text-yellow-600 transition-colors">
                    {member.name}
                  </h3>
                  
                  <p className="text-xs font-bold text-accent-gold uppercase tracking-wider font-sans mb-3">
                    {member.role}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-slate-dark/70 font-sans mb-4 pb-3 border-b border-gray-100">
                    <GraduationCap className="w-3.5 h-3.5 text-primary-blue flex-shrink-0" />
                    <span className="truncate">{member.qualification}</span>
                  </div>

                  <p className="text-xs font-sans text-slate-dark/75 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Verified Ribbon Footer */}
              <div className="px-6 py-3 bg-slate-light/60 border-t border-gray-100 flex items-center justify-between text-[11px] font-sans font-bold text-primary-blue">
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-accent-gold" />
                  Verified Counsel
                </span>
                <span className="text-accent-gold text-xs">★★★★★</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
