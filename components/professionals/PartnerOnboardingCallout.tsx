"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "../Button";
import { Briefcase, ShieldCheck, UserCheck, ArrowRight, Award } from "lucide-react";

export default function PartnerOnboardingCallout() {
  return (
    <section className="py-16 bg-brand-white border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-primary-blue via-blue-900 to-slate-dark text-brand-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden border border-blue-800 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Subtle gold radial background glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.15),transparent_60%)] pointer-events-none" />

          <div className="max-w-2xl text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-brand-white mb-3">
              Expand Your Legal & Financial Advisory Practice
            </h3>

            <p className="text-sm font-sans text-brand-white/80 leading-relaxed">
              Join India's most trusted consultation network. Gain pre-qualified client briefs, guaranteed consultation fees, and zero administrative hassles.
            </p>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            <Button
              variant="accent"
              size="lg"
              className="w-full md:w-auto font-bold justify-center"
              icon={<ArrowRight className="w-4 h-4" />}
              onClick={() => alert("Launching Partner Application Form...")}
            >
              Apply as an Expert Partner
            </Button>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
