"use client";

import React from "react";
import { Calendar, FileText } from "lucide-react";

interface LegalHeaderProps {
  title: string;
  subtitle: string;
  badge?: string;
  lastUpdated: string;
  effectiveDate: string;
  version: string;
}

export default function LegalHeader({
  title,
  subtitle,
  badge,
  lastUpdated,
  effectiveDate,
  version,
}: LegalHeaderProps) {
  return (
    <div className="relative bg-gradient-to-br from-primary-blue via-slate-900 to-primary-blue text-brand-white pt-16 pb-14 sm:pt-20 sm:pb-16 border-b border-blue-950/60 overflow-hidden">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-crimson/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-white tracking-tight leading-tight mb-4">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-brand-white/80 font-sans leading-relaxed mb-6">
            {subtitle}
          </p>

          {/* Meta Information Bar */}
          <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-xs sm:text-sm text-brand-white/70 font-sans border-t border-brand-white/10 pt-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-accent-gold" />
              <span>
                <strong className="text-white">Last Updated:</strong> {lastUpdated}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-accent-gold" />
              <span>
                <strong className="text-white">Effective Date:</strong> {effectiveDate}
              </span>
            </div>

            <div className="inline-block px-2.5 py-0.5 rounded bg-brand-white/10 text-brand-white/90 text-xs font-mono">
              v{version}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
