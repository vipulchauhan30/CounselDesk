"use client";

import React from "react";
import SectionHeading from "../SectionHeading";
import FAQAccordion from "../FAQAccordion";
import { SERVICES_FAQS } from "@/utils/servicesData";

export default function ServicesFAQ() {
  return (
    <section id="services-faq" className="py-20 bg-brand-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions About Services"
          subtitle="Everything you need to know about booking, engagement scopes, advocate privilege, and refund guarantees."
        />
        <FAQAccordion items={SERVICES_FAQS} />
      </div>
    </section>
  );
}
