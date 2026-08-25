"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle2, ShieldCheck } from "lucide-react";
import Button from "../Button";

export default function BlogNewsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-16 bg-slate-dark text-brand-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-blue/30 via-slate-dark to-primary-blue/20 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-xs font-bold font-sans uppercase tracking-wider text-accent-gold mb-2 block">
          Stay Ahead of Regulatory Changes
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-brand-white mb-4">
          Subscribe to the CounselDesk Legal & Tax Digest
        </h2>
        <p className="text-sm sm:text-base text-brand-white/75 font-sans max-w-xl mx-auto mb-8 leading-relaxed">
          Get weekly analyses on High Court & Supreme Court rulings, GST notifications, Budget amendments, and MCA circulars delivered to your inbox.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-success-green/20 border border-success-green/40 text-brand-white px-6 py-3.5 rounded-full text-sm font-sans"
          >
            <CheckCircle2 className="w-5 h-5 text-success-green" />
            <span>Thank you for subscribing! You will receive our next weekly briefing.</span>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto mb-4">
            <div className="relative w-full">
              <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your corporate or personal email..."
                className="w-full pl-11 pr-4 py-3 bg-brand-white/10 border border-brand-white/20 rounded-full text-brand-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-gold text-sm font-sans backdrop-blur-sm"
              />
            </div>
            <Button
              type="submit"
              variant="accent"
              size="md"
              className="w-full sm:w-auto font-bold text-xs px-6 py-3 shrink-0"
            >
              Subscribe
            </Button>
          </form>
        )}

        <div className="flex items-center justify-center gap-4 text-[11px] text-brand-white/50 font-sans mt-3">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-accent-gold" />
            Strictly Zero Spam Guarantee
          </span>
          <span>•</span>
          <span>Unsubscribe Anytime</span>
        </div>
      </div>
    </section>
  );
}
