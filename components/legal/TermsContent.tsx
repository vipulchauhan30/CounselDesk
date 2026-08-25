"use client";

import React from "react";
import LegalHeader from "./LegalHeader";
import LegalSidebarNav, { NavSection } from "./LegalSidebarNav";
import GrievanceOfficerCard from "./GrievanceOfficerCard";
import { AlertCircle, Scale, CreditCard, ShieldAlert, BookOpen, Clock, FileWarning, CheckCircle } from "lucide-react";

export default function TermsContent() {
  const sections: NavSection[] = [
    { id: "nature-of-platform", title: "1. Nature of Platform & BCI Proviso" },
    { id: "user-eligibility", title: "2. Eligibility & Account Security" },
    { id: "booking-consultations", title: "3. Booking & Tele-Chambers" },
    { id: "fees-cancellation-refund", title: "4. Fees, Cancellation & Refunds" },
    { id: "professional-advice-disclaimer", title: "5. Advice & Outcome Disclaimer" },
    { id: "case-vault-rules", title: "6. Case Vault & Document Integrity" },
    { id: "intellectual-property", title: "7. Intellectual Property Rights" },
    { id: "prohibited-activities", title: "8. Prohibited User Conduct" },
    { id: "limitation-liability", title: "9. Limitation of Liability & Safe Harbor" },
    { id: "arbitration-jurisdiction", title: "10. Governing Law & Arbitration" },
  ];

  return (
    <div className="w-full bg-slate-light/40 min-h-screen">
      <LegalHeader
        title="Terms & Conditions"
        subtitle="Governing rules for booking verified consultations, engaging advocates and chartered accountants, case vault storage, and payment processing on CounselDesk."
        lastUpdated="August 25, 2026"
        effectiveDate="January 1, 2026"
        version="2.4"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Main Terms Articles */}
          <main className="flex-1 space-y-12 text-slate-dark">
            
            {/* Critical BCI Statutory Disclaimer Box */}
            <div className="bg-brand-white rounded-2xl border-2 border-primary-crimson/30 p-6 sm:p-8 shadow-sm relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary-crimson/15 text-primary-crimson flex items-center justify-center shrink-0 border border-primary-crimson/30">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold font-serif text-primary-crimson mb-2">
                    Bar Council of India (BCI) Mandatory Compliance Notice
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-dark/85 font-sans leading-relaxed">
                    Under the <strong>Rules of the Bar Council of India (Rule 36, Chapter II, Part VI)</strong>, advocates are prohibited from soliciting work or advertising their legal services. <strong>CounselDesk is NOT a law firm or an advertisement agency.</strong> CounselDesk is an intermediary technology portal that facilitates scheduled tele-consultations, diary management, and encrypted client document transmission solely upon the independent, unsolicited request of the user.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 1 */}
            <section id="nature-of-platform" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4 flex items-center gap-2">
                <Scale className="w-6 h-6 text-accent-gold shrink-0" />
                <span>1. Nature of Platform & Role of CounselDesk</span>
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  These Terms of Service (&ldquo;Terms&rdquo;) constitute a legally binding agreement between you (&ldquo;User&rdquo;, &ldquo;Client&rdquo;, or &ldquo;Partner&rdquo;) and <strong>CounselDesk Technologies Private Limited</strong>.
                </p>
                <p>
                  CounselDesk provides an intermediary digital interface that enables users to discover credential-verified Advocates, Chartered Accountants (CAs), and Company Secretaries, book professional advisory sessions, and manage documentation in an encrypted vault.
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>CounselDesk does not give legal, auditing, or tax advice directly.</li>
                  <li>No client-attorney relationship is established between CounselDesk and the user. The professional relationship exists exclusively between the client and the respective enrolled Advocate or practicing CA.</li>
                  <li>We do not take a commission or referral fee from advocates in violation of Section 29 of the Advocates Act, 1961.</li>
                </ul>
              </div>
            </section>

            {/* Section 2 */}
            <section id="user-eligibility" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                2. User Eligibility & Account Security
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  To create an account and book consultations through CounselDesk:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li>You must be at least <strong>18 years of age</strong> and legally competent to enter into binding contracts under the <strong>Indian Contract Act, 1872</strong>.</li>
                  <li>If registering on behalf of a corporate entity, LLP, or partnership, you represent and warrant that you hold express board authorization or power of attorney.</li>
                  <li>You are solely responsible for maintaining the confidentiality of your login OTPs, encrypted vault passphrase, and account credentials.</li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section id="booking-consultations" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4 flex items-center gap-2">
                <Clock className="w-6 h-6 text-accent-gold shrink-0" />
                <span>3. Booking & Tele-Chamber Consultation Protocols</span>
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  Consultations booked on CounselDesk adhere to strict professional decorum:
                </p>
                <div className="space-y-3 pt-1">
                  <div className="p-3.5 bg-slate-light rounded-xl border border-gray-200 text-xs sm:text-sm">
                    <strong className="text-primary-blue">Session Punctuality:</strong> Both clients and professionals are required to join video/tele-consultation rooms promptly at the scheduled time. A 10-minute grace period applies.
                  </div>
                  <div className="p-3.5 bg-slate-light rounded-xl border border-gray-200 text-xs sm:text-sm">
                    <strong className="text-primary-blue">Prior Brief Submission:</strong> Clients are encouraged to upload relevant case papers to the Case Vault at least 2 hours prior to the session to allow the professional adequate preparation time.
                  </div>
                  <div className="p-3.5 bg-slate-light rounded-xl border border-gray-200 text-xs sm:text-sm">
                    <strong className="text-primary-blue">No Unauthorized Recordings:</strong> Recording video or audio consultations without the express mutual written consent of both parties is strictly prohibited.
                  </div>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="fees-cancellation-refund" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4 flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-accent-gold shrink-0" />
                <span>4. Consultation Fees, Cancellation & Refund Policy</span>
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  Professional consultation fees are transparently displayed before checkout and are inclusive of statutory GST where applicable.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="p-4 rounded-xl bg-slate-light border border-gray-200">
                    <h3 className="font-bold text-primary-blue text-sm mb-1.5 flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-success-green" />
                      Free Rescheduling
                    </h3>
                    <p className="text-xs text-slate-dark/75 leading-relaxed">
                      Clients may reschedule any booking free of cost up to <strong>2 hours before</strong> the appointment time.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-light border border-gray-200">
                    <h3 className="font-bold text-primary-blue text-sm mb-1.5 flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-success-green" />
                      Full Refund on Unavailability
                    </h3>
                    <p className="text-xs text-slate-dark/75 leading-relaxed">
                      If an advocate or CA fails to attend a scheduled session, a <strong>100% full refund</strong> is automatically credited within 3-5 banking days.
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-dark/75 pt-2">
                  Cancellations requested less than 2 hours before the scheduled slot or client no-shows are non-refundable to compensate the professional for reserved chamber time.
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section id="professional-advice-disclaimer" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4 flex items-center gap-2">
                <FileWarning className="w-6 h-6 text-accent-gold shrink-0" />
                <span>5. Nature of Professional Advice & No Outcome Guarantee</span>
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  Legal and financial advisory involves complex statutory interpretations and judicial discretion.
                </p>
                <div className="p-4 bg-primary-blue/5 rounded-xl border border-primary-blue/15 text-xs sm:text-sm space-y-2">
                  <p className="font-bold text-primary-blue">
                    No Guarantee of Litigation Outcome or Regulatory Approvals:
                  </p>
                  <p className="text-slate-dark/80">
                    Opinions, litigation strategies, and tax recommendations provided by verified partners represent their professional assessment based strictly upon the documents and facts disclosed by the client. <strong>Neither CounselDesk nor the participating professional guarantees any specific ruling, court verdict, bail order, tax exemption, or government approval.</strong>
                  </p>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section id="case-vault-rules" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                6. Encrypted Case Vault & Document Integrity
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  Clients retain 100% proprietary ownership of all case materials, contracts, and financial statements uploaded to the Encrypted Case Vault.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li>Users must not upload malicious files, pirated materials, or documents obtained through unlawful cyber interception.</li>
                  <li>CounselDesk provides encrypted storage as an operational facilitation service; users are advised to maintain independent local backups of primary legal exhibits.</li>
                </ul>
              </div>
            </section>

            {/* Section 7 */}
            <section id="intellectual-property" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-accent-gold shrink-0" />
                <span>7. Intellectual Property Rights</span>
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  All trademarks, logos, UI designs, algorithms, search ranking systems, and proprietary code on CounselDesk are the exclusive property of CounselDesk Technologies Private Limited.
                </p>
                <p>
                  Legal research articles, case analysis digests, and statutory updates published on the CounselDesk Blog are for educational purposes and protected under the <strong>Copyright Act, 1957</strong>.
                </p>
              </div>
            </section>

            {/* Section 8 */}
            <section id="prohibited-activities" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4 flex items-center gap-2">
                <ShieldAlert className="w-6 h-6 text-danger-red shrink-0" />
                <span>8. Prohibited User Conduct</span>
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  The following actions will lead to immediate account termination and reporting to cyber authorities:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                  <li>Misrepresenting identity or impersonating judicial officers, advocates, or registered CAs;</li>
                  <li>Using the platform to harass, intimidate, or extort professionals or opposing litigants;</li>
                  <li>Automated scraping, crawling, or reverse-engineering of directory listings and fee rates;</li>
                  <li>Attempting unauthorized bypass of escrow payment systems or off-platform solicitation.</li>
                </ul>
              </div>
            </section>

            {/* Section 9 */}
            <section id="limitation-liability" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                9. Limitation of Liability & Intermediary Safe Harbor
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  CounselDesk operates as an intermediary under <strong>Section 79 of the Information Technology Act, 2000</strong>.
                </p>
                <p>
                  To the maximum extent permitted by applicable Indian law, CounselDesk shall not be liable for any indirect, consequential, punitive, or exemplary damages arising from legal advice provided by independent professionals. CounselDesk&rsquo;s aggregate liability for any operational platform defect shall be strictly limited to the platform facilitation fee paid by the user for that specific transaction.
                </p>
              </div>
            </section>

            {/* Section 10 */}
            <section id="arbitration-jurisdiction" className="bg-brand-white rounded-2xl border border-gray-200/80 p-6 sm:p-8 shadow-sm scroll-mt-28">
              <h2 className="text-2xl font-bold font-serif text-primary-blue mb-4">
                10. Governing Law, Arbitration & Jurisdiction
              </h2>
              <div className="text-sm font-sans text-slate-dark/80 space-y-4 leading-relaxed">
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of the Republic of India.
                </p>
                <p>
                  Any dispute, controversy, or claim arising out of or relating to these Terms shall be resolved by binding arbitration administered under the <strong>Arbitration and Conciliation Act, 1996</strong> by a sole arbitrator appointed mutually by the parties. The seat and venue of arbitration shall be <strong>New Delhi, India</strong>, and proceedings shall be conducted in English.
                </p>
                <p>
                  Subject to arbitration, the competent courts at <strong>New Delhi / Gurugram</strong> shall have exclusive jurisdiction.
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
