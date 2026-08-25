import React from "react";
import type { Metadata } from "next";
import ServicesHero from "@/components/services/ServicesHero";
import ServiceCategorySection from "@/components/services/ServiceCategorySection";
import PricingComparisonTable from "@/components/services/PricingComparisonTable";
import ServicesFAQ from "@/components/services/ServicesFAQ";
import ServicesCTA from "@/components/services/ServicesCTA";
import { SERVICE_CATEGORIES } from "@/utils/servicesData";

export const metadata: Metadata = {
  title: "Professional Services - Legal, Tax, Accounting & Compliance | CounselDesk",
  description: "Browse comprehensive legal litigation, contract drafting, income tax filing, GST audit, company incorporation, and virtual CFO services across India.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-brand-white">
      {/* Section 1: Hero */}
      <ServicesHero />

      {/* Sections 2 to 7: Six Service Category Sections */}
      {SERVICE_CATEGORIES.map((category, index) => (
        <ServiceCategorySection
          key={category.id}
          category={category}
          isAlternateBg={index % 2 === 1}
        />
      ))}

      {/* Section 8: Pricing Overview & Comparison Matrix */}
      <PricingComparisonTable />

      {/* Section 9: Services FAQ Accordion */}
      <ServicesFAQ />

      {/* Section 10: Services CTA Banner */}
      <ServicesCTA />
    </div>
  );
}
