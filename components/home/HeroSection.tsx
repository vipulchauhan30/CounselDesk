"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../Button";
import { ArrowRight, Search } from "lucide-react";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 5 Exact Unsplash Court & Legal Images with Dynamically Synchronized Content
  const courtSlides = [
    {
      id: 0,
      image: "/images/hero/courtroom.jpg", // rLIZ_8LUKtY - Courtroom
      line1: "Expert Legal Guidance.",
      line2: "When It Matters Most.",
      subtitle: "Connect with experienced lawyers and legal professionals for trusted advice, consultation and representation.",
    },
    {
      id: 1,
      image: "/images/hero/gavel.jpg", // TdNLjGXVH3s - Judge Gavel
      line1: "Expert Advice.",
      line2: "Strong Representation.",
      subtitle: "Connect securely with experienced lawyers, chartered accountants, and business consultants for professional guidance tailored to your specific requirements.",
    },
    {
      id: 2,
      image: "/images/hero/lady-justice.jpg", // DZpc4UY8ZtY - Lady Justice
      line1: "Statutory Justice.",
      line2: "Unwavering Integrity.",
      subtitle: "Defend your legal rights with Bar Council verified counsels upholding constitutional mandates and Section 126 privileged confidentiality.",
    },
    {
      id: 3,
      image: "/images/hero/statue.jpg", // 9SKhDFnw4c4 - Legal Jurisprudence Statue
      line1: "Strategic Counsel.",
      line2: "Deep Precedent Insight.",
      subtitle: "Access authoritative legal opinions and corporate advisory formulated by master advocates with decades of judicial precedent mastery.",
    },
    {
      id: 4,
      image: "/images/hero/law-books.jpg", // NIJuEQw0RKg - Law Library Books
      line1: "Statutory Compliance.",
      line2: "Meticulous Legal Research.",
      subtitle: "Draft airtight agreements, navigate complex GST & direct taxation disputes, and safeguard corporate assets with senior legal and CA advisors.",
    },
  ];

  // Auto-advance background every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % courtSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [courtSlides.length]);

  return (
    <section
      id="hero-section"
      className="relative w-full min-h-[85vh] lg:min-h-[calc(100vh-3.5rem)] flex items-center justify-start overflow-hidden bg-slate-900 text-brand-white py-20 lg:py-28"
    >
      {/* Full-Screen Dynamic Court Images Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={courtSlides[currentSlide].image}
              alt={courtSlides[currentSlide].line1}
              fill
              priority
              className="object-cover object-center brightness-95 contrast-105"
            />
          </motion.div>
        </AnimatePresence>

        {/* Directional Gradient Overlay for Crystal Clear Left-Side Reading */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/55 to-slate-950/25 z-10" />
      </div>

      {/* Hero Left-Aligned Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full text-left flex flex-col items-start justify-center my-auto">
        
        {/* Dynamic Animated Content Synchronized with Active Slide */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-start text-left max-w-3xl"
          >
            {/* Main Headline with Italic Gold Serif */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal font-serif leading-[1.12] tracking-tight text-white mb-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              {courtSlides[currentSlide].line1}<br />
              <span className="text-accent-gold font-normal italic font-serif text-glow-gold drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                {courtSlides[currentSlide].line2}
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-base sm:text-lg lg:text-xl text-white/95 font-sans mb-8 leading-relaxed max-w-2xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {courtSlides[currentSlide].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-start justify-start mb-8">
          <Link href="/professionals" className="w-full sm:w-auto">
            <Button
              variant="accent"
              size="lg"
              className="w-full sm:w-auto font-bold text-sm px-8 py-4 shadow-2xl shadow-accent-gold/30 hover:shadow-accent-gold/50 cursor-pointer"
              icon={<ArrowRight className="w-5 h-5" />}
            >
              Book a Consultation
            </Button>
          </Link>
          <Link href="/professionals" className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto !text-white !border-white/80 hover:!bg-white/20 hover:!border-white font-bold text-sm px-8 py-4 backdrop-blur-md shadow-xl cursor-pointer"
              icon={<Search className="w-4 h-4 text-accent-gold" />}
            >
              Explore Lawyers
            </Button>
          </Link>
        </div>

        {/* Background Indicator Dots with Slide Switcher (5 Dots) */}
        <div className="flex items-center justify-start gap-2 z-30">
          {courtSlides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentSlide === index
                  ? "w-8 bg-accent-gold shadow-lg"
                  : "w-2 bg-white/50 hover:bg-white/90"
              }`}
              aria-label={`Switch to court slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
