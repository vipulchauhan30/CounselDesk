import React from "react";
import type { Metadata } from "next";
import PrivacyPolicyContent from "@/components/legal/PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy & DPDP Data Protection | CounselDesk",
  description:
    "Review CounselDesk's Privacy Policy, advocate-client privilege protections under Section 126, encrypted case vault security, and DPDP Act 2023 compliance.",
  keywords: [
    "CounselDesk Privacy Policy",
    "Advocate Client Privilege Section 126",
    "DPDP Act 2023 Compliance",
    "Legal Consultation Data Security",
    "Encrypted Case Vault India",
  ],
};

export default function PrivacyPage() {
  return <PrivacyPolicyContent />;
}
