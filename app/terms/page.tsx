import React from "react";
import type { Metadata } from "next";
import TermsContent from "@/components/legal/TermsContent";

export const metadata: Metadata = {
  title: "Terms & Conditions - User Agreement & BCI Notice | CounselDesk",
  description:
    "CounselDesk platform terms of service, Bar Council of India Rule 36 disclaimer, consultation fee policies, cancellation rules, and legal safe harbor notice.",
  keywords: [
    "CounselDesk Terms and Conditions",
    "Bar Council of India Rule 36",
    "Legal Consultation Agreement",
    "CA Consultation Terms",
    "CounselDesk Cancellation Policy",
  ],
};

export default function TermsPage() {
  return <TermsContent />;
}
