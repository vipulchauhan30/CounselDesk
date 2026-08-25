"use client";

import React from "react";
import { DIRECTORY_CITIES, DIRECTORY_PRACTICE_AREAS } from "@/utils/professionalsData";
import { Filter, RotateCcw, MapPin, Scale, Award, IndianRupee, Star, Video } from "lucide-react";

export interface FilterState {
  city: string;
  practiceArea: string;
  minExperience: number;
  maxFee: number;
  minRating: number;
  mode: string;
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: any) => void;
  onResetFilters: () => void;
  activeCount: number;
}

export default function FilterSidebar({
  filters,
  onFilterChange,
  onResetFilters,
  activeCount,
}: FilterSidebarProps) {
  return (
    <aside className="bg-brand-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-24">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-150">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-accent-gold" />
          <h3 className="text-sm font-bold font-serif text-primary-blue uppercase tracking-wider">
            Filter Directory
          </h3>
          {activeCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-accent-gold text-primary-blue text-[10px] font-extrabold flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>

        <button
          onClick={onResetFilters}
          className="text-xs font-semibold text-slate-dark/60 hover:text-danger-red flex items-center gap-1 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="space-y-6">
        
        {/* 1. Location / City */}
        <div>
          <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 flex items-center gap-1.5 font-sans">
            <MapPin className="w-3.5 h-3.5 text-accent-gold" />
            <span>City / Jurisdiction</span>
          </label>
          <select
            value={filters.city}
            onChange={(e) => onFilterChange("city", e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent-gold text-xs text-slate-dark bg-slate-light/60 font-sans"
          >
            {DIRECTORY_CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Practice Area / Specialization */}
        <div>
          <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 flex items-center gap-1.5 font-sans">
            <Scale className="w-3.5 h-3.5 text-accent-gold" />
            <span>Practice Area</span>
          </label>
          <select
            value={filters.practiceArea}
            onChange={(e) => onFilterChange("practiceArea", e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent-gold text-xs text-slate-dark bg-slate-light/60 font-sans"
          >
            {DIRECTORY_PRACTICE_AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Minimum Experience */}
        <div>
          <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 flex items-center gap-1.5 font-sans">
            <Award className="w-3.5 h-3.5 text-accent-gold" />
            <span>Experience Level</span>
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: "All", val: 0 },
              { label: "10+ Yrs", val: 10 },
              { label: "15+ Yrs", val: 15 },
            ].map((exp) => (
              <button
                key={exp.val}
                type="button"
                onClick={() => onFilterChange("minExperience", exp.val)}
                className={`py-1.5 rounded-lg text-xs font-semibold font-sans border transition-colors cursor-pointer ${
                  filters.minExperience === exp.val
                    ? "bg-primary-blue text-brand-white border-primary-blue"
                    : "bg-slate-light/60 text-slate-dark border-gray-200 hover:bg-gray-200"
                }`}
              >
                {exp.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Consultation Fee Range */}
        <div>
          <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 flex items-center gap-1.5 font-sans">
            <IndianRupee className="w-3.5 h-3.5 text-accent-gold" />
            <span>Fee Ceiling</span>
          </label>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-primary-blue font-sans">
              <span>Up to:</span>
              <span>{filters.maxFee >= 3000 ? "Any Fee" : `₹${filters.maxFee}`}</span>
            </div>
            <input
              type="range"
              min={800}
              max={3000}
              step={200}
              value={filters.maxFee}
              onChange={(e) => onFilterChange("maxFee", Number(e.target.value))}
              className="w-full accent-accent-gold cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-dark/50 font-sans">
              <span>₹800</span>
              <span>₹1,500</span>
              <span>₹3,000+</span>
            </div>
          </div>
        </div>

        {/* 5. Rating Filter */}
        <div>
          <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 flex items-center gap-1.5 font-sans">
            <Star className="w-3.5 h-3.5 text-accent-gold" />
            <span>Client Rating</span>
          </label>
          <div className="flex gap-2">
            {[
              { label: "All Ratings", val: 0 },
              { label: "4.8★ & above", val: 4.8 },
            ].map((rt) => (
              <button
                key={rt.val}
                type="button"
                onClick={() => onFilterChange("minRating", rt.val)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold font-sans border transition-colors cursor-pointer ${
                  filters.minRating === rt.val
                    ? "bg-primary-blue text-brand-white border-primary-blue"
                    : "bg-slate-light/60 text-slate-dark border-gray-200 hover:bg-gray-200"
                }`}
              >
                {rt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6. Mode of Consultation */}
        <div>
          <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 flex items-center gap-1.5 font-sans">
            <Video className="w-3.5 h-3.5 text-accent-gold" />
            <span>Consultation Mode</span>
          </label>
          <select
            value={filters.mode}
            onChange={(e) => onFilterChange("mode", e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent-gold text-xs text-slate-dark bg-slate-light/60 font-sans"
          >
            <option value="all">All Modes (Video / Phone / In-Person)</option>
            <option value="video">HD Video Consultation</option>
            <option value="phone">Encrypted Phone Call</option>
            <option value="in-person">Physical Chamber Meeting</option>
          </select>
        </div>

      </div>
    </aside>
  );
}
