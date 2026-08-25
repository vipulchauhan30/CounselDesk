"use client";

import React from "react";
import SectionHeading from "../SectionHeading";
import TestimonialCard from "../TestimonialCard";
import { TESTIMONIALS } from "@/utils/constants";

export default function TestimonialsSection() {
  // Two identical batches for 100% seamless, non-stop nested infinite loop (-50% translateX)
  const batch1 = TESTIMONIALS;
  const batch2 = TESTIMONIALS;

  return (
    <section id="testimonials-section" className="py-20 bg-brand-white overflow-hidden relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        
        {/* Centered Section Heading */}
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Discover stories of businesses and individuals who resolved complex matters using CounselDesk's advisors."
          alignment="center"
        />

      </div>

      {/* Right-to-Left Infinite Scrolling Slider Container */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Left & Right Edge Vignette Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-brand-white via-brand-white/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-brand-white via-brand-white/80 to-transparent z-20 pointer-events-none" />

        {/* Scrollable Track with Hover Pause */}
        <div className="flex overflow-x-hidden select-none">
          {/* Continuous Nested Loop Track */}
          <div className="flex items-stretch gap-6 animate-marquee hover:[animation-play-state:paused] py-2">
            {/* Batch 1 */}
            {batch1.map((testi, idx) => (
              <div key={`b1-${idx}`} className="w-[340px] sm:w-[380px] md:w-[420px] shrink-0 h-full flex flex-col">
                <TestimonialCard
                  name={testi.name}
                  type={testi.type}
                  rating={testi.rating}
                  text={testi.text}
                  image={testi.image}
                  date={testi.date}
                />
              </div>
            ))}
            {/* Batch 2 (Infinite Seamless Mirror) */}
            {batch2.map((testi, idx) => (
              <div key={`b2-${idx}`} className="w-[340px] sm:w-[380px] md:w-[420px] shrink-0 h-full flex flex-col" aria-hidden="true">
                <TestimonialCard
                  name={testi.name}
                  type={testi.type}
                  rating={testi.rating}
                  text={testi.text}
                  image={testi.image}
                  date={testi.date}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
