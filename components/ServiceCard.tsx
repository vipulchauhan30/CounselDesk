"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  price?: string;
  category?: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
  link,
  price,
  category,
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 20px 40px -10px rgba(11, 21, 40, 0.12)" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative bg-brand-white border border-gray-200/90 rounded-xl p-7 flex flex-col h-full hover:border-accent-gold transition-all duration-300 shadow-sm overflow-hidden"
    >
      {/* Top subtle prestige accent border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-blue via-accent-gold to-primary-crimson opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Top Meta: Icon + Category Badge */}
      <div className="flex items-center justify-between mb-5">
        <div className="w-12 h-12 rounded-xl bg-slate-50 text-primary-blue flex items-center justify-center border border-gray-200 group-hover:bg-primary-blue group-hover:text-accent-gold transition-colors duration-300">
          {icon}
        </div>
        {category && (
          <span className="text-[11px] font-bold font-sans text-primary-crimson bg-red-50 border border-red-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
            {category}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold font-serif text-primary-blue group-hover:text-primary-crimson transition-colors duration-200 mb-3 leading-snug">
        {title}
      </h3>
      
      {/* Description */}
      <p className="text-sm font-sans text-slate-dark/75 leading-relaxed mb-6 flex-grow">
        {description}
      </p>

      {/* Footer / Price & Action */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
        {price ? (
          <div className="leading-none">
            <span className="text-[10px] text-gray-500 font-sans block uppercase tracking-wider mb-1">
              Flat Fee
            </span>
            <span className="text-base font-bold font-serif text-primary-blue">
              {price}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1 text-[11px] text-gray-500 font-sans">
            <ShieldCheck className="w-3.5 h-3.5 text-success-green" />
            <span>Bar Accredited</span>
          </div>
        )}
        
        <Link
          href={link}
          className="inline-flex items-center text-xs font-bold font-sans text-primary-blue hover:text-accent-gold uppercase tracking-wider group/link transition-colors"
        >
          <span>Consult Counsel</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform duration-300 group-hover/link:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}
