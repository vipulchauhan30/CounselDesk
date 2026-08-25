"use client";

import React from "react";
import LegalHeader from "./LegalHeader";
import LegalSidebarNav, { NavSection } from "./LegalSidebarNav";
import GrievanceOfficerCard from "./GrievanceOfficerCard";
import { Shield, Lock, FileCheck, Database, EyeOff, UserCheck } from "lucide-react";

export default function PrivacyPolicyContent() {
  const sections: NavSection[] = [
    { id: "regulatory-framework", title: "1. Scope & Regulatory Framework" },
    { id: "legal-privilege", title: "2. Advocate-Client Privilege (Sec. 126)" },
    { id: "data-collection", title: "3. Categories of Data Collected" },
    { id: "purpose-processing", title: "4. Lawful Purpose of Processing" },
    { id: "case-vault-security", title: "5. Encrypted Case Vault & Security" },
    { id: "data-sharing", title: "6. Data Sharing with Professionals" },
    { id: "principal-rights", title: "7. Data Principal Rights (DPDP 2023)" },
    { id: "data-retention", title: "8. Data Retention & Sovereignty" },
    { id: "cookies-tracking", title: "9. Cookies & Telemetry" },
    { id: "policy-updates", title: "10. Amendments & Contact" },
  ];

  return (
    <div className="w-full bg-slate-light/40 min-h-screen">
      <LegalHeader
        title="Privacy Policy"
        subtitle="How CounselDesk protects, encrypts, and processes personal, legal, and financial data under the Digital Personal Data Protection (DPDP) Act, 2023 and the Indian Evidence Act."
        lastUpdated="August 25, 2026"
        effectiveDate="January 1, 2026"
        version="2.4"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Main Policy Content Articles */}
          <main className="flex-1 space-y-12 text-slate-dark">
            
            {/* Plain-English Overview Box */}
            <div className="bg-brand-white rounded-2xl border border-accent-gold/40 p-6 sm:p-8 shadow-sm relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-gold/15 text-accent-gold flex items-center justify-center shrink-0 border border-accent-gold/30">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold font-serif text-primary-blue mb-2">
                    Executive Summary & Confidentiality Guarantee
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-dark/80 font-sans leading-relaxed">
                    CounselDesk is a technology platform connecting clients with verified Advocates and Chartered Accountants. <strong>We do not sell your personal data or case documents.</strong> All confidential briefs, contracts, and filings uploaded to our platform are protected by bank-grade 256-bit AES encryption and legal professional privilege under Section 126 of the Indian Evidence Act, 1872 / Bharatiya Sakshya Adhiniyam, 2023.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 1 */}
            <section id="regulatory-framework" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                1. Scope & Regulatory Framework
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  This Privacy Policy govern the collection, storage, transfer, and processing of personal, sensitive, financial, and legal information collected through the CounselDesk platform, website (<a href="https://counseldesk.in" className="text-primary-blue underline">counseldesk.in</a>), and mobile web applications (collectively, the &ldquo;Platform&rdquo;), operated by <strong>CounselDesk Technologies Private Limited</strong> (&ldquo;CounselDesk&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;).
                </p>
                <p>
                  This policy is formulated in strict adherence to:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>The <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>;</li>
                  <li>The <strong>Information Technology Act, 2000</strong> (including Section 43A and the <em>Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</em>);</li>
                  <li>The <strong>Bar Council of India (BCI) Rules</strong> regarding attorney-client confidentiality and advertisement prohibitions;</li>
                  <li>The <strong>Chartered Accountants Act, 1949</strong> and the Code of Ethics issued by the Institute of Chartered Accountants of India (ICAI).</li>
                </ul>
              </div>
            </section>

            {/* Section 2 */}
            <section id="legal-privilege" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4 flex items-center gap-2">
                <Lock className="w-6 h-6 text-accent-gold shrink-0" />
                <span>2. Advocate-Client Professional Privilege</span>
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  CounselDesk recognizes the paramount constitutional and statutory sanctity of legal professional privilege. All communication, documents, consultation notes, voice briefs, and case files exchanged between a registered client and an Advocate on CounselDesk are recognized as privileged communications under <strong>Section 126 of the Indian Evidence Act, 1872</strong> (and corresponding provisions of the <strong>Bharatiya Sakshya Adhiniyam, 2023</strong>).
                </p>
                <div className="p-4 bg-primary-blue/5 rounded-xl border border-primary-blue/15 text-xs sm:text-sm text-primary-blue font-medium space-y-2">
                  <p className="font-bold flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-accent-gold" />
                    Zero Third-Party Commercial Exploitation:
                  </p>
                  <p>
                    CounselDesk staff, software algorithms, or third-party automated AI tools do not inspect, monetize, train public models, or sell your legal briefs, dispute arguments, or litigation files.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section id="data-collection" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                3. Categories of Data Collected
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  To facilitate advisory services, schedule verified appointments, and provide secure encrypted document storage, we collect the following classes of data:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-slate-light border border-gray-200">
                    <h3 className="font-bold text-primary-blue text-sm mb-2 flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-accent-gold" />
                      Client Identity & KYC Data
                    </h3>
                    <p className="text-xs text-slate-dark/75 leading-relaxed">
                      Full legal name, email address, mobile number, corporate entity name, PAN/GSTIN (for billing and GST tax invoices), and city of jurisdiction.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-light border border-gray-200">
                    <h3 className="font-bold text-primary-blue text-sm mb-2 flex items-center gap-2">
                      <FileCheck className="w-4 h-4 text-accent-gold" />
                      Legal & Case Vault Documents
                    </h3>
                    <p className="text-xs text-slate-dark/75 leading-relaxed">
                      Contracts, writ petitions, balance sheets, statutory tax returns, trademark certificates, and case briefs uploaded to the Encrypted Case Vault.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-light border border-gray-200">
                    <h3 className="font-bold text-primary-blue text-sm mb-2 flex items-center gap-2">
                      <Database className="w-4 h-4 text-accent-gold" />
                      Consultation Records & Logs
                    </h3>
                    <p className="text-xs text-slate-dark/75 leading-relaxed">
                      Date/time of video or chamber consultations, payment receipts, session duration, and communication timestamps.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-light border border-gray-200">
                    <h3 className="font-bold text-primary-blue text-sm mb-2 flex items-center gap-2">
                      <EyeOff className="w-4 h-4 text-accent-gold" />
                      Technical & Device Metadata
                    </h3>
                    <p className="text-xs text-slate-dark/75 leading-relaxed">
                      IP address, browser type, operating system, and login session tokens to prevent unauthorized account access.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="purpose-processing" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                4. Lawful Purpose of Processing
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  Under Section 4 and Section 6 of the DPDP Act, 2023, CounselDesk processes personal data only pursuant to valid, informed consent or specified statutory requirements, strictly for:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li>Connecting clients with verified Advocates, CAs, and business consultants;</li>
                  <li>Facilitating scheduled tele-consultations and room bookings;</li>
                  <li>Generating GST-compliant tax invoices and processing escrow consultation payments;</li>
                  <li>Verifying professional credentials against Bar Council and ICAI registers;</li>
                  <li>Preventing fraudulent bookings and cyber security breaches.</li>
                </ul>
              </div>
            </section>

            {/* Section 5 */}
            <section id="case-vault-security" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                5. Encrypted Case Vault & Technical Safeguards
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  CounselDesk implements reasonable security practices compliant with ISO/IEC 27001 standards:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-3 text-center">
                  <div className="p-4 bg-slate-light rounded-xl border border-gray-200">
                    <span className="text-lg font-bold text-primary-blue block font-mono">AES-256</span>
                    <span className="text-xs text-slate-dark/70">Encryption at Rest for Vault Files</span>
                  </div>
                  <div className="p-4 bg-slate-light rounded-xl border border-gray-200">
                    <span className="text-lg font-bold text-primary-blue block font-mono">TLS 1.3</span>
                    <span className="text-xs text-slate-dark/70">Encrypted in-transit transmission</span>
                  </div>
                  <div className="p-4 bg-slate-light rounded-xl border border-gray-200">
                    <span className="text-lg font-bold text-primary-blue block font-mono">2FA / OTP</span>
                    <span className="text-xs text-slate-dark/70">Two-Factor Authentication for Vaults</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm">
                  Access to any case file uploaded by a client is restricted exclusively to the specific verified Advocate or CA designated by the client for that consultation.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section id="data-sharing" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                6. Data Sharing with Verified Professionals
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  CounselDesk does not sell, lease, or distribute your data. We disclose client information strictly in the following circumstances:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li><strong>With Chosen Legal/Financial Professional:</strong> Your brief and contact details are transmitted only to the Advocate/CA you explicitly booked.</li>
                  <li><strong>Statutory & Court Demands:</strong> In compliance with a valid warrant or court order issued by a competent Indian court of law under applicable CrPC / BNSS provisions.</li>
                  <li><strong>Payment Processors:</strong> Tokenized payment transactions handled via RBI-authorized payment gateways (e.g. Razorpay/Cashfree).</li>
                </ul>
              </div>
            </section>

            {/* Section 7 */}
            <section id="principal-rights" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                7. Data Principal Rights (DPDP Act, 2023)
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  As a Data Principal under Indian law, you have the following irrevocable rights:
                </p>
                <div className="space-y-3 pt-1">
                  <div className="p-3.5 bg-slate-light rounded-xl border border-gray-200 text-xs sm:text-sm">
                    <strong className="text-primary-blue">Right to Access Summary:</strong> You may request a summary of personal data processed and shared by CounselDesk.
                  </div>
                  <div className="p-3.5 bg-slate-light rounded-xl border border-gray-200 text-xs sm:text-sm">
                    <strong className="text-primary-blue">Right to Correction & Erasure:</strong> You can edit inaccurate information or request deletion of uploaded vault files once consultations are completed.
                  </div>
                  <div className="p-3.5 bg-slate-light rounded-xl border border-gray-200 text-xs sm:text-sm">
                    <strong className="text-primary-blue">Right to Nominate:</strong> You may nominate an authorized representative to exercise your rights in the event of death or incapacity.
                  </div>
                  <div className="p-3.5 bg-slate-light rounded-xl border border-gray-200 text-xs sm:text-sm">
                    <strong className="text-primary-blue">Right of Grievance Redressal:</strong> Dedicated access to our Grievance Officer and subsequently the Data Protection Board of India.
                  </div>
                </div>
              </div>
            </section>

            {/* Section 8 */}
            <section id="data-retention" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                8. Data Retention & Sovereignty
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  <strong>Indian Data Sovereignty:</strong> All CounselDesk primary database clusters, vault file servers, and backup systems are physically hosted within data centers located inside the sovereign territory of the Republic of India (MeitY-empaneled infrastructure).
                </p>
                <p>
                  Personal data is retained only for the duration necessary to deliver the requested consultation and fulfill statutory obligations under the Companies Act, 2013 and the Income Tax Act, 1961 (minimum 7 years for GST financial records).
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section id="cookies-tracking" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                9. Cookies & Telemetry
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  We utilize essential security session cookies to authenticate client logins and maintain secure encrypted state. We do not deploy third-party cross-site advertising tracking cookies or biometric data harvesting tools.
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section id="policy-updates" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                10. Amendments & Contact
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  CounselDesk may amend this Privacy Policy periodically to reflect technological advancements or legislative updates by the Data Protection Board of India. Any material modification will be announced on the platform banner.
                </p>
              </div>
            </section>

            {/* Statutory Grievance Redressal Card */}
            <GrievanceOfficerCard />

          </main>

          {/* Sticky Table of Contents Sidebar */}
          <LegalSidebarNav sections={sections} />

        </div>
      </div>
    </div>
  );
}
