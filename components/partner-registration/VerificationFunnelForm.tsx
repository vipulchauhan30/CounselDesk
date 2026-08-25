"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "../SectionHeading";
import { STATE_BAR_COUNCILS, ICAI_REGIONAL_COUNCILS } from "@/utils/partnerData";
import { DIRECTORY_PRACTICE_AREAS, DIRECTORY_CITIES } from "@/utils/professionalsData";
import { ShieldCheck, CheckCircle2, ArrowRight, ArrowLeft, Upload, Send, Scale, FileText, Check } from "lucide-react";
import Button from "../Button";

export default function VerificationFunnelForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    category: "lawyer",
    fullName: "",
    email: "",
    phone: "",
    enrollmentNumber: "",
    council: STATE_BAR_COUNCILS[0],
    enrollmentYear: "2015",
    primaryCourt: "Delhi High Court & Supreme Court",
    city: "New Delhi",
    specializations: ["Criminal Defense", "Property Disputes"],
    languages: "English, Hindi",
    videoFee: 1500,
    phoneFee: 1000,
    chamberFee: 2000,
    weeklyHours: "10-15 Hours",
    agreedToEthics: true,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleSpecialization = (area: string) => {
    setFormData((prev) => {
      const exists = prev.specializations.includes(area);
      if (exists) {
        return { ...prev, specializations: prev.specializations.filter((s) => s !== area) };
      } else {
        return { ...prev, specializations: [...prev.specializations, area] };
      }
    });
  };

  const handleNextStep = () => {
    if (currentStep < 4) setCurrentStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const payload = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        serviceInterest: `Partner Onboarding: ${formData.category} (${formData.council})`,
        subject: `New Partner Application - ${formData.experience} Experience [Enrollment: ${formData.enrollmentNumber}]`,
        message: `Category: ${formData.category}\nCouncil: ${formData.council}\nEnrollment: ${formData.enrollmentNumber}\nSpecializations: ${formData.specializations.join(", ")}\nCity: ${formData.city}\nFee: ₹${formData.consultationFee}`,
      };

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setIsSubmitted(true);
      } else {
        setSubmitError(data.message || "Failed to submit partner application.");
      }
    } catch (err: any) {
      setSubmitError(err.message || "Network error submitting application.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="partner-registration-form" className="py-20 bg-slate-light border-b border-gray-200 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Practitioner Verification & Onboarding"
          subtitle="Complete the 4-tier registration process. All enrollment numbers are actively verified with official Bar Council and ICAI registers."
        />

        <div className="bg-brand-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-xl relative overflow-hidden">
          
          {/* Step Progress Tracker Bar */}
          {!isSubmitted && (
            <div className="mb-10">
              <div className="flex items-center justify-between mb-3 text-xs font-bold font-sans text-slate-dark/70">
                <span className={currentStep >= 1 ? "text-primary-blue" : ""}>1. Credentials</span>
                <span className={currentStep >= 2 ? "text-primary-blue" : ""}>2. Specialization</span>
                <span className={currentStep >= 3 ? "text-primary-blue" : ""}>3. Fee Settings</span>
                <span className={currentStep >= 4 ? "text-primary-blue" : ""}>4. Document Scan</span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent-gold transition-all duration-300 rounded-full"
                  style={{ width: `${(currentStep / 4) * 100}%` }}
                />
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-success-green/10 text-success-green flex items-center justify-center mb-6 border border-success-green/30">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-primary-blue mb-3">
                  Application Under Verification
                </h3>

                <p className="text-sm sm:text-base font-sans text-slate-dark/80 max-w-lg mb-8 leading-relaxed">
                  Thank you, <strong>{formData.fullName}</strong>. Your application reference is <strong>#PARTNER-REG-{Math.floor(100000 + Math.random() * 900000)}</strong>. Our compliance audit desk will cross-verify your credentials with the <strong>{formData.council}</strong> within 24 to 48 business hours.
                </p>

                <div className="bg-blue-50 p-4 rounded-xl text-xs font-sans text-primary-blue max-w-md w-full mb-8 text-left">
                  <p className="font-bold mb-1">What Happens Next:</p>
                  <p>1. Background check of enrollment number ({formData.enrollmentNumber}).</p>
                  <p>2. Welcome onboarding call to set up your payout bank account.</p>
                  <p>3. Your digital chamber profile goes live on CounselDesk.</p>
                </div>

                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setIsSubmitted(false);
                    setCurrentStep(1);
                  }}
                >
                  Return to Form
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleFinalSubmit}>
                
                {/* Step 1: Category & Credentials */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 font-sans">
                        Select Professional Category <span className="text-danger-red">*</span>
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { id: "lawyer", label: "Advocate / Lawyer" },
                          { id: "ca", label: "Chartered Accountant" },
                          { id: "consultant", label: "Company Secretary (CS)" },
                        ].map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, category: cat.id as any }))}
                            className={`p-3 rounded-xl border text-xs font-bold font-sans transition-all cursor-pointer ${
                              formData.category === cat.id
                                ? "border-accent-gold bg-accent-gold/15 text-primary-blue ring-1 ring-accent-gold"
                                : "border-gray-200 hover:bg-slate-light text-slate-dark"
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                          Full Name (as per Bar / ICAI records) <span className="text-danger-red">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="e.g. Adv. Rajeshwar Sharma"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                          Official Email Address <span className="text-danger-red">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="counsel@chamber.com"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                          Enrollment / ICAI Membership Number <span className="text-danger-red">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          name="enrollmentNumber"
                          value={formData.enrollmentNumber}
                          onChange={handleInputChange}
                          placeholder="e.g. D/1482/2006 or ICAI-M/058912"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                          State Bar Council / ICAI Regional Council <span className="text-danger-red">*</span>
                        </label>
                        <select
                          name="council"
                          value={formData.council}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold bg-brand-white"
                        >
                          {formData.category === "lawyer"
                            ? STATE_BAR_COUNCILS.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))
                            : ICAI_REGIONAL_COUNCILS.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                        </select>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <Button
                        type="button"
                        variant="primary"
                        size="md"
                        onClick={handleNextStep}
                        icon={<ArrowRight className="w-4 h-4" />}
                      >
                        Next: Specialization & Jurisdiction
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Specializations */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                          Primary Court / Tribunal of Practice <span className="text-danger-red">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          name="primaryCourt"
                          value={formData.primaryCourt}
                          onChange={handleInputChange}
                          placeholder="e.g. Supreme Court, Delhi HC, NCLT Mumbai"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                          City / Base Chamber Location <span className="text-danger-red">*</span>
                        </label>
                        <select
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold bg-brand-white"
                        >
                          {DIRECTORY_CITIES.filter((c) => c !== "All Cities").map((city) => (
                            <option key={city} value={city}>
                              {city}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 font-sans">
                        Select Core Practice Areas (Pick 2 to 5) <span className="text-danger-red">*</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {DIRECTORY_PRACTICE_AREAS.filter((p) => p !== "All Practice Areas").map((area) => {
                          const isSelected = formData.specializations.includes(area);
                          return (
                            <button
                              key={area}
                              type="button"
                              onClick={() => toggleSpecialization(area)}
                              className={`p-2.5 rounded-lg border text-xs font-semibold font-sans text-left transition-colors flex items-center justify-between cursor-pointer ${
                                isSelected
                                  ? "bg-blue-50 border-primary-blue text-primary-blue font-bold"
                                  : "border-gray-200 bg-slate-light/40 text-slate-dark hover:bg-gray-200"
                              }`}
                            >
                              <span className="truncate">{area}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-primary-blue shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-4 flex justify-between">
                      <Button type="button" variant="outline" size="md" onClick={handlePrevStep} icon={<ArrowLeft className="w-4 h-4" />}>
                        Back
                      </Button>
                      <Button type="button" variant="primary" size="md" onClick={handleNextStep} icon={<ArrowRight className="w-4 h-4" />}>
                        Next: Consultation Fee Setup
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Fee Settings */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-primary-blue uppercase tracking-wider font-sans mb-3">
                        Set Your Consultation Flat Rates (in INR)
                      </h4>
                      <p className="text-xs text-slate-dark/70 font-sans mb-6">
                        You have 100% control over your consultation fees. We recommend standard rates between ₹1,000 to ₹3,500 for maximum client conversion.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl border border-gray-200 bg-slate-light/60">
                          <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                            Video Consult Fee (45 Mins)
                          </label>
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-primary-blue">₹</span>
                            <input
                              type="number"
                              name="videoFee"
                              value={formData.videoFee}
                              onChange={handleInputChange}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 text-sm font-bold text-primary-blue bg-brand-white focus:outline-none focus:ring-2 focus:ring-accent-gold"
                            />
                          </div>
                        </div>

                        <div className="p-4 rounded-xl border border-gray-200 bg-slate-light/60">
                          <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                            Phone Consult Fee (30 Mins)
                          </label>
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-primary-blue">₹</span>
                            <input
                              type="number"
                              name="phoneFee"
                              value={formData.phoneFee}
                              onChange={handleInputChange}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 text-sm font-bold text-primary-blue bg-brand-white focus:outline-none focus:ring-2 focus:ring-accent-gold"
                            />
                          </div>
                        </div>

                        <div className="p-4 rounded-xl border border-gray-200 bg-slate-light/60">
                          <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                            In-Person Chamber Fee (60 Mins)
                          </label>
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-primary-blue">₹</span>
                            <input
                              type="number"
                              name="chamberFee"
                              value={formData.chamberFee}
                              onChange={handleInputChange}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 text-sm font-bold text-primary-blue bg-brand-white focus:outline-none focus:ring-2 focus:ring-accent-gold"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-between">
                      <Button type="button" variant="outline" size="md" onClick={handlePrevStep} icon={<ArrowLeft className="w-4 h-4" />}>
                        Back
                      </Button>
                      <Button type="button" variant="primary" size="md" onClick={handleNextStep} icon={<ArrowRight className="w-4 h-4" />}>
                        Next: Verification Document Upload
                      </Button>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Document Upload & Final Submit */}
                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 font-sans">
                        Upload Certificate of Practice (COP) or Bar ID Card Scan
                      </label>
                      <div className="border-2 border-dashed border-gray-300 hover:border-accent-gold rounded-2xl p-8 text-center bg-slate-light/40 transition-colors">
                        <Upload className="w-8 h-8 text-accent-gold mx-auto mb-2" />
                        <p className="text-xs sm:text-sm font-bold text-primary-blue font-sans">
                          Click to upload COP Scan or Official ID (PDF/JPG/PNG)
                        </p>
                        <p className="text-[11px] text-slate-dark/50 font-sans mt-1">
                          Used strictly for internal verification. Never shared publicly.
                        </p>
                      </div>
                    </div>

                    {/* Code of Ethics Agreement */}
                    <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
                      <input
                        type="checkbox"
                        required
                        id="ethics-check"
                        checked={formData.agreedToEthics}
                        onChange={(e) => setFormData((prev) => ({ ...prev, agreedToEthics: e.target.checked }))}
                        className="mt-1 text-primary-blue focus:ring-accent-gold"
                      />
                      <label htmlFor="ethics-check" className="text-xs font-sans text-slate-dark/85 leading-relaxed cursor-pointer">
                        I confirm that the enrollment credentials provided are valid and active. I agree to abide by the Bar Council / ICAI professional standards and CounselDesk's client confidentiality pledge.
                      </label>
                    </div>

                    <div className="pt-4 flex justify-between">
                      <Button type="button" variant="outline" size="md" onClick={handlePrevStep} icon={<ArrowLeft className="w-4 h-4" />}>
                        Back
                      </Button>
                      <Button
                        type="submit"
                        variant="accent"
                        size="lg"
                        loading={isSubmitting}
                        disabled={isSubmitting}
                        className="font-bold px-8"
                        icon={<Send className="w-4 h-4" />}
                      >
                        Submit Partner Application
                      </Button>
                    </div>
                  </motion.div>
                )}

              </form>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
