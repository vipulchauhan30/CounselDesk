"use client";

import React from "react";
import { motion } from "framer-motion";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { CONTACT_METHODS } from "@/utils/contactData";
import { Phone, MessageSquare, Mail, ShieldCheck, Sparkles, Clock, ArrowRight } from "lucide-react";

export default function ContactHero() {
  const heroBg = getUnsplashUrl("photo-1497366216548-37526070297c", 1920, 900);

  const getMethodIcon = (iconName: string) => {
    switch (iconName) {
      case "Phone":
        return <Phone className="w-5 h-5 text-accent-gold" />;
      case "MessageSquare":
        return <MessageSquare className="w-5 h-5 text-accent-gold" />;
      case "Mail":
        return <Mail className="w-5 h-5 text-accent-gold" />;
      default:
        return <Phone className="w-5 h-5 text-accent-gold" />;
    }
  };

  return (
    <section className="relative bg-slate-dark text-brand-white pt-24 pb-16 overflow-hidden border-b border-blue-900/40">
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url('${heroBg}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-dark/95 via-slate-dark/90 to-slate-dark z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight mb-6"
        >
          Connect With Our <span className="text-accent-gold text-glow-gold">Advisory Desk</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-brand-white/80 font-sans max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Whether you require emergency litigation counsel, tax assessment defense, or startup corporate structuring, our team is available 24/7.
        </motion.p>

        {/* Direct Contact Channels Grid */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left"
        >
          {CONTACT_METHODS.map((method) => (
            <a
              key={method.id}
              href={method.link}
              className="bg-brand-white/10 backdrop-blur-md border border-brand-white/15 rounded-2xl p-6 hover:bg-brand-white/15 hover:border-accent-gold transition-all duration-300 flex flex-col justify-between group shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-white/10 flex items-center justify-center border border-brand-white/10">
                    {getMethodIcon(method.icon)}
                  </div>
                </div>

                <h3 className="text-base font-bold font-serif text-brand-white mb-2 group-hover:text-accent-gold transition-colors">
                  {method.title}
                </h3>
                
                <p className="text-xs text-brand-white/70 font-sans leading-relaxed mb-6">
                  {method.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-brand-white/10 flex items-center justify-between text-sm font-bold text-accent-gold">
                <span>{method.actionText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </motion.div>

        {/* Security & Confidentiality Bar */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-brand-white/10 text-xs sm:text-sm text-brand-white/70 font-sans">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-accent-gold" />
            <span className="font-semibold text-brand-white">Client-Advocate Privilege Protected</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-accent-gold" />
            <span className="font-semibold text-brand-white">Guaranteed Response SLA</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-accent-gold" />
            <span className="font-semibold text-brand-white">256-Bit Encrypted Communications</span>
          </div>
        </div>
      </div>
    </section>
  );
}
