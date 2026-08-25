"use client";

import React, { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";

export interface NavSection {
  id: string;
  title: string;
  badge?: string;
}

interface LegalSidebarNavProps {
  sections: NavSection[];
  activeSection?: string;
}

export default function LegalSidebarNav({ sections }: LegalSidebarNavProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || "");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i].id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveId(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
      setActiveId(id);
    }
  };

  return (
    <aside className="w-full lg:w-72 shrink-0">
      <div className="sticky top-24 bg-brand-white rounded-2xl border border-gray-200/80 p-5 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-dark/60 font-sans mb-4 px-2">
          Table of Contents
        </h3>

        <nav className="space-y-1">
          {sections.map((section, idx) => {
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => scrollToSection(e, section.id)}
                className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs font-sans font-medium transition-all ${
                  isActive
                    ? "bg-primary-blue text-brand-white shadow-sm font-semibold"
                    : "text-slate-dark/75 hover:bg-slate-light hover:text-primary-blue"
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <span
                    className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-mono shrink-0 ${
                      isActive
                        ? "bg-accent-gold text-primary-blue font-bold"
                        : "bg-gray-150 text-slate-dark/60 group-hover:bg-gray-200"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="truncate">{section.title}</span>
                </div>

                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                    isActive ? "text-accent-gold translate-x-0.5" : "text-gray-400 group-hover:translate-x-0.5"
                  }`}
                />
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
