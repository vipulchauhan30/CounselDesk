"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "../Button";
import { ArrowRight, UserPlus, Calendar, ShieldCheck, Briefcase } from "lucide-react";

export default function JoinCommunityCTA() {
  return (
    <section className="py-20 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: For Clients */}
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-gradient-to-br from-primary-blue to-blue-950 text-brand-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-xl border border-blue-800"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-brand-white/10 flex items-center justify-center text-accent-gold mb-6 border border-brand-white/15">
                <Calendar className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-accent-gold uppercase tracking-wider font-sans block mb-1">
                For Individuals & Businesses
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-brand-white mb-3">
                Need Immediate Consultation?
              </h3>
              <p className="text-sm text-brand-white/80 font-sans leading-relaxed mb-8">
                Connect directly with top-tier Advocates, Chartered Accountants, and Corporate Advisors for personalized, confidential counsel.
              </p>
            </div>

            <div className="pt-2">
              <a href="/services">
                <Button
                  variant="accent"
                  size="md"
                  className="w-full sm:w-auto font-bold"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Explore All Services & Book
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Card 2: For Advocates & CAs */}
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-slate-light text-slate-dark rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-md border border-gray-200"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-primary-blue flex items-center justify-center text-accent-gold mb-6 shadow">
                <Briefcase className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-primary-blue uppercase tracking-wider font-sans block mb-1">
                For Practicing Professionals
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-primary-blue mb-3">
                Join as an Expert Partner
              </h3>
              <p className="text-sm text-slate-dark/75 font-sans leading-relaxed mb-8">
                Are you an enrolled advocate or practicing Chartered Accountant? Expand your digital client practice with verified consultations.
              </p>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto font-bold"
                icon={<UserPlus className="w-4 h-4 text-accent-gold" />}
                onClick={() => alert("Launching Partner Registration Flow...")}
              >
                Register as a Professional
              </Button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
