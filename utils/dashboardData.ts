export interface DashboardConsultation {
  id: string;
  docketNumber: string;
  professionalName: string;
  professionalRole: string;
  professionalImage: string;
  mode: "video" | "phone" | "in-person";
  date: string;
  time: string;
  status: "upcoming" | "in-progress" | "completed" | "cancelled";
  fee: number;
  meetingLink?: string;
  summaryNotes?: string;
  domain: string;
}

export interface VaultDocument {
  id: string;
  title: string;
  category: "Contract" | "Notice" | "ITR Filing" | "Corporate";
  fileSize: string;
  uploadDate: string;
  encryptionStatus: "256-Bit Encrypted";
  uploadedBy: string;
}

export interface BillingInvoice {
  id: string;
  invoiceNumber: string;
  date: string;
  description: string;
  professionalName: string;
  amount: number;
  gstAmount: number;
  totalPaid: number;
  paymentMethod: string;
  status: "Paid" | "Refunded" | "Pending";
}

export const CURRENT_USER = {
  name: "Vikram Malhotra",
  email: "vikram.malhotra@zenithtech.in",
  phone: "+91 98102 45890",
  company: "ZenithTech Solutions Pvt Ltd",
  city: "Gurugram, NCR",
  role: "Client",
  avatar: "photo-1507003211169-0a1dd7228f2d",
  verified: true,
};

export const MOCK_CONSULTATIONS: DashboardConsultation[] = [
  {
    id: "c-101",
    docketNumber: "CD-2024-8921",
    professionalName: "Adv. Rajeshwar Sharma",
    professionalRole: "Senior Supreme Court Advocate",
    professionalImage: "photo-1560250097-0b93528c311a",
    mode: "video",
    date: "Today, 4:30 PM",
    time: "45 Mins Session",
    status: "upcoming",
    fee: 1500,
    meetingLink: "https://meet.counseldesk.in/room/CD-8921-ENCRYPTED",
    domain: "Property Dispute & Injunction Defense",
  },
  {
    id: "c-102",
    docketNumber: "CD-2024-7640",
    professionalName: "CA Ananya Deshmukh",
    professionalRole: "FCA, M&A Tax Specialist",
    professionalImage: "photo-1573496359142-b8d87734a5a2",
    mode: "video",
    date: "Aug 28, 2024 • 11:00 AM",
    time: "45 Mins Session",
    status: "upcoming",
    fee: 2000,
    meetingLink: "https://meet.counseldesk.in/room/CD-7640-ENCRYPTED",
    domain: "Angel Tax & Section 56(2)(viib) Exemption",
  },
  {
    id: "c-103",
    docketNumber: "CD-2024-5192",
    professionalName: "Adv. Meera Sen-Gupta",
    professionalRole: "Commercial Mediator",
    professionalImage: "photo-1580489944761-15a19d654956",
    mode: "phone",
    date: "Aug 10, 2024",
    time: "30 Mins Call",
    status: "completed",
    fee: 1200,
    summaryNotes: "Vendor non-disclosure clause vetted. Recommended adding mutual indemnity cap at 100% of contract value.",
    domain: "Vendor Master Service Agreement Vetting",
  },
  {
    id: "c-104",
    docketNumber: "CD-2024-4820",
    professionalName: "CA Siddharth Mehta",
    professionalRole: "GST Audit Partner",
    professionalImage: "photo-1500648767791-00dcc994a43e",
    mode: "video",
    date: "July 22, 2024",
    time: "45 Mins Session",
    status: "completed",
    fee: 999,
    summaryNotes: "Form DRC-01 reply drafted. Reconciled 2A vs 3B input tax credits with supplier e-way bills.",
    domain: "GST DRC-01 Scrutiny Notice Defense",
  },
];

export const MOCK_VAULT_DOCUMENTS: VaultDocument[] = [
  {
    id: "doc-1",
    title: "Master Services Agreement (ZenithTech vs CloudOps)",
    category: "Contract",
    fileSize: "2.4 MB",
    uploadDate: "Aug 10, 2024",
    encryptionStatus: "256-Bit Encrypted",
    uploadedBy: "Vikram Malhotra",
  },
  {
    id: "doc-2",
    title: "GST Form DRC-01 Notice & Reply Docket",
    category: "Notice",
    fileSize: "4.8 MB",
    uploadDate: "July 20, 2024",
    encryptionStatus: "256-Bit Encrypted",
    uploadedBy: "CA Siddharth Mehta",
  },
  {
    id: "doc-3",
    title: "FY 2023-24 Corporate ITR-6 Computation Sheet",
    category: "ITR Filing",
    fileSize: "1.1 MB",
    uploadDate: "July 15, 2024",
    encryptionStatus: "256-Bit Encrypted",
    uploadedBy: "Vikram Malhotra",
  },
  {
    id: "doc-4",
    title: "Certified True Copy - Board Resolution for Bank Account",
    category: "Corporate",
    fileSize: "850 KB",
    uploadDate: "June 30, 2024",
    encryptionStatus: "256-Bit Encrypted",
    uploadedBy: "Vikram Malhotra",
  },
];

export const MOCK_INVOICES: BillingInvoice[] = [
  {
    id: "inv-1",
    invoiceNumber: "INV-CD-2024-8921",
    date: "Aug 24, 2024",
    description: "45-min Video Consultation - Property Law",
    professionalName: "Adv. Rajeshwar Sharma",
    amount: 1271.19,
    gstAmount: 228.81,
    totalPaid: 1500.0,
    paymentMethod: "UPI (HDFC Bank)",
    status: "Paid",
  },
  {
    id: "inv-2",
    invoiceNumber: "INV-CD-2024-7640",
    date: "Aug 23, 2024",
    description: "M&A Tax Advisory Session",
    professionalName: "CA Ananya Deshmukh",
    amount: 1694.92,
    gstAmount: 305.08,
    totalPaid: 2000.0,
    paymentMethod: "Corporate Credit Card",
    status: "Paid",
  },
  {
    id: "inv-3",
    invoiceNumber: "INV-CD-2024-5192",
    date: "Aug 10, 2024",
    description: "Contract Vetting Consultation",
    professionalName: "Adv. Meera Sen-Gupta",
    amount: 1016.95,
    gstAmount: 183.05,
    totalPaid: 1200.0,
    paymentMethod: "NetBanking (ICICI)",
    status: "Paid",
  },
];
