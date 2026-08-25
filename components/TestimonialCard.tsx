"use client";

import React from "react";
import Image from "next/image";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  type: string;
  rating: number;
  text: string;
  image: string;
  date: string;
}

export default function TestimonialCard({
  name,
  type,
  rating,
  text,
  image,
  date,
}: TestimonialCardProps) {
  return (
    <div className="bg-brand-white border border-gray-200 rounded-lg p-6 md:p-8 flex flex-col justify-between h-full relative shadow-sm">
      {/* Decorative Quote Icon */}
      <div className="absolute top-6 right-6 text-gray-100 pointer-events-none">
        <Quote className="w-12 h-12 fill-current" />
      </div>

      {/* Testimonial Text */}
      <div className="flex-grow z-10">
        {/* Stars */}
        <div className="flex gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < rating
                  ? "text-yellow-500 fill-yellow-500"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>

        <p className="text-base font-sans text-slate-dark/80 italic leading-relaxed mb-6 font-serif">
          &ldquo;{text}&rdquo;
        </p>
      </div>

      {/* Author Profile */}
      <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-100">
        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-slate-light border border-gray-200">
          <Image
            src={getUnsplashUrl(image, 100, 100)}
            alt={name}
            fill
            sizes="48px"
            className="object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <h4 className="font-bold text-sm text-primary-blue font-serif">{name}</h4>
          <p className="text-xs text-slate-dark/60 font-sans mt-0.5">{type}</p>
          <span className="text-[10px] text-slate-dark/40 font-sans block mt-0.5">{date}</span>
        </div>
      </div>
    </div>
  );
}
