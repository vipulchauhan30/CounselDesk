import React from "react";
import type { Metadata } from "next";
import PartnerHero from "@/components/partner-registration/PartnerHero";
import WhyPartnerWithUs from "@/components/partner-registration/WhyPartnerWithUs";
import VerificationFunnelForm from "@/components/partner-registration/VerificationFunnelForm";
import PartnerPerksGrid from "@/components/partner-registration/PartnerPerksGrid";
import PartnerFAQ from "@/components/partner-registration/PartnerFAQ";

export const metadata: Metadata = {
  title: "Partner Registration - Join CounselDesk Expert Network | CounselDesk",
  description: "Are you an advocate, chartered accountant, or company secretary? Join India's premier verified advisory network. Gain pre-qualified client briefs with guaranteed fee security.",
};

export default function PartnerRegistrationPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-brand-white">
      {/* Section 1: Partner Hero */}
      <PartnerHero />

      {/* Section 2: 4 Core Value Propositions */}
      <WhyPartnerWithUs />

      {/* Section 3: 5-Step Verification Wizard */}
      <VerificationFunnelForm />

      {/* Section 4: Digital Toolkit Perks */}
      <PartnerPerksGrid />

      {/* Section 5: Partner FAQs */}
      <PartnerFAQ />
    </div>
  );
}
