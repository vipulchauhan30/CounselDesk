"use client";

import React from "react";
import { Mail, Phone, MapPin, ShieldCheck, Clock, CheckCircle2 } from "lucide-react";

export default function GrievanceOfficerCard() {
  return (
    <div className="bg-slate-light rounded-2xl border border-gray-200/90 p-6 sm:p-8 mt-12 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary-blue flex items-center justify-center text-accent-gold shrink-0 shadow">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-accent-gold font-sans block mb-1">
            Statutory Regulatory Compliance
          </span>
          <h3 className="text-xl sm:text-2xl font-bold font-serif text-primary-blue mb-2">
            Grievance Redressal & Nodal Officer
          </h3>
          <p className="text-xs sm:text-sm text-slate-dark/75 font-sans leading-relaxed mb-6">
            Pursuant to the Digital Personal Data Protection (DPDP) Act, 2023 and the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, CounselDesk has designated a dedicated Grievance Officer.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
        <div className="space-y-3 text-xs sm:text-sm font-sans text-slate-dark/85">
          <div className="flex items-start gap-2.5">
            <span className="font-semibold text-primary-blue min-w-28">Officer Name:</span>
            <span>Adv. Priya Sharma (Data Protection Officer)</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Mail className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" />
            <a
              href="mailto:grievance@counseldesk.in"
              className="text-primary-blue font-medium hover:underline hover:text-accent-gold"
            >
              grievance@counseldesk.in
            </a>
          </div>
          <div className="flex items-start gap-2.5">
            <Phone className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" />
            <span>+91 1800 555 9876 (Ext. 402)</span>
          </div>
        </div>

        <div className="space-y-3 text-xs sm:text-sm font-sans text-slate-dark/85">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" />
            <span>
              CounselDesk Technologies Pvt. Ltd., Level 4, Corporate Park, MG Road, Sector 45, Gurugram, Haryana - 122002
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-dark/70">
            <Clock className="w-4 h-4 text-accent-gold shrink-0" />
            <span>Response turnaround time: Within 24-48 business hours</span>
          </div>
        </div>
      </div>

      <div className="mt-6 p-3.5 bg-brand-white rounded-xl border border-gray-200/80 flex items-center gap-3">
        <CheckCircle2 className="w-4 h-4 text-success-green shrink-0" />
        <p className="text-xs text-slate-dark/75 font-sans">
          All client grievances regarding data rights, erasure, appointment refunds, or consultation breaches are logged with encrypted ticket tracking.
        </p>
      </div>
    </div>
  );
}
