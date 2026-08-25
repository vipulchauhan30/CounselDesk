"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "../Button";
import { ArrowRight, Phone, ShieldCheck, UserCheck } from "lucide-react";

export default function ServicesCTA() {
  return (
    <section className="py-20 bg-slate-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary-blue via-blue-900 to-slate-dark text-brand-white rounded-3xl p-8 sm:p-14 text-center shadow-2xl relative overflow-hidden border border-blue-800"
        >
          {/* Subtle gold radial background glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.15),transparent_60%)] pointer-events-none" />

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-brand-white mb-4">
            Ready to Hire a <span className="text-accent-gold text-glow-gold">Verified Professional</span>?
          </h2>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-brand-white/80 font-sans max-w-2xl mx-auto mb-10 leading-relaxed">
            Tell us about your requirements today. We will match you with specialized Advocates, Chartered Accountants, or Corporate Consultants within hours.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="accent"
              size="lg"
              className="w-full sm:w-auto font-bold"
              icon={<ArrowRight className="w-5 h-5" />}
              onClick={() => alert("Launching Consultation Booking Flow...")}
            >
              Book an Immediate Consultation
            </Button>
            
            <a
              href="tel:18005559876"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md border border-brand-white/40 hover:bg-brand-white/10 text-brand-white font-semibold text-base transition-colors"
            >
              <Phone className="w-4 h-4 text-accent-gold" />
              <span>Call Helpline: 1800 555 9876</span>
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 pt-6 border-t border-brand-white/10 text-xs text-brand-white/60 font-sans">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-accent-gold" />
              <span>Flat Fee Guarantee</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-accent-gold" />
              <span>Strict NDA & Data Encryption</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-accent-gold" />
              <span>Instant Invoice for Business Expense</span>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
