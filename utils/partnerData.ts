export interface PartnerBenefit {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  metric: string;
}

export interface PartnerPerk {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const STATE_BAR_COUNCILS = [
  "Bar Council of Delhi",
  "Bar Council of Maharashtra & Goa",
  "Bar Council of Karnataka",
  "Bar Council of Tamil Nadu & Puducherry",
  "Bar Council of West Bengal",
  "Bar Council of Gujarat",
  "Bar Council of Uttar Pradesh",
  "Bar Council of Punjab & Haryana",
  "Bar Council of Andhra Pradesh & Telangana",
  "Other State Bar Council",
];

export const ICAI_REGIONAL_COUNCILS = [
  "Northern India Regional Council (NIRC - ICAI)",
  "Western India Regional Council (WIRC - ICAI)",
  "Southern India Regional Council (SIRC - ICAI)",
  "Eastern India Regional Council (EIRC - ICAI)",
  "Central India Regional Council (CIRC - ICAI)",
  "Institute of Company Secretaries of India (ICSI)",
];

export const PARTNER_BENEFITS: PartnerBenefit[] = [
  {
    id: "ben-1",
    title: "Pre-Screened High-Value Clients",
    subtitle: "Zero unverified cold leads",
    description: "Receive pre-qualified client briefs with structured background notes, uploaded documents, and verified payment commitments.",
    icon: "Users",
    metric: "15,000+ Consults / Quarter",
  },
  {
    id: "ben-2",
    title: "100% Guaranteed Fee Escrow",
    subtitle: "Never chase an unpaid invoice again",
    description: "Clients deposit consultation fees into secure escrow before the session begins. Direct automated bank payouts every Wednesday.",
    icon: "ShieldCheck",
    metric: "100% Payout Reliability",
  },
  {
    id: "ben-3",
    title: "Complete Autonomy & Flexibility",
    subtitle: "You set your fees and schedule",
    description: "Define your own consultation rates (₹1,000 - ₹10,000+) and toggle your availability calendar based on court hearings and deadlines.",
    icon: "Clock",
    metric: "100% Self-Governed",
  },
  {
    id: "ben-4",
    title: "Pan-India Digital Chamber",
    subtitle: "Expand beyond your local city",
    description: "Advise NRI investors, pan-India startups, and corporate clients seeking specialized litigation and tax structuring without physical travel.",
    icon: "Globe",
    metric: "45+ Cities Reach",
  },
];

export const PARTNER_TOOLKIT: PartnerPerk[] = [
  {
    id: "tk-1",
    title: "256-Bit Encrypted Video Chamber",
    description: "Enterprise HD video consultation rooms with instant screen sharing, integrated document markup, and automated recording controls.",
    icon: "Video",
  },
  {
    id: "tk-2",
    title: "Automated GST Compliant Invoicing",
    description: "Instant invoice and receipt generation with your GSTIN and SAC codes automatically calculated and dispatched to clients.",
    icon: "FileSpreadsheet",
  },
  {
    id: "tk-3",
    title: "Structured Digital Case Briefcase",
    description: "Secure cloud briefcase where client agreements, court notices, and calculation sheets are organized per case docket.",
    icon: "Briefcase",
  },
  {
    id: "tk-4",
    title: "Conflict Check Automated Protocol",
    description: "Automated preliminary adverse-party conflict screening before you accept any corporate or litigation brief.",
    icon: "Scale",
  },
];

export const PARTNER_FAQS = [
  {
    question: "What are the eligibility criteria to join as an Advocate or CA partner?",
    answer: "For Advocates: An active Bar Council enrollment with minimum 3 years of standing in High Courts/District Courts. For CAs: Active Certificate of Practice (COP) or FCA membership with ICAI. For Company Secretaries: Active ACS/FCS registration with ICSI.",
  },
  {
    question: "How and when are consultation fees disbursed to my bank account?",
    answer: "All earned consultation fees are disbursed directly to your registered Indian current/savings bank account every Wednesday on a weekly settlement cycle. Full GST reconciliation statements are downloadable from your partner dashboard.",
  },
  {
    question: "Does CounselDesk interfere with my independent private practice?",
    answer: "No. You retain 100% independence. You can accept or decline any consultation request, choose your active days/hours, and set your own flat consultation fee rates.",
  },
  {
    question: "How long does the credential verification process take?",
    answer: "Our compliance audit desk cross-verifies your submitted Bar Council or ICAI registration number within 24 to 48 business hours. Once verified, your digital chamber profile goes live immediately.",
  },
];
