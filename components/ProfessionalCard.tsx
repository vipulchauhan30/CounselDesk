"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { Star, MapPin, Calendar, CheckCircle2, Phone, Video, Users } from "lucide-react";
import Button from "./Button";

interface ProfessionalCardProps {
  image: string;
  name: string;
  type: string;
  qualification: string;
  experience: string;
  practiceAreas: string[];
  location: string;
  fee: string;
  rating: number;
  consultationModes: string[];
  onViewProfile?: () => void;
  onBook?: () => void;
}

export default function ProfessionalCard({
  image,
  name,
  type,
  qualification,
  experience,
  practiceAreas,
  location,
  fee,
  rating,
  consultationModes,
  onViewProfile,
  onBook,
}: ProfessionalCardProps) {
  // Mode helpers
  const renderModeIcon = (mode: string) => {
    switch (mode.toLowerCase()) {
      case "online":
        return <Video className="w-4 h-4 mr-1 text-primary-blue" />;
      case "phone":
        return <Phone className="w-4 h-4 mr-1 text-primary-blue" />;
      case "in-person":
        return <Users className="w-4 h-4 mr-1 text-primary-blue" />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 15px 35px -5px rgba(30, 58, 138, 0.08)" }}
      transition={{ duration: 0.3 }}
      className="bg-brand-white border border-gray-200 rounded-lg overflow-hidden flex flex-col md:flex-row h-full p-5 gap-5"
    >
      {/* Profile Image Column */}
      <div className="relative w-full md:w-44 h-48 md:h-full min-h-[180px] rounded-lg overflow-hidden flex-shrink-0 bg-slate-light">
        <Image
          src={getUnsplashUrl(image, 400, 450)}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 200px"
          className="object-cover"
          loading="lazy"
        />
        {/* Verification overlay badge */}
        <div className="absolute top-2 left-2 bg-primary-blue/95 text-brand-white px-2 py-0.5 rounded text-[10px] font-bold flex items-center shadow border border-accent-gold/40">
          <span className="mr-1">🇮🇳</span>
          <span>Verified Counsel</span>
        </div>
      </div>

      {/* Info Column */}
      <div className="flex flex-col flex-grow">
        {/* Header info */}
        <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
          <div>
            <span className="text-xs font-semibold tracking-wider text-accent-gold uppercase">
              {type}
            </span>
            <h3 className="text-lg md:text-xl font-bold font-serif text-primary-blue flex items-center">
              {name}
            </h3>
            <p className="text-xs text-slate-dark/70 font-sans mt-0.5">
              {qualification} • <span className="font-semibold text-primary-blue">{experience} Exp</span>
            </p>
          </div>

          {/* Rating */}
          <div className="bg-yellow-50 px-2 py-1 rounded flex items-center border border-yellow-200">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
            <span className="text-sm font-bold text-slate-dark">{rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Practice Area Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {practiceAreas.slice(0, 3).map((area) => (
            <span
              key={area}
              className="px-2 py-0.5 bg-slate-light text-slate-dark text-[11px] font-medium rounded border border-gray-200"
            >
              {area}
            </span>
          ))}
        </div>

        {/* Details List */}
        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-sans text-slate-dark/80 mb-4 pt-3 border-t border-gray-100 mt-auto">
          <div className="flex items-center">
            <MapPin className="w-4 h-4 text-accent-gold mr-1.5 flex-shrink-0" />
            <span>{location}</span>
          </div>
          <div className="flex items-center">
            <span className="font-bold text-primary-blue mr-1 text-[13px]">{fee}</span>
            <span className="text-[10px] text-slate-dark/60">/ Session</span>
          </div>
          <div className="col-span-2 flex flex-wrap items-center mt-1">
            <span className="text-[10px] font-semibold text-slate-dark/60 uppercase tracking-wider mr-2">
              Modes:
            </span>
            <div className="flex items-center gap-2">
              {consultationModes.map((mode) => (
                <span
                  key={mode}
                  className="inline-flex items-center text-[10px] text-slate-dark"
                >
                  {renderModeIcon(mode)}
                  {mode}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={onViewProfile}
            className="w-full text-xs py-2 font-medium"
          >
            View Profile
          </Button>
          <Button
            variant="accent"
            size="sm"
            onClick={onBook}
            icon={<Calendar className="w-3.5 h-3.5" />}
            className="w-full text-xs py-2"
          >
            Book Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
