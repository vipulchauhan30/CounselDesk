"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Professional } from "@/utils/professionalsData";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { X, Calendar, Clock, Video, Phone, Building, CheckCircle2, ShieldCheck, CreditCard } from "lucide-react";
import Button from "../Button";

interface BookingModalProps {
  professional: Professional | null;
  onClose: () => void;
}

export default function BookingModal({ professional, onClose }: BookingModalProps) {
  const [selectedMode, setSelectedMode] = useState<"video" | "phone" | "in-person">("video");
  const [selectedSlot, setSelectedSlot] = useState<string>("Today, 5:00 PM");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  if (!professional) return null;

  const availableSlots = [
    "Today, 4:30 PM",
    "Today, 6:00 PM",
    "Tomorrow, 11:00 AM",
    "Tomorrow, 3:30 PM",
    "Tomorrow, 5:30 PM",
  ];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setBookingError(null);

    try {
      const modeMap = {
        video: "Online Video",
        phone: "Phone Call",
        "in-person": "Office Visit",
      };

      const payload = {
        clientName,
        clientPhone,
        clientEmail: "client@counseldesk.in",
        serviceTitle: `${professional.type} Legal Consultation (${professional.practiceAreas?.[0] || "General Law"})`,
        assignedProfessional: `${professional.name} (${professional.type})`,
        consultationDate: selectedSlot,
        consultationMode: modeMap[selectedMode] || "Online Video",
        amount: professional.fee || "₹1,500",
        notes: notes || "Direct online booking from Directory",
      };

      const res = await fetch("/api/cases", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setIsBooked(true);
      } else {
        setBookingError(data.message || "Failed to book case. Please verify database connection.");
      }
    } catch (err: any) {
      setBookingError(err.message || "Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-dark/70 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-brand-white rounded-3xl max-w-xl w-full border border-gray-200 shadow-2xl overflow-hidden relative my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-light hover:bg-gray-200 flex items-center justify-center text-slate-dark transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isBooked ? (
          <div className="p-8 sm:p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-success-green/10 text-success-green flex items-center justify-center mb-6 border border-success-green/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold font-serif text-primary-blue mb-2">
              Consultation Confirmed!
            </h3>
            <p className="text-sm font-sans text-slate-dark/75 max-w-md mb-6 leading-relaxed">
              Your session with <strong>{professional.name}</strong> is scheduled for <strong>{selectedSlot}</strong> via <strong>{selectedMode.toUpperCase()}</strong> mode. Meeting invitation link sent to your phone/email.
            </p>
            <div className="bg-blue-50/70 border border-blue-100 p-4 rounded-xl text-xs font-sans text-primary-blue w-full max-w-md mb-6 text-left">
              <p className="font-bold mb-1">Booking Ref: #CD-BOOK-{Math.floor(10000 + Math.random() * 90000)}</p>
              <p>Consultation Fee: {professional.feeLabel}</p>
              <p>Encrypted Video Link will activate 10 mins prior to schedule.</p>
            </div>
            <Button variant="primary" size="md" onClick={onClose}>
              Done / Return to Directory
            </Button>
          </div>
        ) : (
          <div>
            {/* Header with Professional Mini-Profile */}
            <div className="p-6 bg-primary-blue text-brand-white flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-accent-gold shrink-0">
                <Image
                  src={getUnsplashUrl(professional.image, 120, 120)}
                  alt={professional.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold text-accent-gold uppercase tracking-wider font-sans block">
                  {professional.typeLabel}
                </span>
                <h3 className="text-lg font-bold font-serif text-brand-white">
                  {professional.name}
                </h3>
                <p className="text-xs text-brand-white/80 font-sans">
                  {professional.qualification} • {professional.experienceLabel}
                </p>
              </div>
            </div>

            {/* Booking Form */}
            <form onSubmit={handleBooking} className="p-6 space-y-6">
              
              {/* Consultation Mode Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 font-sans">
                  1. Select Consultation Mode
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedMode("video")}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-xs font-bold transition-all cursor-pointer ${
                      selectedMode === "video"
                        ? "border-accent-gold bg-accent-gold/15 text-primary-blue ring-1 ring-accent-gold"
                        : "border-gray-200 hover:bg-slate-light text-slate-dark"
                    }`}
                  >
                    <Video className="w-4 h-4 text-accent-gold" />
                    <span>HD Video Call</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMode("phone")}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-xs font-bold transition-all cursor-pointer ${
                      selectedMode === "phone"
                        ? "border-accent-gold bg-accent-gold/15 text-primary-blue ring-1 ring-accent-gold"
                        : "border-gray-200 hover:bg-slate-light text-slate-dark"
                    }`}
                  >
                    <Phone className="w-4 h-4 text-accent-gold" />
                    <span>Phone Call</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedMode("in-person")}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-xs font-bold transition-all cursor-pointer ${
                      selectedMode === "in-person"
                        ? "border-accent-gold bg-accent-gold/15 text-primary-blue ring-1 ring-accent-gold"
                        : "border-gray-200 hover:bg-slate-light text-slate-dark"
                    }`}
                  >
                    <Building className="w-4 h-4 text-accent-gold" />
                    <span>Chamber Visit</span>
                  </button>
                </div>
              </div>

              {/* Time Slot Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-dark uppercase tracking-wider mb-2 font-sans">
                  2. Select Available Date & Slot
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {availableSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-3 py-2 rounded-lg border text-xs font-semibold font-sans transition-colors cursor-pointer text-center ${
                        selectedSlot === slot
                          ? "bg-primary-blue text-brand-white border-primary-blue"
                          : "bg-slate-light/60 border-gray-200 text-slate-dark hover:bg-gray-200"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Client Info Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                    Your Name <span className="text-danger-red">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold text-xs font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                    Phone / WhatsApp <span className="text-danger-red">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent-gold text-xs font-sans"
                  />
                </div>
              </div>

              {bookingError && (
                <div className="p-3 rounded-xl bg-danger-red/10 border border-danger-red/30 text-danger-red text-xs font-sans">
                  {bookingError}
                </div>
              )}

              {/* Fee & Confirmation Action */}
              <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-dark/60 uppercase tracking-wider font-bold block font-sans">
                    Flat Consultation Fee
                  </span>
                  <span className="text-xl font-bold font-serif text-primary-blue">
                    ₹{professional.fee}
                  </span>
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  size="md"
                  className="font-bold px-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Booking..." : "Confirm & Reserve Slot"}
                </Button>
              </div>

            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
}
