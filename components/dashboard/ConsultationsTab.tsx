"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MOCK_CONSULTATIONS, DashboardConsultation } from "@/utils/dashboardData";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { Video, Phone, Building, Clock, Calendar, CheckCircle2, AlertCircle, FileText, ArrowRight, ExternalLink } from "lucide-react";
import Button from "../Button";

export default function ConsultationsTab() {
  const [activeVideoModal, setActiveVideoModal] = useState<DashboardConsultation | null>(null);

  const upcomingConsults = MOCK_CONSULTATIONS.filter((c) => c.status === "upcoming");
  const pastConsults = MOCK_CONSULTATIONS.filter((c) => c.status === "completed");

  return (
    <div className="space-y-8">
      
      {/* 1. Upcoming Consultations Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold font-serif text-primary-blue">
            Upcoming & Scheduled Sessions ({upcomingConsults.length})
          </h2>
          <span className="text-xs text-slate-dark/60 font-sans">
            Encrypted Video link activates 10 mins prior
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upcomingConsults.map((consult) => (
            <motion.div
              key={consult.id}
              whileHover={{ y: -4 }}
              className="bg-brand-white rounded-2xl border-2 border-accent-gold/40 p-6 shadow-md flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-accent-gold text-primary-blue text-[10px] font-extrabold uppercase px-3 py-1 rounded-bl-xl font-sans">
                Docket: {consult.docketNumber}
              </div>

              <div>
                {/* Professional Info */}
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-primary-blue shrink-0 shadow">
                    <Image
                      src={getUnsplashUrl(consult.professionalImage, 100, 100)}
                      alt={consult.professionalName}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-accent-gold uppercase tracking-wider block font-sans">
                      {consult.domain}
                    </span>
                    <h3 className="text-base font-bold font-serif text-primary-blue">
                      {consult.professionalName}
                    </h3>
                    <p className="text-xs text-slate-dark/70 font-sans">
                      {consult.professionalRole}
                    </p>
                  </div>
                </div>

                {/* Schedule & Time */}
                <div className="bg-slate-light p-3.5 rounded-xl border border-gray-150 mb-4 space-y-1.5 text-xs font-sans text-slate-dark">
                  <div className="flex items-center gap-2 font-bold text-primary-blue">
                    <Calendar className="w-4 h-4 text-accent-gold" />
                    <span>{consult.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-dark/75">
                    <Clock className="w-3.5 h-3.5 text-accent-gold" />
                    <span>{consult.time} • Flat Fee: ₹{consult.fee} (Paid)</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-gray-150 mt-auto flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-success-green font-sans">
                  <span className="w-2 h-2 rounded-full bg-success-green animate-pulse" />
                  Room Ready
                </span>

                <Button
                  variant="accent"
                  size="sm"
                  className="font-bold text-xs"
                  icon={<Video className="w-3.5 h-3.5" />}
                  onClick={() => setActiveVideoModal(consult)}
                >
                  Join Encrypted Chamber
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 2. Past Consultations History */}
      <div>
        <h2 className="text-lg font-bold font-serif text-primary-blue mb-4">
          Past Consultations & Advice History ({pastConsults.length})
        </h2>

        <div className="space-y-4">
          {pastConsults.map((consult) => (
            <div
              key={consult.id}
              className="bg-brand-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-gray-200 shrink-0">
                  <Image
                    src={getUnsplashUrl(consult.professionalImage, 80, 80)}
                    alt={consult.professionalName}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold font-serif text-primary-blue">
                      {consult.professionalName}
                    </h3>
                    <span className="text-[10px] bg-gray-100 text-slate-dark/70 font-semibold px-2 py-0.5 rounded font-sans">
                      {consult.docketNumber}
                    </span>
                  </div>
                  <p className="text-xs text-slate-dark/70 font-sans mb-1">
                    {consult.domain} • Completed on {consult.date}
                  </p>
                  {consult.summaryNotes && (
                    <p className="text-xs font-sans text-primary-blue/90 bg-blue-50/70 p-2.5 rounded-lg border border-blue-100/70">
                      <strong>Legal Opinion Note:</strong> {consult.summaryNotes}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-bold text-slate-dark font-serif">
                  ₹{consult.fee}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs font-semibold py-1.5"
                  onClick={() => alert(`Downloading Consultation Advice Memo for docket: ${consult.docketNumber}`)}
                >
                  Download Memo
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mock Encrypted Video Room Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-dark/80 backdrop-blur-sm">
          <div className="bg-slate-dark text-brand-white rounded-3xl max-w-2xl w-full p-8 border border-blue-800 shadow-2xl text-center">
            <div className="w-16 h-16 rounded-full bg-accent-gold/20 text-accent-gold flex items-center justify-center mx-auto mb-4 border border-accent-gold/40">
              <Video className="w-8 h-8" />
            </div>

            <span className="text-[10px] font-bold text-accent-gold uppercase tracking-wider font-sans block mb-1">
              Encrypted Chamber Launch
            </span>

            <h3 className="text-2xl font-bold font-serif text-brand-white mb-2">
              Joining Video Room with {activeVideoModal.professionalName}
            </h3>

            <p className="text-xs text-brand-white/70 font-sans max-w-md mx-auto mb-6">
              256-bit AES end-to-end encrypted session. Privileged communications protected under Section 126 of the Indian Evidence Act.
            </p>

            <div className="bg-brand-white/10 p-4 rounded-xl text-xs font-sans text-brand-white/90 mb-6 text-left space-y-1">
              <p>• Room URL: <code>{activeVideoModal.meetingLink}</code></p>
              <p>• Camera & Microphone check: <span className="text-green-400 font-bold">Passed</span></p>
              <p>• Docket Reference: {activeVideoModal.docketNumber}</p>
            </div>

            <div className="flex justify-center gap-3">
              <Button
                variant="outline"
                size="md"
                className="text-brand-white border-brand-white/30"
                onClick={() => setActiveVideoModal(null)}
              >
                Close Room
              </Button>
              <Button
                variant="accent"
                size="md"
                className="font-bold"
                onClick={() => {
                  alert("Entering live video chamber session...");
                  setActiveVideoModal(null);
                }}
              >
                Enter Video Chamber Now
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
