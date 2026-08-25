export interface SubService {
  id: string;
  name: string;
  description: string;
  priceRange: string;
  turnaround: string;
  deliverables: string[];
  popular?: boolean;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  image: string;
  subServices: SubService[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "legal",
    slug: "legal-services",
    title: "Legal Advisory & Litigation",
    tagline: "Expert Advocates & Legal Counsel Across Indian Courts",
    description: "Connect with vetted advocates for comprehensive legal consultations, contract drafting, property verification, and court representation across District Courts, High Courts, and Tribunals.",
    icon: "Scale",
    image: "photo-1589829545856-d10d557cf95f",
    subServices: [
      {
        id: "leg-1",
        name: "Online Legal Consultation",
        description: "Confidential 1-on-1 advice with specialized advocates on civil, criminal, marital, or property legal matters.",
        priceRange: "₹500 - ₹1,500 / session",
        turnaround: "Instant / Same Day",
        deliverables: ["45-min Video/Phone Call", "Actionable Legal Opinion", "Case Strategy Roadmap"],
        popular: true,
      },
      {
        id: "leg-2",
        name: "Contract & Agreement Vetting",
        description: "Comprehensive scrutiny of commercial agreements, employment contracts, NDAs, and MoUs to protect your rights.",
        priceRange: "₹1,499 - ₹4,999",
        turnaround: "24 - 48 Hours",
        deliverables: ["Clause-by-Clause Analysis", "Risk Assessment Report", "Draft Redlining & Edits"],
      },
      {
        id: "leg-3",
        name: "Property Title & Land Verification",
        description: "30-year search title investigation, encumbrance checks, and mutation scrutiny for residential and commercial purchases.",
        priceRange: "₹3,999 - ₹8,999",
        turnaround: "3 - 5 Days",
        deliverables: ["Search Title Report", "Sub-Registrar Verification", "Bank Due Diligence Readiness"],
        popular: true,
      },
      {
        id: "leg-4",
        name: "Court Litigation Representation",
        description: "Experienced trial and appellate representation in Civil Courts, High Courts, NCLT, and Consumer Forums.",
        priceRange: "Custom / Per Hearing",
        turnaround: "Case Basis",
        deliverables: ["Plaint/Written Statement Drafting", "Evidence Formulation", "Personal Court Appearance"],
      },
      {
        id: "leg-5",
        name: "Bail & Criminal Defense Advisory",
        description: "Urgent legal defense counsel for anticipatory bail, regular bail, FIR quashing, and cybercrime notices.",
        priceRange: "₹2,500 - ₹15,000",
        turnaround: "24 Hours Priority",
        deliverables: ["Urgent Petition Drafting", "Bail Application Filing", "Police Station Assistance"],
      },
      {
        id: "leg-6",
        name: "Consumer Court Dispute Filing",
        description: "Notice drafting and petition filing against defective goods, unfair trade practices, and builder possession delays.",
        priceRange: "₹1,999 - ₹5,999",
        turnaround: "48 Hours",
        deliverables: ["Legal Demand Notice", "District Forum Petition Draft", "Compensation Calculation"],
      },
    ],
  },
  {
    id: "taxation",
    slug: "tax-gst-services",
    title: "Taxation & GST Services",
    tagline: "Registered Chartered Accountants for Flawless Tax Optimization",
    description: "Get end-to-end assistance for individual and corporate income tax, GST registrations, monthly returns, scrutiny notices, and international DTAA compliance.",
    icon: "Calculator",
    image: "photo-1554224155-8d04cb21cd6c",
    subServices: [
      {
        id: "tax-1",
        name: "Income Tax Return (ITR) Filing",
        description: "Accurate return filing for salaried individuals, capital gains traders, professionals, and corporate entities.",
        priceRange: "₹499 - ₹3,499",
        turnaround: "24 - 48 Hours",
        deliverables: ["Computation Sheet", "ITR-V Acknowledgement", "Tax Saving Suggestions"],
        popular: true,
      },
      {
        id: "tax-2",
        name: "GST Registration & Monthly Filing",
        description: "Hassle-free GSTIN registration, GSTR-1, GSTR-3B filings, and reconciliation of Input Tax Credit (ITC).",
        priceRange: "₹999 / month or ₹1,499 one-time",
        turnaround: "2 - 4 Days",
        deliverables: ["GST Certificate", "Monthly Reconciliation", "Zero-Penalty Assurance"],
      },
      {
        id: "tax-3",
        name: "Income Tax Scrutiny & Notice Defense",
        description: "Expert CA replies for Section 143(1), 148, or 139(9) defective notice scrutiny from the IT Department.",
        priceRange: "₹2,499 - ₹7,999",
        turnaround: "48 - 72 Hours",
        deliverables: ["Assessment Notice Review", "Formal Reply Drafting", "E-Proceedings Submission"],
      },
      {
        id: "tax-4",
        name: "Cross-Border & DTAA Advisory",
        description: "Tax guidance for NRIs, foreign remittances (Form 15CA/15CB), and Double Taxation Avoidance Agreements.",
        priceRange: "₹3,500 - ₹9,999",
        turnaround: "3 - 5 Days",
        deliverables: ["Form 15CA/CB Certificate", "Foreign Tax Credit Structuring", "FEMA Compliance Guide"],
      },
    ],
  },
  {
    id: "business",
    slug: "business-consulting",
    title: "Business Setup & Corporate Advisory",
    tagline: "Strategic Consulting for Startups and Growing Enterprises",
    description: "Turn your business vision into reality with expert incorporation, investor term sheet vetting, capital structuring, and board-level advisory.",
    icon: "TrendingUp",
    image: "photo-1436450412740-6b988f486c6b",
    subServices: [
      {
        id: "biz-1",
        name: "Private Limited & LLP Incorporation",
        description: "Complete incorporation bundle with SPICe+, DIN, PAN/TAN, Digital Signatures, and MoA/AoA.",
        priceRange: "₹4,999 - ₹8,999 (all inclusive)",
        turnaround: "5 - 7 Days",
        deliverables: ["Certificate of Incorporation", "PAN & TAN Allocation", "Bank Account Facilitation"],
        popular: true,
      },
      {
        id: "biz-2",
        name: "Startup Pitch & Term Sheet Review",
        description: "Advisory on cap table structuring, convertible notes (SAFE/iSAFE), and angel/VC investment agreements.",
        priceRange: "₹4,500 - ₹12,000",
        turnaround: "2 - 3 Days",
        deliverables: ["SHA/SSA Redline", "Founder Rights Protection", "Valuation Benchmarking"],
      },
      {
        id: "biz-3",
        name: "FDI & FEMA Compliance Consulting",
        description: "Regulatory advisory for foreign investments, FC-GPR filings, and overseas direct investment (ODI) compliance.",
        priceRange: "₹6,000 - ₹18,000",
        turnaround: "5 - 10 Days",
        deliverables: ["RBI Single Master Form (SMF)", "Inward Remittance Advisory", "FEMA Audit Certificate"],
      },
      {
        id: "biz-4",
        name: "Corporate Restructuring & M&A Advisory",
        description: "Advisory on asset sales, business transfers (BTA), demergers, and joint venture documentation.",
        priceRange: "Custom Scope",
        turnaround: "10 - 20 Days",
        deliverables: ["Due Diligence Report", "Transaction Agreement", "NCLT Filing Guidance"],
      },
    ],
  },
  {
    id: "accounting",
    slug: "accounting-audit",
    title: "Accounting & Virtual CFO",
    tagline: "End-to-End Bookkeeping, Auditing & Financial Intelligence",
    description: "Maintain accurate accounts, meet statutory audit standards, and leverage on-demand CFO guidance without the overhead of full-time hiring.",
    icon: "FileSpreadsheet",
    image: "photo-1454165804606-c3d57bc86b40",
    subServices: [
      {
        id: "acc-1",
        name: "Statutory & Tax Audit Assistance",
        description: "Comprehensive review of balance sheets, profit & loss statements, and 3CD reports by independent CAs.",
        priceRange: "₹7,500 - ₹25,000",
        turnaround: "7 - 14 Days",
        deliverables: ["Audited Financial Statements", "Form 3CA/3CB Report", "Internal Controls Assessment"],
      },
      {
        id: "acc-2",
        name: "Virtual CFO Advisory",
        description: "Fractional CFO services for cash flow budgeting, MIS generation, burn-rate optimization, and investor reporting.",
        priceRange: "₹15,000 - ₹45,000 / month",
        turnaround: "Ongoing Monthly",
        deliverables: ["Monthly Board Deck", "Budget vs Actual Variance", "Working Capital Strategy"],
        popular: true,
      },
      {
        id: "acc-3",
        name: "Cloud Bookkeeping & Payroll Management",
        description: "Daily accounting on QuickBooks/Tally/Zoho, payroll computations, TDS deductions, and pay slip distribution.",
        priceRange: "₹3,500 - ₹9,500 / month",
        turnaround: "Weekly Updates",
        deliverables: ["General Ledger Maintenance", "TDS & PF/ESI Calculation", "Monthly P&L Report"],
      },
      {
        id: "acc-4",
        name: "Net Worth & Financial Valuation Certificates",
        description: "CA-certified net worth reports for visa applications, government tenders, and bank credit facilities.",
        priceRange: "₹1,999 - ₹4,999",
        turnaround: "24 - 48 Hours",
        deliverables: ["Official CA Signed Certificate", "UDIN Verification", "Supporting Asset Schedule"],
      },
    ],
  },
  {
    id: "compliance",
    slug: "regulatory-compliance",
    title: "Annual Compliance & Secretarial Services",
    tagline: "Maintain 100% Legal & Regulatory Adherence Without Surprises",
    description: "Ensure your company stays penalty-free with timely ROC filings, board meeting secretarial records, labor law adherence, and statutory registers.",
    icon: "ShieldCheck",
    image: "photo-1497366216548-37526070297c",
    subServices: [
      {
        id: "comp-1",
        name: "Annual ROC Filing Package (AOC-4 & MGT-7)",
        description: "Yearly secretarial compliance package including balance sheet filing, annual return, and director KYC (DIR-3 KYC).",
        priceRange: "₹4,999 - ₹9,999 / year",
        turnaround: "3 - 5 Days",
        deliverables: ["MCA E-filing Receipts", "Director KYC Update", "Board Resolution Drafts"],
        popular: true,
      },
      {
        id: "comp-2",
        name: "Labor Law, PF & ESI Registrations",
        description: "Registration and monthly compliance under EPF, ESIC, Professional Tax, and Shops & Establishment Acts.",
        priceRange: "₹1,999 one-time + monthly filing",
        turnaround: "2 - 4 Days",
        deliverables: ["EPF/ESIC Registration Code", "Monthly Challan Generation", "Annual Return Filing"],
      },
      {
        id: "comp-3",
        name: "Company Secretarial Support & Minutes",
        description: "Drafting notices, agendas, minutes of Board and AGM meetings, and maintenance of statutory registers.",
        priceRange: "₹2,500 - ₹6,000 / quarter",
        turnaround: "48 Hours",
        deliverables: ["AGM/EGM Minutes Drafting", "Register of Members Update", "Compliance Certificate"],
      },
      {
        id: "comp-4",
        name: "Pollution & Environmental Clearances (CPCB/SPCB)",
        description: "Consent to Establish (CTE) and Consent to Operate (CTO) filing for manufacturing and commercial setups.",
        priceRange: "Custom Scope",
        turnaround: "10 - 20 Days",
        deliverables: ["Environmental Impact Brief", "SPCB Portal Application", "Liaison & Consent Tracking"],
      },
    ],
  },
  {
    id: "specialized",
    slug: "specialized-services",
    title: "Specialized & Intellectual Property (IP) Services",
    tagline: "Protect Your Brand, Innovations & Cross-Border Assets",
    description: "Specialized legal solutions including Trademark and Patent filings, NRI property governance, Will and Trust execution, and international apostille attestations.",
    icon: "BadgeCheck",
    image: "photo-1486406146926-c627a92ad1ab",
    subServices: [
      {
        id: "spec-1",
        name: "Trademark Registration & Search Report",
        description: "Comprehensive public search, trademark class selection, filing Form TM-A, and handling examination objections.",
        priceRange: "₹1,499 + Govt Fees",
        turnaround: "24 Hours for Filing",
        deliverables: ["Prior Art Search Report", "Official TM Application Number", "Objection Advisory Support"],
        popular: true,
      },
      {
        id: "spec-2",
        name: "NRI Legal & Asset Management in India",
        description: "Specialized assistance for non-resident Indians managing inheritance, property sale, PoA drafting, and tenant disputes.",
        priceRange: "₹3,500 - ₹15,000",
        turnaround: "Case Basis",
        deliverables: ["Special Power of Attorney Draft", "Indian Bank Account Liaison", "Property Physical Audit"],
        popular: true,
      },
      {
        id: "spec-3",
        name: "Will Drafting & Estate Succession Planning",
        description: "Legally sound will drafting, family trust constitution, and codicil preparation to ensure seamless wealth transfer.",
        priceRange: "₹2,999 - ₹8,999",
        turnaround: "3 - 5 Days",
        deliverables: ["Customized Will Document", "Registration Guidelines", "Witness & Medical Certificate Guide"],
      },
      {
        id: "spec-4",
        name: "Apostille, Notarization & Document Attestation",
        description: "Ministry of External Affairs (MEA) apostille and embassy legalizations for foreign work visas and business expansions.",
        priceRange: "₹999 - ₹3,999",
        turnaround: "3 - 7 Days",
        deliverables: ["Notary Attestation", "State Home Dept Authentication", "MEA Apostille Sticker"],
      },
    ],
  },
];

export interface PricingTier {
  id: string;
  name: string;
  category: string;
  price: string;
  billing: string;
  description: string;
  deliverables: string[];
  sla: string;
  popular?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "p-legal",
    name: "Standard Legal Advisory",
    category: "Legal",
    price: "₹999",
    billing: "per session",
    description: "Ideal for individual disputes, contract vetting, or quick legal opinions.",
    sla: "24 Hours",
    deliverables: [
      "45-min Direct Advocate Call",
      "Document review up to 10 pages",
      "Written Opinion Summary",
      "Next Action Step Checklist",
    ],
  },
  {
    id: "p-tax",
    name: "Individual & SME Tax Pack",
    category: "Tax & GST",
    price: "₹1,499",
    billing: "one-time / filing",
    description: "Designed for professionals, freelancers, and small businesses filing ITR & GST.",
    sla: "48 Hours",
    popular: true,
    deliverables: [
      "Full ITR filing with capital gains",
      "Tax saving deduction optimization",
      "Notice defense check",
      "Dedicated Chartered Accountant",
    ],
  },
  {
    id: "p-startup",
    name: "Startup Incorporation Bundle",
    category: "Business Setup",
    price: "₹6,999",
    billing: "all-inclusive",
    description: "Complete Private Limited setup with name reservation, DIN, PAN, TAN & MoA/AoA.",
    sla: "5 - 7 Days",
    popular: true,
    deliverables: [
      "Pvt Ltd / LLP Incorporation",
      "2 Director DIN & Digital Signatures (DSC)",
      "Certificate of Incorporation",
      "Free 3-Month GST Filing",
    ],
  },
  {
    id: "p-cfo",
    name: "Virtual CFO & Growth Retainer",
    category: "Corporate Retainer",
    price: "₹19,999",
    billing: "per month",
    description: "Full-suite financial intelligence, monthly bookkeeping, ROC & tax compliance.",
    sla: "Priority Dedicated Support",
    deliverables: [
      "Monthly MIS & Cash Flow Budgeting",
      "Full Bookkeeping & Payroll Oversight",
      "Unlimited CA & Legal Consultations",
      "ROC & GST Returns included",
    ],
  },
];

export const SERVICES_FAQS = [
  {
    question: "How do I choose between a Lawyer, Chartered Accountant, or Consultant?",
    answer: "If you need assistance with disputes, litigation, contracts, or property legality, select Legal Services. If your matter concerns taxes, GST, financial auditing, or balance sheets, choose Taxation/Accounting. For company formation, startup fundraising, or regulatory compliances, choose Business Consultation.",
  },
  {
    question: "Are the consultation fees fixed or will there be surprise charges?",
    answer: "All fees displayed on CounselDesk are 100% transparent flat-rates. You will never be charged hidden commissions. For complex litigation requiring court appearances, advocates provide a written scope of work and stage-wise fee quote upfront.",
  },
  {
    question: "How quickly can I consult with an expert after booking?",
    answer: "Most advisory sessions can be booked within 2 hours or same-day depending on the expert's calendar. For urgent matters such as police notices or bail petitions, our emergency priority desk matches you within 30 minutes.",
  },
  {
    question: "Is my consultation confidential and protected by professional privilege?",
    answer: "Yes. All communications on CounselDesk are governed by strict confidentiality obligations and client-advocate privilege under Section 126 of the Indian Evidence Act. Documents are stored in encrypted cloud storage.",
  },
  {
    question: "What if I am not satisfied with my consultation?",
    answer: "We stand by our quality. If a session fails to meet professional standards due to technical issues or consultant unavailability, our Client Protection Policy guarantees a free replacement consultation with another senior expert or a full refund.",
  },
];
