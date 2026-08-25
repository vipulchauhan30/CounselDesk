"use client";

import React from "react";
import SectionHeading from "../SectionHeading";
import FAQAccordion from "../FAQAccordion";
import { PARTNER_FAQS } from "@/utils/partnerData";

export default function PartnerFAQ() {
  return (
    <section id="partner-faq" className="py-20 bg-slate-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions by Practitioners"
          subtitle="Answers to common questions regarding fee settlements, independent practice governance, and onboarding timelines."
        />
        <FAQAccordion items={PARTNER_FAQS} />
      </div>
    </section>
  );
}
