"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LegalDisclaimerModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem("counseldesk_disclaimer_accepted");
    if (!hasAccepted) {
      setIsOpen(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("counseldesk_disclaimer_accepted", "true");
    setIsOpen(false);
  };

  const handleDecline = () => {
    window.location.href = "https://www.google.com";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[99999] w-screen h-screen min-h-screen bg-[#f3f4f6] text-[#2c3e50] flex flex-col items-center justify-center overflow-y-auto p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="bg-[#ffffff] rounded-sm max-w-4xl w-full border border-gray-300 shadow-xl p-6 sm:p-12 my-auto font-sans text-left"
          >
            {/* Top Brand Logo & Identity */}
            <div className="flex flex-col items-center justify-center mb-8">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-md bg-primary-blue text-brand-white flex items-center justify-center font-serif font-bold text-xl shadow-xs">
                  CD
                </div>
                <div className="text-left">
                  <span className="block font-serif font-bold text-2xl text-primary-blue tracking-wide uppercase leading-tight">
                    CounselDesk
                  </span>
                  <span className="block font-sans text-[10px] tracking-[0.25em] text-slate-500 uppercase font-medium">
                    Advocates, Chartered Accountants &amp; Legal Advisors
                  </span>
                </div>
              </div>
            </div>

            {/* Title with Center Blue Line */}
            <div className="text-center mb-8">
              <h1 className="text-lg sm:text-xl font-medium tracking-[0.2em] text-[#1e293b] uppercase">
                DISCLAIMER &amp; CONFIRMATION
              </h1>
              <div className="w-16 h-[2.5px] bg-[#0275d8] mx-auto mt-2.5 rounded-full" />
            </div>

            {/* Unique CounselDesk Specific Legal Disclaimer Text */}
            <div className="text-xs sm:text-[13px] text-[#475569] leading-[1.85] space-y-4 text-justify font-sans">
              <p>
                In strict adherence to the statutory rules established by the <strong>Bar Council of India (BCI)</strong> and ethical guidelines prescribed by the <strong>Institute of Chartered Accountants of India (ICAI)</strong>, CounselDesk and its associated legal and financial practitioners do not solicit work, advertise services, or engage in promotional outreach of any kind.
              </p>

              <p>
                By proceeding to access this digital portal, the visitor expressly confirms, acknowledges, and agrees to the following conditions:
              </p>

              <ul className="space-y-2.5 pl-2">
                <li className="list-disc list-outside ml-4">
                  The user is seeking information regarding CounselDesk, its practice areas, statutory compliances, and dispute resolution capabilities <strong>entirely out of their own free will and voluntary request</strong> for personal, academic, or commercial understanding.
                </li>
                <li className="list-disc list-outside ml-4">
                  There has been <strong>no advertisement, direct personal solicitation, invitation, or inducement</strong> of any nature by CounselDesk or its accredited advocates, corporate counsels, or chartered accountants to secure legal or taxation engagements.
                </li>
                <li className="list-disc list-outside ml-4">
                  The information, statutory summaries, legal articles, and resources published on this website are intended solely for general informational purposes and <strong>do not constitute formal legal opinion or create an advocate-client relationship</strong> between CounselDesk and the user.
                </li>
              </ul>

              <p>
                CounselDesk and its network of professionals shall not be held liable for any decisions made, actions undertaken, or outcomes resulting from reliance upon materials or publications hosted on this website without independent, formal professional consultation. All consultation requests, uploaded case documents, and private inquiries submitted through this platform are safeguarded under strict statutory confidentiality provisions (Section 132 of Bharatiya Sakshya Adhiniyam, 2023 / Section 126 of Indian Evidence Act) and the Digital Personal Data Protection Act (DPDP Act, 2023). All legal proceedings or disputes arising in connection with the use of this portal shall be subject to the exclusive jurisdiction of the competent courts in New Delhi, India only.
              </p>
            </div>

            {/* Bottom Centered Action Links */}
            <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-center gap-12 font-sans font-semibold text-xs sm:text-sm tracking-wider uppercase">
              <button
                onClick={handleAccept}
                className="text-[#0275d8] hover:text-[#014c8c] transition-colors cursor-pointer py-2 px-4 hover:underline"
              >
                I AGREE
              </button>
              <button
                onClick={handleDecline}
                className="text-[#64748b] hover:text-[#334155] transition-colors cursor-pointer py-2 px-4 hover:underline"
              >
                I DISAGREE
              </button>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
