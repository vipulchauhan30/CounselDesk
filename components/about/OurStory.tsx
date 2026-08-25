"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { CheckCircle2, Quote } from "lucide-react";

export default function OurStory() {
  const storyImage = getUnsplashUrl("photo-1505664194779-8beaceb93744", 800, 900); // Law library and legal chamber consultation

  return (
    <section id="our-story" className="py-20 bg-slate-light border-b border-gray-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story Content */}
          <div className="lg:col-span-7">
            <span className="text-xs font-bold text-accent-gold uppercase tracking-wider font-sans block mb-2">
              Our Genesis
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-primary-blue mb-6 tracking-tight">
              Bridging the Trust Deficit in Indian Professional Services
            </h2>

            <div className="space-y-4 text-base font-sans text-slate-dark/80 leading-relaxed mb-8">
              <p>
                In 2021, our founders—a senior Supreme Court advocate and a veteran Chartered Accountant—observed a persistent dilemma in India: while millions of citizens and startups urgently needed legal guidance or tax planning, finding a trustworthy, responsive expert was almost impossible without influential personal references.
              </p>
              <p>
                Those who did find counsel were often blindsided by opaque billing structures, missed deadlines, or consultations conducted by junior assistants rather than domain specialists.
              </p>
              <p>
                <strong>CounselDesk was founded with a singular conviction:</strong> high-stakes legal defense, corporate accounting, and regulatory compliance should be as transparent, dignified, and straightforward as booking a world-class flight.
              </p>
            </div>

            {/* Key takeaways bullet points */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-success-green flex-shrink-0 mt-0.5" />
                <span className="text-sm font-sans text-slate-dark/90 font-medium">
                  Direct engagement with vetted Bar Council & ICAI registered seniors.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-success-green flex-shrink-0 mt-0.5" />
                <span className="text-sm font-sans text-slate-dark/90 font-medium">
                  Zero hidden fees: fixed upfront quotes for every standard advisory procedure.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-success-green flex-shrink-0 mt-0.5" />
                <span className="text-sm font-sans text-slate-dark/90 font-medium">
                  Digital-first convenience with in-person litigation capabilities across 25 High Courts.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Image with Floating Quote */}
          <div className="lg:col-span-5 relative">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative h-[460px] w-full rounded-2xl overflow-hidden shadow-2xl border border-gray-200"
            >
              <Image
                src={storyImage}
                alt="CounselDesk founding meeting"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-dark/80 via-transparent to-transparent" />
            </motion.div>

            {/* Floating Quote Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="absolute -bottom-6 -left-4 sm:-left-6 bg-brand-white border border-gray-200 p-5 rounded-xl shadow-xl max-w-xs"
            >
              <div className="flex items-center gap-2 mb-2 text-accent-gold">
                <Quote className="w-5 h-5 fill-current" />
                <span className="text-xs font-bold font-sans uppercase tracking-wider text-primary-blue">
                  Our Founding Creed
                </span>
              </div>
              <p className="text-xs italic font-serif text-slate-dark leading-relaxed">
                "Justice and financial clarity should never be a privilege reserved only for those with deep connections."
              </p>
              <p className="text-[10px] font-sans font-bold text-slate-dark/50 mt-2">
                — Founding Board, CounselDesk
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
