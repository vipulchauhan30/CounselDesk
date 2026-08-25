import React from "react";
import HeroSection from "@/components/home/HeroSection";
import MarqueeSection from "@/components/home/MarqueeSection";
import SearchSection from "@/components/home/SearchSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import PracticeAreasSection from "@/components/home/PracticeAreasSection";
import FeaturedSection from "@/components/home/FeaturedSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhySection from "@/components/home/WhySection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import SectionHeading from "@/components/SectionHeading";
import FAQAccordion from "@/components/FAQAccordion";
import { FAQS } from "@/utils/constants";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Smart Search Professional Section */}
      <SearchSection />

      {/* 3. Professional Categories Section */}
      <CategoriesSection />

      {/* 4. Popular Practice Areas Section */}
      <PracticeAreasSection />

      {/* 5. Featured Professionals Section */}
      <FeaturedSection />

      {/* 6. Services Overview Section */}
      <ServicesSection />

      {/* 7. Why CounselDesk Section */}
      <WhySection />

      {/* 8. How It Works Section */}
      <HowItWorksSection />

      {/* 9. Statistics Section */}
      <StatsSection />

      {/* 10. Testimonials Section */}
      <TestimonialsSection />

      {/* FAQ Accordion Section (Supplementary Section to present FAQAccordion) */}
      <section id="faq-section" className="py-20 bg-brand-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Clear answers to help you navigate our booking system, verification processes, and consulting security."
          />
          <FAQAccordion items={FAQS} />
        </div>
      </section>

      {/* 12. Primary CTA Section */}
      <CTASection />
    </div>
  );
}
