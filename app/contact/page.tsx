import React from "react";
import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ConsultationRequestForm from "@/components/contact/ConsultationRequestForm";
import OfficeLocations from "@/components/contact/OfficeLocations";
import EmergencyHelplineBanner from "@/components/contact/EmergencyHelplineBanner";
import ContactFAQ from "@/components/contact/ContactFAQ";

export const metadata: Metadata = {
  title: "Contact Us - Legal & Financial Consultation Desk | CounselDesk",
  description: "Get in touch with CounselDesk. Book confidential consultations with verified advocates and CAs, submit case briefs, or visit our chambers in New Delhi, Mumbai, and Bengaluru.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-brand-white">
      {/* Section 1: Contact Hero */}
      <ContactHero />

      {/* Section 2: Consultation Request & Case Brief Form */}
      <ConsultationRequestForm />

      {/* Section 3: Physical Office Chambers */}
      <OfficeLocations />

      {/* Section 4: 24/7 Emergency Litigation Desk Banner */}
      <EmergencyHelplineBanner />

      {/* Section 5: Contact Logistics FAQ */}
      <ContactFAQ />
    </div>
  );
}
