export interface ValueItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface MilestoneItem {
  year: string;
  quarter?: string;
  title: string;
  description: string;
  metric?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  qualification: string;
  bio: string;
  image: string;
  experience: string;
  linkedin?: string;
}

export interface ImpactStat {
  value: string;
  label: string;
  description: string;
}

export const MISSION_VISION = {
  mission: "To democratize access to trustworthy, transparent, and top-tier legal, tax, and business advisory services for every citizen, startup, and enterprise across India.",
  vision: "To become India's most respected and technologically advanced advisory ecosystem, where legal and financial clarity is accessible in minutes, not months.",
  tagline: "Bridging the Gap Between India's Top Practitioners and Everyday People.",
};

export const COMPANY_VALUES: ValueItem[] = [
  {
    id: "v-1",
    title: "Absolute Integrity & Truth",
    description: "We uphold the highest ethical standards of the Bar Council and ICAI. No sugarcoated advice, only actionable legal reality.",
    icon: "Scale",
  },
  {
    id: "v-2",
    title: "100% Upfront Pricing",
    description: "Eliminating the fear of opaque hourly billings. Fixed flat fees, transparent deliverables, and zero hidden retainer surprises.",
    icon: "ShieldCheck",
  },
  {
    id: "v-3",
    title: "Privilege & Data Privacy",
    description: "Every consult, document, and note is secured by client-advocate confidentiality protocols and bank-grade encryption.",
    icon: "Lock",
  },
  {
    id: "v-4",
    title: "Speed of Execution",
    description: "Connecting clients with specialized domain experts within minutes, reducing legal consultation turnaround by 80%.",
    icon: "Zap",
  },
];

export const TIMELINE_MILESTONES: MilestoneItem[] = [
  {
    year: "2021",
    quarter: "Q2",
    title: "CounselDesk Inception",
    description: "Founded by Supreme Court advocates and senior CAs in New Delhi to solve the opacity of finding reliable advisors.",
    metric: "Seed Fund Raised",
  },
  {
    year: "2022",
    quarter: "Q3",
    title: "Pan-India Expansion",
    description: "Onboarded 500+ verified advocates across High Courts of Delhi, Bombay, Allahabad, and Karnataka.",
    metric: "5,000+ Consultations",
  },
  {
    year: "2023",
    quarter: "Q1",
    title: "Launch of Virtual CFO & Tax Desk",
    description: "Expanded into comprehensive accounting, GST filing, and fractional CFO services for Indian startups.",
    metric: "1,200+ Active Startups",
  },
  {
    year: "2024",
    quarter: "Q4",
    title: "Anonymous Consultation & AI Vetting",
    description: "Pioneered confidential advisory and automated background credentials verification directly with Bar councils.",
    metric: "2,400+ Verified Partners",
  },
  {
    year: "2025",
    quarter: "Present",
    title: "National Advisory Network",
    description: "Serving over 50,000+ clients across 45+ cities with a 98.4% case satisfaction and resolution rate.",
    metric: "50,000+ Happy Clients",
  },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    id: "lead-1",
    name: "Senior Adv. Rajeshwar Sharma",
    role: "Co-Founder & Head of Legal Practice",
    qualification: "B.A. LL.B (NLSIU), LL.M (Criminal Jurisprudence)",
    experience: "18+ Years Experience",
    bio: "Former Senior Standing Counsel with 18+ years at the Supreme Court of India. Renowned for constitutional litigation and commercial arbitration.",
    image: "photo-1566492031773-4f4e44671857",
  },
  {
    id: "lead-2",
    name: "CA Ananya Deshmukh",
    role: "Co-Founder & Head of Financial Advisory",
    qualification: "FCA, DISA (ICAI), B.Com (H)",
    experience: "15+ Years Experience",
    bio: "Ex-PwC Partner specializing in cross-border corporate taxation, M&A due diligence, and startup valuation frameworks.",
    image: "photo-1567532939604-b6b5b0db2604",
  },
  {
    id: "lead-3",
    name: "Vikramaditya Singhania",
    role: "Chief Technology & Operations Officer",
    qualification: "B.Tech (IIT Delhi), MBA (INSEAD)",
    experience: "12+ Years Experience",
    bio: "Fintech innovator passionate about building secure, privacy-first legal tech platforms and seamless client-advisor workflows.",
    image: "photo-1539571696357-5a69c17a67c6",
  },
  {
    id: "lead-4",
    name: "Adv. Meera Sen-Gupta",
    role: "Head of Professional Compliance",
    qualification: "LL.B (Faculty of Law, DU)",
    experience: "14+ Years Experience",
    bio: "Oversees the rigorous 4-tier verification and background audit process for every advocate and CA onboarded onto CounselDesk.",
    image: "photo-1544005313-94ddf0286df2",
  },
];

export const WHY_DIFFERENT_ITEMS = [
  {
    title: "Direct Access to Specialists",
    description: "No dealing with junior paralegals. You speak directly with accredited, veteran advocates and chartered accountants.",
  },
  {
    title: "100% Verified Credentials",
    description: "Every partner's Bar Council enrollment or ICAI membership number is actively audited and verified.",
  },
  {
    title: "Ironclad Confidentiality",
    description: "Encrypted consultations, protected by statutory advocate-client privilege and non-disclosure guarantees.",
  },
  {
    title: "Transparent Fixed Pricing",
    description: "Flat-rate fee structures agreed upon before you consult. Zero unexpected hourly billing or surprise charges.",
  },
  {
    title: "Pan-India Multi-Court Reach",
    description: "Network spanning Supreme Court, 25 High Courts, 600+ District Courts, NCLT, and tax tribunals nationwide.",
  },
  {
    title: "Dedicated Client Concierge",
    description: "Our dedicated support team coordinates document reviews, scheduling, and follow-ups end-to-end.",
  },
];

export const COMPARISON_MATRIX = [
  {
    criteria: "Credential Verification",
    counselDesk: "4-Stage Audit (Bar/ICAI checks)",
    traditional: "Word of Mouth / Unverified",
    onlineDirectories: "Self-Reported / Zero Checks",
  },
  {
    criteria: "Pricing Transparency",
    counselDesk: "100% Fixed Upfront Flat Rates",
    traditional: "Opaque hourly/case billings",
    onlineDirectories: "Varies, often hidden fees",
  },
  {
    criteria: "Booking Speed",
    counselDesk: "Instant to Under 2 Hours",
    traditional: "Days to Weeks for Appointments",
    onlineDirectories: "Random callback delays",
  },
  {
    criteria: "Client Privilege & Privacy",
    counselDesk: "End-to-End Encrypted + NDA",
    traditional: "Physical paper risks",
    onlineDirectories: "Data sold to telemarketers",
  },
  {
    criteria: "Satisfaction Guarantee",
    counselDesk: "Free Replacement or Refund",
    traditional: "Non-refundable fees",
    onlineDirectories: "No guarantee or liability",
  },
];

export const IMPACT_METRICS: ImpactStat[] = [
  {
    value: "2,400+",
    label: "Accredited Partners",
    description: "Verified Advocates, Chartered Accountants, and Company Secretaries across 45+ cities.",
  },
  {
    value: "50,000+",
    label: "Clients Advised",
    description: "Individuals, family offices, and startups empowered with legal and tax clarity.",
  },
  {
    value: "₹45 Cr+",
    label: "Legal Cost Saved",
    description: "Saved by clients through transparent flat-rates vs traditional open-ended billing.",
  },
  {
    value: "98.4%",
    label: "Resolution Satisfaction",
    description: "Positive client reviews based on post-consultation audit scores.",
  },
];
