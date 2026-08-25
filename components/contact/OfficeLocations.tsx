"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { OFFICE_LOCATIONS } from "@/utils/contactData";
import { MapPin, Phone, Mail, Clock, ExternalLink, Building2 } from "lucide-react";

export default function OfficeLocations() {
  return (
    <section id="office-locations" className="py-20 bg-slate-light border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Our Physical Offices & Chambers"
          subtitle="While 90% of consultations are conducted virtually for speed, our physical chambers are open for in-person hearings, document signing, and arbitration."
        />

        {/* Office Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {OFFICE_LOCATIONS.map((office) => (
            <motion.div
              key={office.id}
              whileHover={{ y: -6, boxShadow: "0 18px 36px -4px rgba(30, 58, 138, 0.1)" }}
              className="bg-brand-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm flex flex-col justify-between transition-all duration-300 group"
            >
              <div>
                {/* Header Strip */}
                <div className="p-6 bg-primary-blue text-brand-white">
                  <span className="text-[10px] font-bold text-accent-gold uppercase tracking-wider font-sans block mb-1">
                    {office.type}
                  </span>
                  <h3 className="text-xl font-bold font-serif text-brand-white">
                    {office.city}
                  </h3>
                  <p className="text-xs text-brand-white/80 font-sans mt-1">
                    {office.title}
                  </p>
                </div>

                {/* Details Body */}
                <div className="p-6 space-y-4 text-xs font-sans text-slate-dark/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-accent-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-dark leading-relaxed">
                        {office.address}
                      </p>
                      <p className="text-[11px] text-slate-dark/60 mt-0.5">
                        {office.landmark}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-accent-gold flex-shrink-0" />
                    <a
                      href={`tel:${office.phone.replace(/[^0-9+]/g, "")}`}
                      className="hover:text-primary-blue hover:underline font-semibold"
                    >
                      {office.phone}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-accent-gold flex-shrink-0" />
                    <a
                      href={`mailto:${office.email}`}
                      className="hover:text-primary-blue hover:underline"
                    >
                      {office.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-accent-gold flex-shrink-0" />
                    <span>{office.hours}</span>
                  </div>
                </div>
              </div>

              {/* Action Button Footer */}
              <div className="p-6 pt-0 mt-auto">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(office.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg border border-gray-200 text-xs font-bold text-primary-blue hover:bg-primary-blue hover:text-brand-white transition-colors"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
