"use client";

import React from "react";
import SectionHeading from "../SectionHeading";
import FAQAccordion from "../FAQAccordion";
import { CONTACT_FAQS } from "@/utils/contactData";

export default function ContactFAQ() {
  return (
    <section id="contact-faq" className="py-20 bg-slate-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions About Contacting Us"
          subtitle="Learn more about our response SLAs, confidential document handling, and physical chamber bookings."
        />
        <FAQAccordion items={CONTACT_FAQS} />
      </div>
    </section>
  );
}
