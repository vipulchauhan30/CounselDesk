import mongoose from "mongoose";
import connectToDatabase from "./mongodb";
import Service from "@/models/Service";
import Blog from "@/models/Blog";
import Case from "@/models/Case";
import Enquiry from "@/models/Enquiry";
import Professional from "@/models/Professional";

// Initial seed records for first-time MongoDB initialization
export const SEED_SERVICES = [
  {
    title: "Civil & Commercial Litigation",
    category: "Legal",
    description: "Representation in High Court, City Civil Courts, Injunctions, and Property Title disputes.",
    fee: "₹2,500",
    turnaroundTime: "24-48 Hours",
    image: "/images/hero/gavel.jpg",
    featured: true,
    deliverables: ["Plaint/Petition Drafting", "Vakalatnama & Court Filing", "Urgent Interim Relief Hearing"],
  },
  {
    title: "Company Incorporation & MCA Compliance",
    category: "Corporate",
    description: "End-to-end Private Limited registration, Director DIN, MOA/AOA drafting, and annual filings.",
    fee: "₹4,999",
    turnaroundTime: "3-5 Business Days",
    image: "/images/hero/courtroom.jpg",
    featured: true,
    deliverables: ["Name Approval (RUN)", "DSC & SPICe+ Filing", "PAN, TAN & Bank Account Setup"],
  },
  {
    title: "GST Assessment & Notice Dispute Resolution",
    category: "Taxation",
    description: "Appeals against Section 73/74 demand notices, GST audit reconciliation, and tribunal representation.",
    fee: "₹3,000",
    turnaroundTime: "48 Hours",
    image: "/images/hero/law-books.jpg",
    featured: false,
    deliverables: ["Notice Vetting & Legal Reply", "Input Tax Credit Reconciliation", "Appellate Authority Representation"],
  },
  {
    title: "Trademark Registration & IP Protection",
    category: "Regulatory",
    description: "Comprehensive TM search, class determination, application filing, and objection hearing defense.",
    fee: "₹2,000",
    turnaroundTime: "24 Hours",
    image: "/images/hero/statue.jpg",
    featured: true,
    deliverables: ["National TM Search Report", "Online TM-A Filing", "Examination Report Response"],
  },
];

export const SEED_BLOGS = [
  {
    title: "Understanding Indian RERA Act: Essential Guide for New Home Buyers",
    slug: "understanding-rera-act-guide-home-buyers",
    category: "Property Law",
    author: "Adv. Rajesh Varma",
    authorRole: "Senior Real Estate Counsel",
    date: "14 August 2026",
    readTime: "6 min read",
    coverImage: "/images/hero/law-books.jpg",
    excerpt: "Key statutory safeguards under Section 18 of RERA regarding possession timelines, carpet area definitions, and builder dispute forums.",
    content: "The Real Estate (Regulation and Development) Act, 2016 (RERA) revolutionized Indian property transactions by mandating transparent disclosure, escrow accounts for construction funds, and stringent penalties for delays.",
    tags: ["RERA", "Property Law", "Real Estate"],
    published: true,
  },
  {
    title: "Navigating GST Invoicing & Input Tax Credit (ITC) Rules in 2026",
    slug: "navigating-gst-invoicing-itc-rules-2026",
    category: "Taxation & GST",
    author: "CA Sanjay Singhania",
    authorRole: "Taxation & Regulatory Lead",
    date: "08 August 2026",
    readTime: "5 min read",
    coverImage: "/images/hero/courtroom.jpg",
    excerpt: "Comprehensive roadmap for reconciling GSTR-2B, handling Section 16(4) time-limit compliance, and responding to mismatch scrutiny notices.",
    content: "Input Tax Credit reconciliation requires precise electronic invoice matching with suppliers. Ensure periodic audit reconciliations to avoid interest liabilities under Section 50.",
    tags: ["GST", "Taxation", "ITC"],
    published: true,
  },
  {
    title: "Company Law: Key Board Resolutions & Shareholder Protection Clauses",
    slug: "company-law-board-resolutions-shareholder-clauses",
    category: "Corporate Law",
    author: "Adv. Anandita Roy",
    authorRole: "Managing Corporate Counsel",
    date: "02 August 2026",
    readTime: "8 min read",
    coverImage: "/images/hero/statue.jpg",
    excerpt: "Critical insights into structuring Tag-Along, Drag-Along, and Pre-emption rights in Shareholder Agreements under the Companies Act 2013.",
    content: "Shareholder agreements serve as the foundational constitutional architecture for private companies. Carefully define affirmative voting rights and deadlock resolution mechanisms.",
    tags: ["Corporate Law", "M&A", "Startups"],
    published: true,
  },
];

export const SEED_CASES = [
  {
    clientName: "Mehul Chawla",
    clientEmail: "mehul.chawla@apexventures.in",
    clientPhone: "+91 98201 44512",
    serviceTitle: "Company Incorporation & Shareholder Agreement",
    assignedProfessional: "Adv. Rajesh Varma (Senior Counsel)",
    consultationDate: "2026-08-28 11:30 AM",
    consultationMode: "Online Video",
    status: "Confirmed",
    amount: "₹4,999",
    notes: "Client needs expedited DIN issuance and ESOP drafting clause review.",
  },
  {
    clientName: "Smt. Sharda Rathi",
    clientEmail: "sharda.rathi@gmail.com",
    clientPhone: "+91 97110 33289",
    serviceTitle: "Property Title Verification & Sale Deed Drafting",
    assignedProfessional: "Adv. Anandita Roy (High Court)",
    consultationDate: "2026-08-29 03:00 PM",
    consultationMode: "Office Visit",
    status: "Pending",
    amount: "₹2,500",
    notes: "Reviewing 30-year mother deed and encumbrance certificate for Gurugram plot.",
  },
  {
    clientName: "Deepak Agrawal",
    clientEmail: "deepak@agrawallogistics.com",
    clientPhone: "+91 94140 88219",
    serviceTitle: "GST Demand Notice Section 73 Defense",
    assignedProfessional: "CA Sanjay Singhania (Taxation Lead)",
    consultationDate: "2026-08-27 05:00 PM",
    consultationMode: "Online Video",
    status: "In-Progress",
    amount: "₹3,000",
    notes: "ITC mismatch defense reply drafted. Awaiting client signature on authorization form.",
  },
  {
    clientName: "Karan Johri",
    clientEmail: "karan.j@techmatrix.io",
    clientPhone: "+91 99887 66554",
    serviceTitle: "Section 138 NI Act Cheque Bounce Notice",
    assignedProfessional: "Adv. Meera Sen",
    consultationDate: "2026-08-25 02:00 PM",
    consultationMode: "Phone Call",
    status: "Completed",
    amount: "₹1,500",
    notes: "Statutory 15-day demand notice dispatched via registered post with acknowledgment due.",
  },
];

export const SEED_ENQUIRIES = [
  {
    fullName: "Rohan Malhotra",
    email: "rohan@starlightventures.com",
    phone: "+91 98112 00451",
    serviceInterest: "Corporate M&A Advisory",
    subject: "Cross-border JV Term Sheet Review",
    message: "We are finalizing an angel investment syndicate and require our founders agreement and vesting schedule clauses vetted.",
    status: "New",
  },
  {
    fullName: "Ananya Deshmukh",
    email: "ananya.d@gmail.com",
    phone: "+91 97204 11982",
    serviceInterest: "Property Law",
    subject: "Ancestral Property Partition Suit Consultation",
    message: "Seeking High Court senior counsel opinion on agricultural land succession rights in Maharashtra under Hindu Succession Act.",
    status: "Contacted",
  },
  {
    fullName: "Harpreet Singh",
    email: "harpreet@singhexports.co.in",
    phone: "+91 94170 33810",
    serviceInterest: "Taxation & GST",
    subject: "Customs Duty & DGFT Export Incentive Query",
    message: "Require chartered accountant assistance on RoDTEP claims reconciliation and pending GST refund ledger adjustments.",
    status: "In-Review",
  },
];

export const SEED_PROFESSIONALS = [
  {
    name: "Adv. Rajesh Varma",
    type: "Advocate",
    qualification: "B.A. LL.B (Hons.), LL.M (Constitutional Law)",
    experience: "18+ Years",
    practiceAreas: ["Civil Litigation", "Corporate Law", "Arbitration"],
    location: "New Delhi (Supreme Court & High Court)",
    fee: "₹2,500",
    rating: 4.9,
    reviewsCount: 142,
    image: "/images/hero/advocate.jpg",
    verified: true,
    status: "Active",
    consultationModes: ["Online Video", "Phone Call", "Office Visit"],
  },
  {
    name: "CA Sanjay Singhania",
    type: "Chartered Accountant",
    qualification: "FCA, DISA (ICAI), Registered Insolvency Professional",
    experience: "14+ Years",
    practiceAreas: ["GST Advisory", "Corporate Tax Audit", "Startup Valuation"],
    location: "Mumbai & Pune",
    fee: "₹3,000",
    rating: 4.8,
    reviewsCount: 98,
    image: "/images/hero/courtroom.jpg",
    verified: true,
    status: "Active",
    consultationModes: ["Online Video", "Phone Call", "Office Visit"],
  },
  {
    name: "Adv. Anandita Roy",
    type: "Advocate",
    qualification: "LL.B, PGD in Intellectual Property Rights",
    experience: "11+ Years",
    practiceAreas: ["Property Law", "Trademark & Copyright", "Family Law"],
    location: "Bengaluru & Hyderabad",
    fee: "₹2,000",
    rating: 4.9,
    reviewsCount: 116,
    image: "/images/hero/lady-justice.jpg",
    verified: true,
    status: "Active",
    consultationModes: ["Online Video", "Phone Call", "Office Visit"],
  },
  {
    name: "CS Vikramaditya Sethi",
    type: "Company Secretary",
    qualification: "FCS, LL.B, NCLT Practitioner",
    experience: "12+ Years",
    practiceAreas: ["ROC Compliance", "FDI & RBI Approvals", "M&A Restructuring"],
    location: "Gurugram & Delhi NCR",
    fee: "₹2,200",
    rating: 4.7,
    reviewsCount: 84,
    image: "/images/hero/statue.jpg",
    verified: true,
    status: "Active",
    consultationModes: ["Online Video", "Phone Call", "Office Visit"],
  },
];

/**
 * Automatically drops any stale indexes on field `id` in MongoDB collections to prevent E11000 duplicate key errors
 */
async function dropStaleIdIndexes() {
  try {
    const collections = ["enquiries", "services", "cases", "blogs", "professionals"];
    for (const colName of collections) {
      try {
        const col = mongoose.connection.collection(colName);
        const indexes = await col.indexes();
        for (const idx of indexes) {
          if (idx.name !== "_id_" && (idx.name === "id_1" || idx.key?.id !== undefined)) {
            try {
              await col.dropIndex(idx.name);
              console.log(`Dropped stale index ${idx.name} on collection ${colName}`);
            } catch (err) {}
          }
        }
      } catch (e) {
        // Collection or index might not exist
      }
    }
  } catch (err) {
    // Ignore error
  }
}

/**
 * Auto-seeds initial records independently if any MongoDB collection is empty
 */
async function autoSeedMongoIfEmpty() {
  await dropStaleIdIndexes();

  // 1. Services
  try {
    const sCount = await Service.countDocuments();
    if (sCount === 0) {
      for (const item of SEED_SERVICES) {
        try {
          await Service.create(item);
        } catch (e) {}
      }
    }
  } catch (e: any) {
    console.warn("Seed Services error:", e.message);
  }

  // 2. Blogs
  try {
    const bCount = await Blog.countDocuments();
    if (bCount === 0) {
      for (const item of SEED_BLOGS) {
        try {
          await Blog.create(item);
        } catch (e) {}
      }
    }
  } catch (e: any) {
    console.warn("Seed Blogs error:", e.message);
  }

  // 3. Cases
  try {
    const cCount = await Case.countDocuments();
    if (cCount === 0) {
      for (const item of SEED_CASES) {
        try {
          await Case.create(item);
        } catch (e) {}
      }
    }
  } catch (e: any) {
    console.warn("Seed Cases error:", e.message);
  }

  // 4. Enquiries
  try {
    const eCount = await Enquiry.countDocuments();
    if (eCount === 0) {
      for (const item of SEED_ENQUIRIES) {
        try {
          await Enquiry.create(item);
        } catch (e) {}
      }
    }
  } catch (e: any) {
    console.warn("Seed Enquiries error:", e.message);
  }

  // 5. Professionals
  try {
    const pCount = await Professional.countDocuments();
    if (pCount === 0) {
      for (const p of SEED_PROFESSIONALS) {
        try {
          await Professional.create(p);
        } catch (err: any) {
          console.warn("Create single professional error:", err.message);
        }
      }
    }
  } catch (e: any) {
    console.warn("Seed Professionals error:", e.message);
  }
}

export const dbStore = {
  // SERVICES CRUD (Strict MongoDB)
  async getServices() {
    await connectToDatabase();
    await autoSeedMongoIfEmpty();
    let items = await Service.find().sort({ createdAt: -1 });
    if (!items || items.length === 0) {
      for (const s of SEED_SERVICES) {
        try { await Service.create(s); } catch (e) {}
      }
      items = await Service.find().sort({ createdAt: -1 });
    }
    return items;
  },

  async getServiceById(id: string) {
    await connectToDatabase();
    return await Service.findById(id);
  },

  async createService(data: any) {
    await connectToDatabase();
    await dropStaleIdIndexes();
    return await Service.create(data);
  },

  async updateService(id: string, data: any) {
    await connectToDatabase();
    return await Service.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  async deleteService(id: string) {
    await connectToDatabase();
    return await Service.findByIdAndDelete(id);
  },

  // BLOGS CRUD (Strict MongoDB)
  async getBlogs() {
    await connectToDatabase();
    await autoSeedMongoIfEmpty();
    let items = await Blog.find().sort({ createdAt: -1 });
    if (!items || items.length === 0) {
      for (const b of SEED_BLOGS) {
        try { await Blog.create(b); } catch (e) {}
      }
      items = await Blog.find().sort({ createdAt: -1 });
    }
    return items;
  },

  async getBlogById(id: string) {
    await connectToDatabase();
    return await Blog.findById(id);
  },

  async createBlog(data: any) {
    await connectToDatabase();
    await dropStaleIdIndexes();
    return await Blog.create(data);
  },

  async updateBlog(id: string, data: any) {
    await connectToDatabase();
    return await Blog.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  async deleteBlog(id: string) {
    await connectToDatabase();
    return await Blog.findByIdAndDelete(id);
  },

  // CASES CRUD (Strict MongoDB)
  async getCases() {
    await connectToDatabase();
    await autoSeedMongoIfEmpty();
    let items = await Case.find().sort({ createdAt: -1 });
    if (!items || items.length === 0) {
      for (const c of SEED_CASES) {
        try { await Case.create(c); } catch (e) {}
      }
      items = await Case.find().sort({ createdAt: -1 });
    }
    return items;
  },

  async getCaseById(id: string) {
    await connectToDatabase();
    return await Case.findById(id);
  },

  async createCase(data: any) {
    await connectToDatabase();
    await dropStaleIdIndexes();
    return await Case.create(data);
  },

  async updateCase(id: string, data: any) {
    await connectToDatabase();
    return await Case.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  async deleteCase(id: string) {
    await connectToDatabase();
    return await Case.findByIdAndDelete(id);
  },

  // ENQUIRIES CRUD (Strict MongoDB)
  async getEnquiries() {
    await connectToDatabase();
    await autoSeedMongoIfEmpty();
    return await Enquiry.find().sort({ createdAt: -1 });
  },

  async getEnquiryById(id: string) {
    await connectToDatabase();
    return await Enquiry.findById(id);
  },

  async createEnquiry(data: any) {
    await connectToDatabase();
    await dropStaleIdIndexes();
    return await Enquiry.create(data);
  },

  async updateEnquiry(id: string, data: any) {
    await connectToDatabase();
    return await Enquiry.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  async deleteEnquiry(id: string) {
    await connectToDatabase();
    return await Enquiry.findByIdAndDelete(id);
  },

  // PROFESSIONALS CRUD (Strict MongoDB)
  async getProfessionals() {
    await connectToDatabase();
    await autoSeedMongoIfEmpty();
    let items = await Professional.find().sort({ createdAt: -1 });
    if (!items || items.length === 0) {
      for (const p of SEED_PROFESSIONALS) {
        try {
          await Professional.create(p);
        } catch (err: any) {
          console.warn("Fallback single professional error:", err.message);
        }
      }
      items = await Professional.find().sort({ createdAt: -1 });
    }
    return items;
  },

  async getProfessionalById(id: string) {
    await connectToDatabase();
    return await Professional.findById(id);
  },

  async createProfessional(data: any) {
    await connectToDatabase();
    await dropStaleIdIndexes();
    return await Professional.create(data);
  },

  async updateProfessional(id: string, data: any) {
    await connectToDatabase();
    return await Professional.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  async deleteProfessional(id: string) {
    await connectToDatabase();
    return await Professional.findByIdAndDelete(id);
  },
};

export default dbStore;
