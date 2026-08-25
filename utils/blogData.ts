export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: "legal" | "tax" | "startup" | "property";
  categoryLabel: string;
  excerpt: string;
  authorName: string;
  authorRole: string;
  authorImage: string;
  readTime: string;
  publishedDate: string;
  image: string;
  tags: string[];
  featured?: boolean;
  content: string[];
}

export const BLOG_CATEGORIES = [
  { id: "all", label: "All Posts" },
  { id: "legal", label: "Legal & Court Litigation" },
  { id: "tax", label: "Taxation & GST" },
  { id: "startup", label: "Startup & Corporate Law" },
  { id: "property", label: "Property & Real Estate" },
];

export const FEATURED_BLOG_POST: BlogPost = {
  id: "blog-feat-1",
  slug: "bharatiya-nyaya-sanhita-bns-2024-guide",
  title: "Bharatiya Nyaya Sanhita (BNS) 2024: 7 Critical Legal Reforms Every Indian Citizen & Business Must Know",
  category: "legal",
  categoryLabel: "Legal & Criminal Jurisprudence",
  excerpt: "An exhaustive practitioner breakdown of India's overhauled criminal justice code. Understanding mandatory electronic seizure, revised bail timelines, organized crime provisions, and electronic summons delivery.",
  authorName: "Adv. Rajeshwar Sharma",
  authorRole: "Senior Supreme Court Advocate",
  authorImage: "photo-1566492031773-4f4e44671857",
  readTime: "7 min read",
  publishedDate: "August 20, 2024",
  image: "photo-1589829545856-d10d557cf95f",
  tags: ["BNS 2024", "Criminal Justice", "Supreme Court", "Corporate Liability"],
  featured: true,
  content: [
    "The enactment of the Bharatiya Nyaya Sanhita (BNS) marks the most comprehensive transition in Indian criminal jurisprudence since 1860.",
    "First and foremost, Zero FIR registration is now mandatory across any police station in India, irrespective of jurisdiction.",
    "Secondly, digital evidence gathering and forensic videography during searches and seizures have been given statutory primacy.",
    "Corporate executives must note that financial deception exceeding specific statutory thresholds now attracts stringent organized crime provisions.",
  ],
};

export const BLOG_POSTS_LIST: BlogPost[] = [
  {
    id: "blog-1",
    slug: "capital-gains-tax-budget-reforms-guide",
    title: "Capital Gains Tax Overhaul: Navigating Real Estate & Equity Tax Rules in India",
    category: "tax",
    categoryLabel: "Taxation & GST",
    excerpt: "Comprehensive CA guide to restructured LTCG/STCG tax slabs, removal of indexation benefits, and actionable exemptions under Section 54/54F.",
    authorName: "CA Ananya Deshmukh",
    authorRole: "FCA, Ex-Big 4 Tax Director",
    authorImage: "photo-1567532939604-b6b5b0db2604",
    readTime: "6 min read",
    publishedDate: "August 16, 2024",
    image: "photo-1554224155-8d04cb21cd6c",
    tags: ["Income Tax", "Capital Gains", "Budget 2024", "Real Estate"],
    content: [
      "The latest Finance Act has simplified capital gains taxation into uniform holding periods while adjusting rate structures.",
      "For listed financial assets, long-term capital gains exceeding ₹1.25 Lakhs per financial year are now taxed at 12.5%.",
      "Property sellers must carefully evaluate the grandfathering provisions applicable to properties acquired before 2001.",
    ],
  },
  {
    id: "blog-2",
    slug: "startup-term-sheet-safes-pitfalls",
    title: "Founder's Guide to Term Sheets: 5 Critical Clauses That Protect Your Equity & Voting Control",
    category: "startup",
    categoryLabel: "Startup & Corporate Law",
    excerpt: "Demystifying liquidation preferences, broad-based anti-dilution, founder vesting acceleration, and drag-along rights before signing your seed or Series A term sheet.",
    authorName: "Vikramaditya Singhania",
    authorRole: "Corporate Strategy Consultant",
    authorImage: "photo-1539571696357-5a69c17a67c6",
    readTime: "8 min read",
    publishedDate: "August 12, 2024",
    image: "photo-1436450412740-6b988f486c6b",
    tags: ["Term Sheet", "Fundraising", "Cap Table", "Founders"],
    content: [
      "When negotiating institutional funding, economic terms often overshadow governance covenants.",
      "Ensure liquidation preferences remain strictly non-participating 1x to avoid substantial founder dilution at moderate exits.",
      "Structure Right of First Refusal (ROFR) and Co-Sale terms to provide adequate liquidity windows.",
    ],
  },
  {
    id: "blog-3",
    slug: "gst-itc-reconciliation-drc-01-defense",
    title: "Defending GST Form DRC-01 & GSTR-2B vs 3B Input Tax Credit Mismatches",
    category: "tax",
    categoryLabel: "Taxation & GST",
    excerpt: "Step-by-step statutory response strategies for ITC discrepancies, supplier non-filing, and retrospective Section 16(4) compliance guidelines.",
    authorName: "CA Siddharth Mehta",
    authorRole: "Forensic Auditor & GST Partner",
    authorImage: "photo-1500648767791-00dcc994a43e",
    readTime: "5 min read",
    publishedDate: "August 08, 2024",
    image: "photo-1454165804606-c3d57bc86b40",
    tags: ["GST Audit", "DRC-01", "ITC Mismatch", "Tax Notice"],
    content: [
      "Tax authorities frequently initiate automated DRC-01 notices based solely on GSTR-2B variance.",
      "A legally sound defense requires demonstrating bona fide purchase transactions backed by e-way bills and bank proofs.",
      "Ensure formal submissions are filed within statutory timelines on the GST portal to prevent coercive attachment.",
    ],
  },
  {
    id: "blog-4",
    slug: "property-title-verification-30-year-search",
    title: "Buying Property in India? The Essential 30-Year Search Title Checklist",
    category: "property",
    categoryLabel: "Property & Real Estate",
    excerpt: "What every homebuyer and investor must investigate: Mother deed genealogy, Encumbrance Certificates (EC), RERA registration, and Khata mutation records.",
    authorName: "Adv. Amitav Bose",
    authorRole: "Real Estate & Title Specialist",
    authorImage: "photo-1556157382-97eda2d62296",
    readTime: "9 min read",
    publishedDate: "August 02, 2024",
    image: "photo-1486406146926-c627a92ad1ab",
    tags: ["Real Estate", "Title Search", "RERA", "Property Law"],
    content: [
      "Property transactions in India demand an unbroken 30-year title genealogy search at the Sub-Registrar's Office.",
      "Check pending litigation registers under Section 52 of the Transfer of Property Act.",
      "Verify layout approval orders against the master development plan of local municipal authorities.",
    ],
  },
  {
    id: "blog-5",
    slug: "trademark-registration-objection-reply-guide",
    title: "How to Overcome Section 9 & 11 Trademark Objections in India",
    category: "legal",
    categoryLabel: "IP & Trademarks",
    excerpt: "Practical guide to drafting persuasive replies to examination reports issued by the Trade Marks Registry under Section 9 (distinctiveness) and Section 11 (similarity).",
    authorName: "Adv. Rohan Nambiar",
    authorRole: "IP & Cyber Law Advocate",
    authorImage: "photo-1506794778202-cad84cf45f1d",
    readTime: "6 min read",
    publishedDate: "July 26, 2024",
    image: "photo-1505664194779-8beaceb93744",
    tags: ["Trademarks", "IP Law", "Brand Protection", "Registry"],
    content: [
      "Receiving a trademark examination report is standard procedure in over 70% of class filings.",
      "Section 9 objections require establishing acquired distinctiveness through prior commercial use and turnover affidavits.",
      "Section 11 relative grounds objections necessitate phonetic, visual, and conceptual distinction arguments.",
    ],
  },
  {
    id: "blog-6",
    slug: "roc-annual-filing-mca-director-kyc-guide",
    title: "MCA Annual Compliance Checklist for Private Limited Companies & LLPs",
    category: "startup",
    categoryLabel: "ROC & Corporate Compliance",
    excerpt: "Key annual deadlines for AOC-4, MGT-7, DIR-3 KYC, and DPT-3 filings to maintain active company status and avoid ₹100/day penalties.",
    authorName: "CS Shruti Iyer",
    authorRole: "Company Secretary & Governance Lead",
    authorImage: "photo-1531746020798-e6953c6e8e04",
    readTime: "5 min read",
    publishedDate: "July 19, 2024",
    image: "photo-1450133064473-71024230f91b",
    tags: ["MCA", "ROC Compliance", "DIR-3 KYC", "Company Law"],
    content: [
      "The Ministry of Corporate Affairs imposes compounding daily penalties for delayed annual secretarial filings.",
      "Form DIR-3 KYC must be verified annually for all active DIN holders before September 30th.",
      "Ensure statutory audit board reports and financial disclosures are signed well in advance of the AGM.",
    ],
  },
];
