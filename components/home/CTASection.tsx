"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Button from "../Button";
import { ArrowRight, HelpCircle } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 bg-brand-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary-blue to-blue-950 text-brand-white rounded-2xl p-8 md:p-14 text-center shadow-2xl relative overflow-hidden border border-blue-900"
        >
          {/* Decorative radial lighting */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.1),transparent_50%)] pointer-events-none" />

          {/* Heading Icon */}
          <div className="w-12 h-12 bg-accent-gold/20 text-accent-gold rounded-full flex items-center justify-center mx-auto mb-6 border border-accent-gold/30">
            <HelpCircle className="w-6 h-6" />
          </div>

          {/* Texts */}
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-white mb-4">
            Need Professional Guidance?
          </h2>
          
          <p className="text-base md:text-lg text-brand-white/80 font-sans max-w-2xl mx-auto mb-10 leading-relaxed">
            Tell us about your corporate registration, auditing, property valuation, or litigation requirement. We will match you directly with the right vetted expert.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="accent"
              size="lg"
              onClick={() => alert("Submitting an Enquiry... Form will load.")}
              icon={<ArrowRight className="w-5 h-5" />}
              className="w-full sm:w-auto"
            >
              Submit an Enquiry
            </Button>
            <Link href="/professionals" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto !text-white !border-white/80 hover:!bg-white/20 hover:!border-white font-bold backdrop-blur-sm shadow-lg cursor-pointer"
              >
                Browse Professionals
              </Button>
            </Link>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
