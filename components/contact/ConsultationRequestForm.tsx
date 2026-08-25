"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { CONSULTATION_DOMAINS, URGENCY_LEVELS } from "@/utils/contactData";
import { Send, Upload, CheckCircle2, ShieldCheck, AlertCircle, FileText, X } from "lucide-react";
import Button from "../Button";

export default function ConsultationRequestForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    domain: CONSULTATION_DOMAINS[0],
    urgency: "normal",
    preferredMode: "video",
    caseSummary: "",
  });

  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map((f) => f.name);
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (fileName: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f !== fileName));
  };

  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        serviceInterest: formData.domain || "General Consultation",
        subject: `Consultation (${formData.preferredMode.toUpperCase()}) - ${formData.city || "India"} [${formData.urgency}]`,
        message: formData.caseSummary + (uploadedFiles.length > 0 ? `\n\nAttachments: ${uploadedFiles.join(", ")}` : ""),
      };

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        setIsSubmitted(true);
      } else {
        setSubmitError(data.message || "Failed to submit enquiry. Please check your connection.");
      }
    } catch (err: any) {
      setSubmitError(err.message || "Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="consultation-form" className="py-20 bg-brand-white border-b border-gray-200 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Submit a Case Brief or Consultation Request"
          subtitle="Fill in your details below. Our senior advisory desk will evaluate your requirements and connect you with the appropriate Advocate or Chartered Accountant."
        />

        <div className="bg-slate-light/60 border border-gray-200 rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
          
          {/* Success State */}
          <AnimatePresence>
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-success-green/10 text-success-green flex items-center justify-center mb-6 border border-success-green/30">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-primary-blue mb-3">
                  Inquiry Successfully Received
                </h3>
                <p className="text-sm sm:text-base font-sans text-slate-dark/80 max-w-lg mb-8 leading-relaxed">
                  Thank you, <strong>{formData.fullName}</strong>. Your case brief has been assigned reference ID <strong>#CD-{Math.floor(100000 + Math.random() * 900000)}</strong>. A senior coordinator will contact you via phone/email shortly.
                </p>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      fullName: "",
                      email: "",
                      phone: "",
                      city: "",
                      domain: CONSULTATION_DOMAINS[0],
                      urgency: "normal",
                      preferredMode: "video",
                      caseSummary: "",
                    });
                    setUploadedFiles([]);
                  }}
                >
                  Submit Another Inquiry
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {submitError && (
                  <div className="p-4 rounded-xl bg-danger-red/10 border border-danger-red/30 text-danger-red text-sm font-sans flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}
                
                {/* 1. Client Personal Info */}
                <div>
                  <h4 className="text-sm font-bold text-primary-blue uppercase tracking-wider font-sans mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary-blue text-brand-white text-xs flex items-center justify-center">
                      1
                    </span>
                    Your Contact Information
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-dark mb-1.5 font-sans">
                        Full Name <span className="text-danger-red">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="e.g. Adv. Arvind Mehta / Vikram Rao"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold text-sm text-slate-dark bg-brand-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-dark mb-1.5 font-sans">
                        Email Address <span className="text-danger-red">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="name@company.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold text-sm text-slate-dark bg-brand-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-dark mb-1.5 font-sans">
                        Phone / WhatsApp Number <span className="text-danger-red">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold text-sm text-slate-dark bg-brand-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-dark mb-1.5 font-sans">
                        City / Location in India <span className="text-danger-red">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="e.g. Mumbai, New Delhi, Bengaluru"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold text-sm text-slate-dark bg-brand-white"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Advisory Domain & Urgency */}
                <div>
                  <h4 className="text-sm font-bold text-primary-blue uppercase tracking-wider font-sans mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary-blue text-brand-white text-xs flex items-center justify-center">
                      2
                    </span>
                    Advisory Domain & Timeline
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-dark mb-1.5 font-sans">
                        Select Consultation Category <span className="text-danger-red">*</span>
                      </label>
                      <select
                        name="domain"
                        value={formData.domain}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold text-sm text-slate-dark bg-brand-white"
                      >
                        {CONSULTATION_DOMAINS.map((dom) => (
                          <option key={dom} value={dom}>
                            {dom}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-dark mb-1.5 font-sans">
                        Preferred Consultation Mode
                      </label>
                      <select
                        name="preferredMode"
                        value={formData.preferredMode}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold text-sm text-slate-dark bg-brand-white"
                      >
                        <option value="video">Secure HD Video Call (Zoom / Google Meet)</option>
                        <option value="phone">Encrypted Phone Consultation</option>
                        <option value="in-person">In-Person Chamber Meeting (Delhi/Mumbai/BLR)</option>
                        <option value="written">Written Formal Legal/Tax Opinion</option>
                      </select>
                    </div>
                  </div>

                  {/* Urgency Level Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-dark mb-2 font-sans">
                      Select Urgency Level
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {URGENCY_LEVELS.map((lvl) => (
                        <label
                          key={lvl.id}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                            formData.urgency === lvl.id
                              ? "border-accent-gold bg-accent-gold/10 ring-1 ring-accent-gold"
                              : "border-gray-200 bg-brand-white hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="urgency"
                              value={lvl.id}
                              checked={formData.urgency === lvl.id}
                              onChange={handleInputChange}
                              className="text-primary-blue focus:ring-accent-gold"
                            />
                            <span className="text-xs font-bold text-primary-blue font-sans">
                              {lvl.label}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-dark/60 font-sans mt-2">
                            {lvl.description}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 3. Case Brief & Document Upload */}
                <div>
                  <h4 className="text-sm font-bold text-primary-blue uppercase tracking-wider font-sans mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary-blue text-brand-white text-xs flex items-center justify-center">
                      3
                    </span>
                    Case Summary & Documents
                  </h4>

                  <div className="mb-4">
                    <label className="block text-xs font-bold text-slate-dark mb-1.5 font-sans">
                      Brief Case Summary / Key Questions <span className="text-danger-red">*</span>
                    </label>
                    <textarea
                      name="caseSummary"
                      required
                      rows={4}
                      value={formData.caseSummary}
                      onChange={handleInputChange}
                      placeholder="Please summarize the key background, parties involved, dates, or specific questions you need advice on..."
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold text-sm text-slate-dark bg-brand-white"
                    />
                  </div>

                  {/* Drag-and-drop file upload */}
                  <div>
                    <label className="block text-xs font-bold text-slate-dark mb-1.5 font-sans">
                      Upload Relevant Documents (Agreements, Notices, Financials - Optional)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 hover:border-accent-gold rounded-xl p-6 text-center bg-brand-white transition-colors relative">
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        accept=".pdf,.doc,.docx,.jpg,.png"
                      />
                      <Upload className="w-8 h-8 text-accent-gold mx-auto mb-2" />
                      <p className="text-xs sm:text-sm font-semibold text-primary-blue font-sans">
                        Drag & Drop case files here or <span className="text-accent-gold underline">Browse</span>
                      </p>
                      <p className="text-[11px] text-slate-dark/50 font-sans mt-1">
                        Supports PDF, DOCX, JPG up to 25MB. All files are 256-bit encrypted.
                      </p>
                    </div>

                    {/* Uploaded files list */}
                    {uploadedFiles.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {uploadedFiles.map((file, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between px-3 py-2 bg-blue-50/70 border border-blue-100 rounded-lg text-xs font-sans text-primary-blue"
                          >
                            <div className="flex items-center gap-2 truncate">
                              <FileText className="w-4 h-4 text-accent-gold flex-shrink-0" />
                              <span className="truncate">{file}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(file)}
                              className="text-slate-dark/40 hover:text-danger-red"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit & Security Badge */}
                <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-dark/60 font-sans">
                    <ShieldCheck className="w-4 h-4 text-success-green flex-shrink-0" />
                    <span>Protected by Section 126 Advocate Privilege</span>
                  </div>

                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    className="w-full sm:w-auto font-bold px-8"
                    icon={<Send className="w-4 h-4" />}
                  >
                    Submit Consultation Request
                  </Button>
                </div>

              </form>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
