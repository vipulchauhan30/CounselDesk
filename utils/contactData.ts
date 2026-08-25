export interface OfficeLocation {
  id: string;
  city: string;
  title: string;
  address: string;
  landmark: string;
  phone: string;
  email: string;
  hours: string;
  type: string;
  coordinates: string;
}

export interface ContactMethod {
  id: string;
  title: string;
  subtitle: string;
  actionText: string;
  link: string;
  icon: string;
  badge: string;
}

export const CONTACT_METHODS: ContactMethod[] = [
  {
    id: "m-phone",
    title: "Toll-Free National Helpline",
    subtitle: "Instant connection for consultation bookings and emergency guidance.",
    actionText: "1800 555 9876",
    link: "tel:18005559876",
    icon: "Phone",
    badge: "Available 24/7",
  },
  {
    id: "m-whatsapp",
    title: "WhatsApp Priority Desk",
    subtitle: "Quick document dispatch and real-time consultation coordination.",
    actionText: "+91 98765 43210",
    link: "https://wa.me/919876543210",
    icon: "MessageSquare",
    badge: "< 5 Min Response",
  },
  {
    id: "m-email",
    title: "Official Legal & Tax Inquiries",
    subtitle: "Send RFP briefs, court notices, or commercial partnership queries.",
    actionText: "counsel@counseldesk.in",
    link: "mailto:counsel@counseldesk.in",
    icon: "Mail",
    badge: "Same Day SLA",
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "off-delhi",
    city: "New Delhi",
    title: "National Headquarters & Supreme Court Chambers",
    address: "Tower B, 7th Floor, Worldmark 1, Aerocity, New Delhi, Delhi 110037",
    landmark: "Near Supreme Court & Delhi High Court Liaison Desks",
    phone: "+91 11 4567 8900",
    email: "delhi@counseldesk.in",
    hours: "Mon - Sat: 9:00 AM - 8:00 PM IST",
    type: "HQ & Supreme Court Registry",
    coordinates: "28.5494, 77.1216",
  },
  {
    id: "off-mumbai",
    city: "Mumbai",
    title: "Financial & Corporate Advisory Center",
    address: "One BKC, 11th Floor, C Wing, G Block, Bandra Kurla Complex, Mumbai 400051",
    landmark: "Directly opposite NSE & SEBI Headquarters",
    phone: "+91 22 6789 0123",
    email: "mumbai@counseldesk.in",
    hours: "Mon - Sat: 9:30 AM - 7:30 PM IST",
    type: "M&A, Tax & NCLT Desk",
    coordinates: "19.0664, 72.8687",
  },
  {
    id: "off-bengaluru",
    city: "Bengaluru",
    title: "Technology, Startup & IP Innovation Desk",
    address: "Prestige Meridian II, 6th Floor, MG Road, Bengaluru, Karnataka 560001",
    landmark: "Near High Court of Karnataka & Startup Hub",
    phone: "+91 80 4321 0987",
    email: "bengaluru@counseldesk.in",
    hours: "Mon - Sat: 9:00 AM - 8:00 PM IST",
    type: "Startup, IP & Virtual CFO Hub",
    coordinates: "12.9756, 77.6066",
  },
];

export const CONSULTATION_DOMAINS = [
  "Legal Dispute / Litigation / Bail",
  "Contract & Property Title Vetting",
  "Income Tax, ITR & Scrutiny Notice",
  "GST Registration & Filing Audit",
  "Pvt Ltd / LLP Startup Incorporation",
  "Virtual CFO & Monthly Bookkeeping",
  "Trademark, Patent & Copyright (IP)",
  "NRI Legal & Inheritance Advisory",
  "General / Other Inquiry",
];

export const URGENCY_LEVELS = [
  { id: "normal", label: "Standard (Within 24 Hours)", description: "Routine inquiries, tax planning, contract review" },
  { id: "urgent", label: "Urgent Priority (Within 4 Hours)", description: "Pending court hearing, ROC deadline, active negotiation" },
  { id: "emergency", label: "Emergency 24/7 (Within 30 Mins)", description: "Police summons, bail petition, immediate bank freeze" },
];

export const CONTACT_FAQS = [
  {
    question: "How quickly will an advocate or CA review my submitted inquiry?",
    answer: "For standard inquiries, our senior advisory team matches your case with a specialist within 2 to 4 business hours. If you select 'Emergency Priority', your brief is routed to our on-call Supreme Court/High Court litigation panel within 30 minutes.",
  },
  {
    question: "Are the documents I upload through the contact form secure?",
    answer: "Yes. All uploaded files (PDFs, DOCs, Scans) are encrypted using 256-bit AES encryption at rest and in transit. Your documents are strictly protected under Section 126 of the Indian Evidence Act and are accessible solely by your assigned practitioner.",
  },
  {
    question: "Can I schedule an in-person meeting at your Delhi, Mumbai, or Bengaluru chambers?",
    answer: "Yes. In-person chamber consultations can be arranged after an initial conflict check and appointment confirmation. Simply select your preferred office location when filling out the consultation form.",
  },
  {
    question: "Do you charge a consultation fee for the initial query evaluation?",
    answer: "Our preliminary case intake and expert matching is 100% free. Once we assess the scope of work, we provide a transparent, flat-rate fee quote for the formal consultation or legal representation before any charges are incurred.",
  },
];
