"use client";

import React from "react";
import { motion } from "framer-motion";
import { ServiceCategory } from "@/utils/servicesData";
import { CheckCircle2, Clock, ArrowRight, ShieldCheck, Scale, Calculator, TrendingUp, FileSpreadsheet, BadgeCheck, Sparkles } from "lucide-react";
import Button from "../Button";

interface ServiceCategorySectionProps {
  category: ServiceCategory;
  isAlternateBg?: boolean;
}

export default function ServiceCategorySection({
  category,
  isAlternateBg = false,
}: ServiceCategorySectionProps) {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Scale":
        return <Scale className="w-6 h-6 text-accent-gold" />;
      case "Calculator":
        return <Calculator className="w-6 h-6 text-accent-gold" />;
      case "TrendingUp":
        return <TrendingUp className="w-6 h-6 text-accent-gold" />;
      case "FileSpreadsheet":
        return <FileSpreadsheet className="w-6 h-6 text-accent-gold" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-accent-gold" />;
      case "BadgeCheck":
        return <BadgeCheck className="w-6 h-6 text-accent-gold" />;
      default:
        return <Sparkles className="w-6 h-6 text-accent-gold" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
  };

  return (
    <section
      id={category.slug}
      className={`py-20 border-b border-gray-200 scroll-mt-24 ${
        isAlternateBg ? "bg-slate-light" : "bg-brand-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-gray-200/80">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                {getCategoryIcon(category.icon)}
              </div>
              <span className="text-xs font-bold text-accent-gold uppercase tracking-wider font-sans">
                {category.tagline}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-primary-blue tracking-tight">
              {category.title}
            </h2>

            <p className="mt-3 text-base text-slate-dark/75 font-sans leading-relaxed">
              {category.description}
            </p>
          </div>

          <div className="flex-shrink-0">
            <a href="#pricing-overview">
              <Button variant="outline" size="sm" className="text-xs font-semibold">
                Compare All Pricing
              </Button>
            </a>
          </div>
        </div>

        {/* Sub-Services Responsive Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {category.subServices.map((sub) => (
            <motion.div
              key={sub.id}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 16px 32px -4px rgba(30, 58, 138, 0.08)" }}
              className="bg-brand-white border border-gray-200 rounded-xl p-6 flex flex-col justify-between h-full relative group transition-all duration-300 hover:border-accent-gold/60 shadow-sm"
            >
              {/* Popular Badge */}
              {sub.popular && (
                <div className="absolute -top-3 right-6 bg-accent-gold text-primary-blue text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
                  Most Requested
                </div>
              )}

              <div>
                {/* Title & Description */}
                <h3 className="text-lg font-bold font-serif text-primary-blue mb-2.5 group-hover:text-yellow-600 transition-colors">
                  {sub.name}
                </h3>
                <p className="text-sm font-sans text-slate-dark/75 leading-relaxed mb-5">
                  {sub.description}
                </p>

                {/* Deliverables checklist */}
                <div className="space-y-2 mb-6 pt-4 border-t border-gray-100">
                  <span className="text-[11px] font-bold text-slate-dark/50 uppercase tracking-wider block">
                    What's Included:
                  </span>
                  {sub.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-sans text-slate-dark/85">
                      <CheckCircle2 className="w-3.5 h-3.5 text-success-green flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: SLA, Price & CTA */}
              <div className="pt-4 border-t border-gray-100 mt-auto">
                <div className="flex items-center justify-between text-xs text-slate-dark/60 mb-3">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-accent-gold" />
                    <span>Est. {sub.turnaround}</span>
                  </div>
                  <span className="font-bold text-primary-blue text-sm">
                    {sub.priceRange}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs py-2"
                    onClick={() => alert(`Inquiring about: ${sub.name}`)}
                  >
                    Details
                  </Button>
                  <Button
                    variant="accent"
                    size="sm"
                    className="w-full text-xs py-2 font-bold"
                    icon={<ArrowRight className="w-3.5 h-3.5" />}
                    onClick={() => alert(`Booking consultation for: ${sub.name}`)}
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
