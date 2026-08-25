"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertCircle, Phone, MessageSquare, ShieldAlert, ArrowRight } from "lucide-react";
import Button from "../Button";

export default function EmergencyHelplineBanner() {
  return (
    <section className="py-16 bg-brand-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-red-950 via-slate-dark to-primary-blue rounded-3xl p-8 sm:p-12 text-brand-white shadow-xl relative overflow-hidden border border-red-900/40 flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          {/* Left info block */}
          <div className="max-w-2xl text-center lg:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-brand-white mb-3">
              Facing Urgent Police Summons, Bail, or Bank Freeze?
            </h3>

            <p className="text-sm font-sans text-brand-white/80 leading-relaxed">
              Do not panic. Our on-call panel of High Court and Supreme Court litigation advocates is mobilized 24/7 for emergency bail filings, quashing petitions, and statutory notice defense.
            </p>
          </div>

          {/* Right actions */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto lg:w-72 shrink-0">
            <a href="tel:18005559876" className="w-full">
              <Button
                variant="accent"
                size="md"
                className="w-full font-bold justify-center"
                icon={<Phone className="w-4 h-4 animate-bounce" />}
              >
                Call Emergency Desk
              </Button>
            </a>

            <a
              href="https://wa.me/919876543210?text=URGENT%20LEGAL%20ASSISTANCE%20REQUIRED"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-brand-white/10 hover:bg-brand-white/20 text-brand-white text-xs font-bold border border-brand-white/20 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-green-400" />
              <span>WhatsApp Priority Alert</span>
            </a>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
