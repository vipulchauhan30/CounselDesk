// Theme Color Palette
export const COLORS = {
  primaryBlue: "#1e3a8a",
  accentGold: "#d4af37",
  slateDark: "#1f2937",
  slateLight: "#f3f4f6",
  successGreen: "#059669",
  dangerRed: "#dc2626",
  white: "#ffffff",
};

// Practice Areas
export const PRACTICE_AREAS = [
  { id: "civil", name: "Civil Law", path: "/practice-areas/civil" },
  { id: "criminal", name: "Criminal Law", path: "/practice-areas/criminal" },
  { id: "corporate", name: "Corporate Law", path: "/practice-areas/corporate" },
  { id: "family", name: "Family Law", path: "/practice-areas/family" },
  { id: "property", name: "Property Law", path: "/practice-areas/property" },
  { id: "taxation", name: "Taxation Advisory", path: "/practice-areas/taxation" },
  { id: "gst", name: "GST Services", path: "/practice-areas/gst" },
  { id: "ip", name: "Intellectual Property", path: "/practice-areas/ip" },
  { id: "employment", name: "Employment Law", path: "/practice-areas/employment" },
  { id: "consumer", name: "Consumer Law", path: "/practice-areas/consumer" },
];

// Professional Categories for Landing Page Section 3
export const PROFESSIONAL_CATEGORIES = [
  {
    title: "Lawyers",
    image: "photo-1589829545856-d10d557cf95f", // Courtroom/Law theme
    description: "Connect with certified advocates representing civil, criminal, corporate, and family disputes across Indian courts.",
    count: "2,400+ Professionals",
    buttonText: "View Lawyers",
  },
  {
    title: "Chartered Accountants",
    image: "photo-1454165804606-c3d57bc86b40", // Finance/Laptop theme
    description: "Get advice from registered CAs for tax planning, GST filings, company auditing, and financial structuring.",
    count: "1,800+ Professionals",
    buttonText: "View CAs",
  },
  {
    title: "Consultants",
    image: "photo-1551836022-d5d88e9218df", // Business Consultant theme
    description: "Strategize business setup, regulatory compliances, and market scale-up plans with industry specialists.",
    count: "1,200+ Professionals",
    buttonText: "View Consultants",
  },
];

// Featured Professionals
export const FEATURED_PROFESSIONALS = [
  {
    id: "p1",
    name: "Adv. Rajesh K. Sharma",
    type: "Lawyer",
    image: "photo-1566492031773-4f4e44671857", // Indian Senior Advocate
    qualification: "BA LLB (Hons), LLM",
    experience: "15+ years",
    practiceAreas: ["Corporate Law", "Intellectual Property", "Civil Disputes"],
    location: "New Delhi",
    fee: "₹1,500",
    rating: 4.9,
    reviewsCount: 340,
    consultationModes: ["Online", "Phone", "In-Person"],
  },
  {
    id: "p2",
    name: "CA Ananya R. Patel",
    type: "CA",
    image: "photo-1567532939604-b6b5b0db2604", // Indian Female CA Partner
    qualification: "FCA, DISA (ICAI)",
    experience: "10+ years",
    practiceAreas: ["GST Advisory", "Corporate Audit", "Tax Planning"],
    location: "Mumbai",
    fee: "₹1,200",
    rating: 4.8,
    reviewsCount: 220,
    consultationModes: ["Online", "Phone"],
  },
  {
    id: "p3",
    name: "Vikram R. Malhotra",
    type: "Consultant",
    image: "photo-1539571696357-5a69c17a67c6", // Indian Corporate Consultant
    qualification: "MBA (IIM Ahmedabad)",
    experience: "12+ years",
    practiceAreas: ["Business Setup", "FDI Regulation", "Startup Scaling"],
    location: "Bengaluru",
    fee: "₹2,000",
    rating: 4.9,
    reviewsCount: 180,
    consultationModes: ["Online", "In-Person"],
  },
  {
    id: "p4",
    name: "Adv. Meera Sen",
    type: "Lawyer",
    image: "photo-1544005313-94ddf0286df2", // Indian Female High Court Advocate
    qualification: "LLB, LLM (National Law School)",
    experience: "8+ years",
    practiceAreas: ["Property Law", "Family Disputes", "Consumer Court"],
    location: "Kolkata",
    fee: "₹1,000",
    rating: 4.7,
    reviewsCount: 110,
    consultationModes: ["Online", "Phone"],
  },
];

// Reusable Services Data
export const SERVICES = [
  {
    id: "s1",
    title: "Legal Consultation",
    description: "Talk to expert advocates for civil, criminal, family, property, and constitutional legal matters.",
    image: "photo-1450133064473-71024230f91b",
    link: "/services/legal-consultation",
  },
  {
    id: "s2",
    title: "Document Review",
    description: "Get contracts, agreements, sale deeds, and legal drafts vetted by experienced attorneys before signing.",
    image: "photo-1486406146926-c627a92ad1ab",
    link: "/services/document-review",
  },
  {
    id: "s3",
    title: "Tax & GST Services",
    description: "File Income Tax returns, register for GST, respond to notices, and optimize corporate tax compliance.",
    image: "photo-1544377193-33dcf4d68fb5",
    link: "/services/tax-gst",
  },
  {
    id: "s4",
    title: "Business Consultation",
    description: "Get strategic guidance on company incorporation, fundraising compliance, IP protection, and scaling.",
    image: "photo-1436450412740-6b988f486c6b",
    link: "/services/business-consultation",
  },
  {
    id: "s5",
    title: "Compliance Services",
    description: "Maintain annual ROC compliance, board filings, labor law adherence, and corporate secretarial duties.",
    image: "photo-1497366216548-37526070297c",
    link: "/services/compliance-services",
  },
  {
    id: "s6",
    title: "Representation Assistance",
    description: "Obtain experienced trial representation in District Courts, High Courts, Tribunals, and NCLT.",
    image: "photo-1505664194779-8beaceb93744",
    link: "/services/representation-assistance",
  },
];

// Why CounselDesk Features List
export const WHY_CHOOSE_US = [
  {
    title: "Verified Professionals",
    description: "Every Lawyer, CA, and Consultant goes through strict credential and registration checks before onboarding.",
    icon: "ShieldCheck",
  },
  {
    title: "Easy Booking Process",
    description: "Select, compare, and instantly book slots matching your schedule in under 3 minutes.",
    icon: "CalendarCheck",
  },
  {
    title: "Transparent Pricing",
    description: "Flat hourly consultation rates with zero hidden charges or surprise commissions.",
    icon: "CreditCard",
  },
  {
    title: "Personalized Guidance",
    description: "We handpick experts based on specific industry regulations and locations matching your case.",
    icon: "Users",
  },
  {
    title: "Secure & Confidential",
    description: "All client documents and advice history are protected by enterprise-grade encryption standard.",
    icon: "Lock",
  },
  {
    title: "24/7 Support Available",
    description: "Dedicated case support managers are available around the clock to assist you with scheduling and updates.",
    icon: "PhoneCall",
  },
];

// How It Works Steps
export const HOW_IT_WORKS = [
  {
    number: "1",
    title: "Tell Us Your Requirement",
    description: "Specify your field—whether Legal, Taxation, or General Advisory—and describe what you need assistance with.",
    icon: "ClipboardList",
  },
  {
    number: "2",
    title: "Find the Right Professional",
    description: "Browse detailed profiles of verified advocates and accountants, filter by rating, experience, and fee.",
    icon: "SearchCode",
  },
  {
    number: "3",
    title: "Book a Consultation",
    description: "Choose a date, select your preferred consultation mode (video call, phone call, or office visit) and book.",
    icon: "Calendar",
  },
  {
    number: "4",
    title: "Get Professional Guidance",
    description: "Connect securely with your consultant, share documents, and resolve queries with actionable next steps.",
    icon: "MessageSquareText",
  },
];

// Experience Stats
export const STATS = [
  { value: 2400, label: "Professional Members", suffix: "+", icon: "UsersRound" },
  { value: 15000, label: "Completed Consultations", suffix: "+", icon: "CheckSquare" },
  { value: 50000, label: "Happy Clients", suffix: "+", icon: "Smile" },
  { value: 10, label: "Years Avg Experience", suffix: "+", icon: "Milestone" },
  { value: 4.9, label: "Average Rating", suffix: "", icon: "Star" },
];

// Testimonials Data
export const TESTIMONIALS = [
  {
    name: "Amitabh Sen",
    type: "Business Owner (Kolkata)",
    rating: 5,
    text: "CounselDesk helped us find the right CA for our complicated trademark and export GST structuring. The corporate compliance advice was outstanding and extremely straightforward.",
    image: "photo-1507003211169-0a1dd7228f2d",
    date: "12 August 2026",
  },
  {
    name: "Dr. Shruti Nair",
    type: "Individual Client (Chennai)",
    rating: 5,
    text: "Getting property documentation reviewed before signing was a breeze. The attorney on CounselDesk identified two critical clauses that could have put my flat registration at risk. Highly recommended!",
    image: "photo-1573497019940-1c28c88b4f3e",
    date: "28 July 2026",
  },
  {
    name: "Siddharth Mehta",
    type: "Startup Founder (Bengaluru)",
    rating: 5,
    text: "The startup consultation was precise. Within one call, we got legal and compliance requirements sorted. The fee structure was transparent, and the follow-ups were handled professionally.",
    image: "photo-1500648767791-00dcc994a43e",
    date: "05 August 2026",
  },
  {
    name: "Rajeshwari Deshmukh",
    type: "Managing Director (Mumbai)",
    rating: 5,
    text: "Navigating cross-border M&A contracts and NCLT filings was seamless with CounselDesk's senior corporate counsel. Their attention to detail saved us months of regulatory back-and-forth.",
    image: "photo-1573496359142-b8d87734a5a2",
    date: "18 August 2026",
  },
  {
    name: "Vikramaditya Rathore",
    type: "Real Estate Developer (Jaipur)",
    rating: 5,
    text: "Their High Court property dispute counsel was exceptional. They drafted our summary stay petition in record time and secured our title rights with zero ambiguity.",
    image: "photo-1560250097-0b93528c311a",
    date: "10 August 2026",
  },
  {
    name: "Pooja Singhal",
    type: "E-Commerce Founder (Delhi NCR)",
    rating: 5,
    text: "CounselDesk connected us to a top-tier IP attorney who resolved our international trademark dispute within two weeks. Exceptional professionalism and transparent pricing!",
    image: "photo-1580489944761-15a19d654956",
    date: "02 August 2026",
  },
];

// Knowledge Hub articles
export const ARTICLES = [
  {
    category: "Legal Tips",
    title: "Understanding Indian RERA Act: Essential Guide for New Home Buyers",
    description: "Know your legal rights under RERA, how to verify builder registrations, and steps to file disputes.",
    image: "photo-1582407947304-fd86f028f716", // House/building
    date: "August 20, 2026",
    link: "/knowledge-hub/rera-guide",
  },
  {
    category: "Tax Guide",
    title: "GST Filing Rules in FY 2026-27: Critical Changes for Small Businesses",
    description: "Learn how the latest GST council amendments affect ITC claims, e-invoicing limits, and filing timelines.",
    image: "photo-1554224155-8d04cb21cd6c", // Finance/Graph
    date: "August 15, 2026",
    link: "/knowledge-hub/gst-changes-2026",
  },
  {
    category: "Business Setup",
    title: "Choosing Between LLP and Private Limited Company: Pros & Cons",
    description: "A comprehensive comparative breakdown of compliance costs, taxation, and startup funding feasibility.",
    image: "photo-1512418490979-91795993396f", // Office team discussion
    date: "August 10, 2026",
    link: "/knowledge-hub/llp-vs-pvt-ltd",
  },
];

// FAQ items
export const FAQS = [
  {
    question: "How does CounselDesk verify the profiles of professionals?",
    answer: "Every Lawyer, Chartered Accountant, and Consultant goes through a strict verification process. We cross-verify advocate Bar Council IDs, CA membership numbers with ICAI, and consultant track records. Verification badges are only issued after successful confirmation.",
  },
  {
    question: "What are the modes of consultation available?",
    answer: "You can select from three convenient modes depending on the professional's profile: Secure Online Video Meeting, Phone Consultation, or In-Person Office Visit. The rates and availability are clearly displayed on each profile.",
  },
  {
    question: "Is my data and consultation detail kept confidential?",
    answer: "Absolutely. Confidentiality is our top priority. All messages, documents shared, and consultation video meetings are fully encrypted. We adhere strictly to Indian professional privilege standards and data safety rules.",
  },
  {
    question: "What happens if I need to reschedule or cancel my booking?",
    answer: "You can reschedule or cancel your consultation up to 4 hours before the session directly through your dashboard. Full refunds are processed for cancellations made within this window, and funds are returned in 5-7 working days.",
  },
  {
    question: "How are consultation fees determined on the platform?",
    answer: "Professionals set their own fees based on their qualifications and experience. CounselDesk ensures transparent pricing with no extra markup, and fees start from as low as ₹500 for general advisory calls.",
  },
];
