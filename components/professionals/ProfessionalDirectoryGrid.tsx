import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Professional, PROFESSIONALS_LIST } from "@/utils/professionalsData";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import FilterSidebar, { FilterState } from "./FilterSidebar";
import BookingModal from "./BookingModal";
import { Star, ShieldCheck, MapPin, Calendar, Clock, ArrowRight, Video, Phone, Building, Scale, ArrowUpDown } from "lucide-react";
import Button from "../Button";

interface ProfessionalDirectoryGridProps {
  searchQuery: string;
  selectedCategory: string;
}

export default function ProfessionalDirectoryGrid({
  searchQuery,
  selectedCategory,
}: ProfessionalDirectoryGridProps) {
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [sortBy, setSortBy] = useState<string>("recommended");
  const [allProfessionals, setAllProfessionals] = useState<Professional[]>(PROFESSIONALS_LIST);

  useEffect(() => {
    async function loadLiveProfessionals() {
      try {
        const res = await fetch("/api/professionals");
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const mapped: Professional[] = json.data.map((p: any, idx: number) => {
            const rawType = (p.type || "").toLowerCase();
            const category: "lawyer" | "accountant" | "consultant" =
              rawType.includes("accountant") || rawType.includes("ca")
                ? "accountant"
                : rawType.includes("consultant") || rawType.includes("cs")
                ? "consultant"
                : "lawyer";

            const numFee =
              typeof p.fee === "number"
                ? p.fee
                : parseInt(String(p.fee || "").replace(/[^0-9]/g, "") || "1500", 10);

            const numExp =
              typeof p.experience === "number"
                ? p.experience
                : parseInt(String(p.experience || "").replace(/[^0-9]/g, "") || "8", 10);

            return {
              id: p._id || p.id || `prof-${idx}`,
              name: p.name,
              category,
              typeLabel: p.type || "Advocate",
              qualification: p.qualification || "LLB / FCA",
              experienceYears: numExp,
              specializations:
                Array.isArray(p.practiceAreas) && p.practiceAreas.length > 0
                  ? p.practiceAreas
                  : ["Litigation", "Corporate Advisory"],
              city: p.location ? p.location.split("(")[0].trim() : "New Delhi",
              primaryCourt: p.location || "High Court & Chambers",
              fee: numFee,
              rating: p.rating || 4.9,
              reviewsCount: p.reviewsCount || 35,
              image: p.image || "/images/hero/advocate.jpg",
              verified: p.verified !== undefined ? p.verified : true,
              consultationModes: ["video", "phone", "in-person"],
              bio: `${p.name} is a verified ${p.type || "Advocate"} specializing in strategic counsel and courtroom dispute resolution.`,
              availableNext: "Today, 4:30 PM",
            };
          });
          setAllProfessionals(mapped);
        }
      } catch (e) {
        // Fallback to static list
      }
    }
    loadLiveProfessionals();
  }, []);

  const [filters, setFilters] = useState<FilterState>({
    city: "All Cities",
    practiceArea: "All Practice Areas",
    minExperience: 0,
    maxFee: 3000,
    minRating: 0,
    mode: "all",
  });

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      city: "All Cities",
      practiceArea: "All Practice Areas",
      minExperience: 0,
      maxFee: 3000,
      minRating: 0,
      mode: "all",
    });
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.city !== "All Cities") count++;
    if (filters.practiceArea !== "All Practice Areas") count++;
    if (filters.minExperience > 0) count++;
    if (filters.maxFee < 3000) count++;
    if (filters.minRating > 0) count++;
    if (filters.mode !== "all") count++;
    return count;
  }, [filters]);

  // Filtered & Sorted List
  const filteredList = useMemo(() => {
    return allProfessionals.filter((p) => {
      // 1. Category filter
      if (selectedCategory !== "all" && p.category !== selectedCategory) {
        return false;
      }

      // 2. Search query filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesType = p.typeLabel.toLowerCase().includes(q);
        const matchesCity = p.city.toLowerCase().includes(q);
        const matchesCourt = p.primaryCourt.toLowerCase().includes(q);
        const matchesSpec = p.specializations.some((s) => s.toLowerCase().includes(q));

        if (!matchesName && !matchesType && !matchesCity && !matchesCourt && !matchesSpec) {
          return false;
        }
      }

      // 3. City filter
      if (filters.city !== "All Cities" && p.city !== filters.city) {
        return false;
      }

      // 4. Practice Area filter
      if (
        filters.practiceArea !== "All Practice Areas" &&
        !p.specializations.includes(filters.practiceArea)
      ) {
        return false;
      }

      // 5. Min experience
      if (p.experienceYears < filters.minExperience) {
        return false;
      }

      // 6. Max Fee
      if (filters.maxFee < 3000 && p.fee > filters.maxFee) {
        return false;
      }

      // 7. Min Rating
      if (p.rating < filters.minRating) {
        return false;
      }

      // 8. Consultation Mode
      if (filters.mode !== "all" && !p.consultationModes.includes(filters.mode as any)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "experience") return b.experienceYears - a.experienceYears;
      if (sortBy === "fee-asc") return a.fee - b.fee;
      if (sortBy === "fee-desc") return b.fee - a.fee;
      // Default: featured first then highest rating
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return b.rating - a.rating;
    });
  }, [searchQuery, selectedCategory, filters, sortBy]);

  return (
    <section className="py-12 bg-slate-light min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Filter Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3">
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              activeCount={activeFilterCount}
            />
          </div>

          {/* Right Column: Listing Header & Cards Grid */}
          <div className="lg:col-span-8 xl:col-span-9">
            
            {/* Listing Control Header */}
            <div className="bg-brand-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-sm mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold font-sans text-primary-blue">
                  Showing <span className="text-accent-gold">{filteredList.length}</span> Verified Practitioners
                </p>
                <p className="text-xs text-slate-dark/60 font-sans">
                  Background verified with Bar Council of India & ICAI
                </p>
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <ArrowUpDown className="w-4 h-4 text-accent-gold shrink-0" />
                <span className="text-xs font-bold text-slate-dark font-sans shrink-0">
                  Sort By:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-sans font-semibold text-slate-dark bg-slate-light/60 focus:outline-none focus:ring-2 focus:ring-accent-gold cursor-pointer"
                >
                  <option value="recommended">Recommended & Top Vetted</option>
                  <option value="rating">Highest Client Rating (★ 5.0)</option>
                  <option value="experience">Experience (Highest First)</option>
                  <option value="fee-asc">Fee (Low to High)</option>
                  <option value="fee-desc">Fee (High to Low)</option>
                </select>
              </div>
            </div>

            {/* Empty State */}
            {filteredList.length === 0 ? (
              <div className="bg-brand-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
                <Scale className="w-12 h-12 text-accent-gold mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-bold font-serif text-primary-blue mb-2">
                  No Practitioners Match Your Criteria
                </h3>
                <p className="text-sm font-sans text-slate-dark/70 max-w-md mx-auto mb-6 leading-relaxed">
                  Try adjusting your filter settings or resetting the search query to view all available verified advocates and CAs.
                </p>
                <Button variant="outline" size="sm" onClick={handleResetFilters}>
                  Reset All Filters
                </Button>
              </div>
            ) : (
              /* Practitioner Cards Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredList.map((prof) => (
                  <motion.div
                    key={prof.id}
                    whileHover={{ y: -5, boxShadow: "0 16px 32px -4px rgba(30, 58, 138, 0.1)" }}
                    className="bg-brand-white rounded-2xl border border-gray-200 p-6 flex flex-col justify-between transition-all duration-300 relative group shadow-sm hover:border-accent-gold/60"
                  >
                    {/* Top Row: Photo + Badges */}
                    <div>
                      <div className="flex items-start gap-4 mb-4">
                        <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-gray-200 shrink-0 bg-slate-100 group-hover:border-accent-gold transition-colors shadow">
                          <Image
                            src={getUnsplashUrl(prof.image, 160, 160)}
                            alt={prof.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                            <span className="text-[10px] font-extrabold text-accent-gold bg-accent-gold/15 px-2 py-0.5 rounded-full uppercase tracking-wider font-sans">
                              {prof.category === "lawyer" ? "Indian Advocate" : prof.category === "ca" ? "Chartered Accountant" : "Corporate Advisor"}
                            </span>
                            <span className="text-[10px] text-primary-blue bg-blue-50 border border-blue-100 font-bold px-1.5 py-0.5 rounded font-sans flex items-center gap-1">
                              <span>🇮🇳</span>
                              <span>{prof.verifiedNumber}</span>
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-bold font-serif text-primary-blue truncate group-hover:text-yellow-600 transition-colors">
                            {prof.name}
                          </h3>

                          <p className="text-xs text-slate-dark/70 font-sans truncate">
                            {prof.qualification}
                          </p>

                          <div className="flex items-center gap-1 mt-1 text-xs font-bold text-slate-dark">
                            <Star className="w-3.5 h-3.5 fill-accent-gold text-accent-gold" />
                            <span>{prof.rating}</span>
                            <span className="text-[11px] font-normal text-slate-dark/50">
                              ({prof.reviewCount} reviews)
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Primary Court & Location */}
                      <div className="space-y-1.5 mb-4 text-xs font-sans text-slate-dark/80 bg-slate-light/60 p-3 rounded-xl border border-gray-100">
                        <div className="flex items-center gap-1.5 truncate">
                          <Scale className="w-3.5 h-3.5 text-accent-gold shrink-0" />
                          <span className="truncate font-semibold">{prof.primaryCourt}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-accent-gold shrink-0" />
                          <span>{prof.city}, {prof.state} • <strong>{prof.experienceLabel} Exp.</strong></span>
                        </div>
                      </div>

                      {/* Specialization Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {prof.specializations.slice(0, 3).map((spec, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-medium font-sans px-2 py-0.5 bg-blue-50 text-primary-blue rounded border border-blue-100/70"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer Row: Fee & Slot & Action */}
                    <div className="pt-4 border-t border-gray-100 mt-auto">
                      <div className="flex items-center justify-between mb-3 text-xs">
                        <div className="flex items-center gap-1 text-success-green font-bold">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{prof.nextSlot}</span>
                        </div>
                        <span className="font-extrabold font-serif text-primary-blue text-sm">
                          {prof.feeLabel}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs font-semibold py-2"
                          onClick={() => setSelectedProfessional(prof)}
                        >
                          View Bio
                        </Button>
                        <Button
                          variant="accent"
                          size="sm"
                          className="text-xs font-bold py-2"
                          icon={<Calendar className="w-3.5 h-3.5" />}
                          onClick={() => setSelectedProfessional(prof)}
                        >
                          Book Slot
                        </Button>
                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Booking Dialog Modal */}
      {selectedProfessional && (
        <BookingModal
          professional={selectedProfessional}
          onClose={() => setSelectedProfessional(null)}
        />
      )}
    </section>
  );
}
