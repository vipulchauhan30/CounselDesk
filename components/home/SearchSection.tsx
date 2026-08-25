"use client";

import React, { useState } from "react";
import { Search, MapPin, Briefcase, Filter } from "lucide-react";
import Button from "../Button";

export default function SearchSection() {
  const [keyword, setKeyword] = useState("");
  const [practiceArea, setPracticeArea] = useState("");
  const [profType, setProfType] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Searching for: Keyword: "${keyword}", Area: "${practiceArea}", Type: "${profType}", Location: "${location}"`);
  };

  return (
    <section id="search-section" className="bg-slate-light/60 py-10 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-white shadow-lg rounded-2xl p-6 md:p-8 relative z-20 border border-gray-200/80">
          
          <h2 className="text-xl md:text-2xl font-bold font-serif text-primary-blue mb-6 flex items-center gap-2">
            <Filter className="w-5 h-5 text-accent-gold" />
            What do you need help with?
          </h2>

          <form onSubmit={handleSearch} className="flex flex-col gap-5">
            {/* Search keyword input */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by specialty, query, or professional name (e.g. GST Registration, Trademark filing...)"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-light border border-gray-200 rounded-md font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:bg-brand-white transition-all text-slate-dark placeholder-gray-400"
              />
            </div>

            {/* Grid of 3 filters + search button */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* Practice Area Dropdown */}
              <div className="relative flex items-center">
                <Briefcase className="absolute left-3.5 text-accent-gold w-4 h-4 pointer-events-none" />
                <select
                  value={practiceArea}
                  onChange={(e) => setPracticeArea(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-light border border-gray-200 rounded-md font-sans text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary-blue focus:bg-brand-white cursor-pointer text-slate-dark"
                >
                  <option value="">All Practice Areas</option>
                  <option value="civil">Civil Law</option>
                  <option value="criminal">Criminal Law</option>
                  <option value="corporate">Corporate Law</option>
                  <option value="family">Family Law</option>
                  <option value="property">Property Law</option>
                  <option value="taxation">Taxation</option>
                  <option value="gst">GST Services</option>
                  <option value="ip">Intellectual Property</option>
                </select>
                <div className="absolute right-3.5 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-dark w-0 h-0" />
              </div>

              {/* Professional Type Dropdown */}
              <div className="relative flex items-center">
                <Briefcase className="absolute left-3.5 text-accent-gold w-4 h-4 pointer-events-none" />
                <select
                  value={profType}
                  onChange={(e) => setProfType(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-light border border-gray-200 rounded-md font-sans text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary-blue focus:bg-brand-white cursor-pointer text-slate-dark"
                >
                  <option value="">All Experts</option>
                  <option value="lawyer">Lawyers</option>
                  <option value="ca">Chartered Accountants</option>
                  <option value="consultant">Consultants</option>
                </select>
                <div className="absolute right-3.5 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-dark w-0 h-0" />
              </div>

              {/* Location Input */}
              <div className="relative flex items-center">
                <MapPin className="absolute left-3.5 text-accent-gold w-4 h-4" />
                <input
                  type="text"
                  placeholder="Enter City or Pin Code"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-light border border-gray-200 rounded-md font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:bg-brand-white text-slate-dark placeholder-gray-400"
                />
              </div>

              {/* Search Button */}
              <Button
                variant="primary"
                type="submit"
                size="md"
                className="w-full py-3 h-full"
                icon={<Search className="w-5 h-5" />}
              >
                Search
              </Button>

            </div>

          </form>
        </div>
      </div>
    </section>
  );
}
