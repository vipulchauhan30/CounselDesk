"use client";

import React from "react";
import { Award, ShieldAlert, BadgeCheck, Newspaper, Tv } from "lucide-react";

export default function MarqueeSection() {
  const partners = [
    { name: "DPIIT Certified Startup", icon: <BadgeCheck className="w-4 h-4 text-accent-gold" /> },
    { name: "MSME Registered", icon: <Award className="w-4 h-4 text-accent-gold" /> },
    { name: "Featured on Bar & Bench", icon: <Newspaper className="w-4 h-4 text-accent-gold" /> },
    { name: "IACC Corporate Member", icon: <BadgeCheck className="w-4 h-4 text-accent-gold" /> },
    { name: "As Seen in CXO Today", icon: <Tv className="w-4 h-4 text-accent-gold" /> },
    { name: "India News 24 Coverage", icon: <Newspaper className="w-4 h-4 text-accent-gold" /> },
    { name: "Business News Weekly", icon: <Tv className="w-4 h-4 text-accent-gold" /> },
  ];

  // Duplicate items to ensure seamless loop
  const listItems = [...partners, ...partners, ...partners];

  return (
    <section className="bg-brand-white border-y border-gray-200 py-6 overflow-hidden shadow-sm relative z-30">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-6">
        
        {/* Left fixed header widget */}
        <div className="bg-gradient-to-r from-primary-blue to-blue-900 px-6 py-2.5 rounded-lg flex items-center justify-center shrink-0 border border-blue-950 shadow">
          <h3 className="text-brand-white text-xs md:text-sm font-bold tracking-wider uppercase font-sans">
            Recognized & Vetted By
          </h3>
        </div>

        {/* Marquee Wrapper */}
        <div className="w-full overflow-hidden flex items-center relative py-1">
          {/* Fades on the edges for a premium look */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-brand-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-brand-white to-transparent z-10 pointer-events-none" />

          {/* Infinite scrolling animation track */}
          <div className="animate-marquee gap-10 flex items-center">
            {listItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 px-2">
                {item.icon}
                <span className="text-xs md:text-sm font-bold font-sans text-primary-blue/80 tracking-wide whitespace-nowrap">
                  {item.name}
                </span>
                <span className="text-accent-gold font-bold text-lg select-none ml-4">•</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
