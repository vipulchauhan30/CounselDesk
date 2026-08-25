"use client";

import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Users,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  X,
  Search,
  Filter,
  ShieldCheck,
  Star,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import Button from "@/components/Button";

interface ProfessionalItem {
  _id?: string;
  id?: string;
  name: string;
  type: "Lawyer" | "Chartered Accountant" | "Corporate Consultant";
  qualification: string;
  experience: string;
  practiceAreas: string[];
  location: string;
  fee: string;
  rating: number;
  reviewsCount: number;
  image: string;
  verified: boolean;
  status: "Active" | "Pending" | "Suspended";
}

export default function AdminProfessionalsPage() {
  const [professionals, setProfessionals] = useState<ProfessionalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    type: "Lawyer" as "Lawyer" | "Chartered Accountant" | "Corporate Consultant",
    qualification: "LLB, LLM (National Law School)",
    experience: "10+ years",
    practiceAreas: "Civil Law, Corporate Law, High Court Stay",
    location: "New Delhi",
    fee: "₹2,000",
    rating: 4.9,
    image: "/images/hero/advocate.jpg",
    verified: true,
    status: "Active" as "Active" | "Pending" | "Suspended",
  });

  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetchProfessionals();
  }, []);

  const fetchProfessionals = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/professionals");
      const data = await res.json();
      if (data.success) {
        setProfessionals(data.data);
      } else {
        setStatusMsg({ type: "error", text: data.message || "Database connection error" });
      }
    } catch (e: any) {
      setStatusMsg({ type: "error", text: e.message || "Failed to connect to backend server" });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddModal = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData({
      name: "",
      type: "Lawyer",
      qualification: "LLB, LLM (National Law University)",
      experience: "8+ years",
      practiceAreas: "High Court Litigation, Bail Matters, Commercial Disputes",
      location: "New Delhi",
      fee: "₹2,500",
      rating: 4.9,
      image: "/images/hero/advocate.jpg",
      verified: true,
      status: "Active",
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prof: ProfessionalItem) => {
    setIsEditing(true);
    setCurrentId(prof._id || prof.id || "");
    setFormData({
      name: prof.name,
      type: prof.type,
      qualification: prof.qualification,
      experience: prof.experience,
      practiceAreas: (prof.practiceAreas || []).join(", "),
      location: prof.location,
      fee: prof.fee,
      rating: prof.rating || 4.8,
      image: prof.image || "/images/hero/advocate.jpg",
      verified: prof.verified !== undefined ? prof.verified : true,
      status: prof.status || "Active",
    });
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploading(true);
      const data = new FormData();
      data.append("file", file);

      try {
        const res = await fetch("/api/upload", { method: "POST", body: data });
        const uploadRes = await res.json();
        if (uploadRes.success && uploadRes.url) {
          setFormData((prev) => ({ ...prev, image: uploadRes.url }));
          setStatusMsg({ type: "success", text: "Photo uploaded successfully" });
        }
      } catch (err) {
        setStatusMsg({ type: "error", text: "Failed to upload photo" });
      } finally {
        setUploading(false);
      }
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    const payload = {
      ...formData,
      practiceAreas: formData.practiceAreas
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean),
    };

    try {
      if (isEditing && currentId) {
        const res = await fetch(`/api/professionals/${currentId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "Partner profile updated successfully" });
          fetchProfessionals();
          setIsModalOpen(false);
        }
      } else {
        const res = await fetch("/api/professionals", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "New professional onboarded successfully" });
          fetchProfessionals();
          setIsModalOpen(false);
        }
      }
    } catch (err: any) {
      setStatusMsg({ type: "error", text: err.message || "Operation failed" });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to remove this professional?")) {
      try {
        const res = await fetch(`/api/professionals/${id}`, { method: "DELETE" });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "Professional profile removed successfully" });
          fetchProfessionals();
        }
      } catch (err) {
        setStatusMsg({ type: "error", text: "Failed to delete professional" });
      }
    }
  };

  const filteredProfessionals = professionals.filter((p) => {
    const matchesType =
      typeFilter === "All" ||
      (typeFilter === "Lawyer" && (p.type === "Lawyer" || p.type === "Advocate" || p.type === "Senior Counsel")) ||
      (typeFilter === "Chartered Accountant" && (p.type === "Chartered Accountant" || p.type === "CA")) ||
      (typeFilter === "Corporate Consultant" && (p.type === "Corporate Consultant" || p.type === "Company Secretary" || p.type === "CS")) ||
      p.type === typeFilter;

    const matchesSearch =
      (p.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.location || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.qualification || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.type || "").toLowerCase().includes(searchTerm.toLowerCase());

    return matchesType && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-brand-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold font-serif text-primary-blue">
            Professionals
          </h1>
          <p className="text-xs text-slate-dark/70 font-sans mt-1">
            Manage partner profiles, verify Bar Council & ICAI credentials, and set fees.
          </p>
        </div>

        <Button
          onClick={handleOpenAddModal}
          variant="primary"
          size="md"
          className="font-bold flex items-center gap-2 cursor-pointer shadow-md"
          icon={<Plus className="w-4 h-4" />}
        >
          Onboard Professional
        </Button>
      </div>

      {/* Alert Messages */}
      {statusMsg && (
        <div
          className={`p-4 rounded-xl flex items-center justify-between text-xs font-sans font-medium ${
            statusMsg.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMsg.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600" />
            )}
            <span>{statusMsg.text}</span>
          </div>
          <button onClick={() => setStatusMsg(null)} className="text-gray-400 hover:text-gray-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2 relative">
          <Search className="absolute left-3.5 top-3 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by advocate/CA name, city, or qualification..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-brand-white border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-primary-blue text-slate-dark"
          />
        </div>
        <div className="relative flex items-center">
          <Filter className="absolute left-3.5 text-accent-gold w-4 h-4 pointer-events-none" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-brand-white border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-primary-blue cursor-pointer text-slate-dark appearance-none"
          >
            <option value="All">All Professionals</option>
            <option value="Lawyer">Lawyers / Advocates</option>
            <option value="Chartered Accountant">Chartered Accountants (CA)</option>
            <option value="Corporate Consultant">Corporate Consultants</option>
          </select>
        </div>
      </div>

      {/* Professionals Table */}
      <div className="bg-brand-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-slate-light border-b border-gray-200 text-slate-dark/70 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Expert & Photo</th>
                <th className="py-3.5 px-4">Role & Qualification</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Fee & Rating</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-dark/50">
                    Loading professionals directory...
                  </td>
                </tr>
              ) : filteredProfessionals.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-dark/50">
                    No professionals found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredProfessionals.map((prof) => (
                  <tr key={prof._id || prof.id} className="hover:bg-slate-light/60 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gray-200 bg-slate-200">
                          {prof.image.startsWith("/") || prof.image.startsWith("http") ? (
                            <Image src={prof.image} alt={prof.name} fill className="object-cover" />
                          ) : (
                            <Image
                              src={`https://images.unsplash.com/${prof.image}?auto=format&fit=crop&w=120&q=80`}
                              alt={prof.name}
                              fill
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-primary-blue text-sm">{prof.name}</span>
                            {prof.verified && (
                              <span title="Bar/ICAI Verified">
                                <ShieldCheck className="w-4 h-4 text-accent-gold" />
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-slate-dark/60">{prof.experience} Exp</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-slate-dark block">{prof.type}</span>
                      <span className="text-[11px] text-gray-400">{prof.qualification}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 text-slate-dark font-medium">
                        <MapPin className="w-3.5 h-3.5 text-accent-gold" /> {prof.location}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-accent-gold text-sm block">{prof.fee}</span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-amber-600 font-bold">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {prof.rating || 4.8}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {prof.status || "Active"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(prof)}
                          className="p-1.5 rounded-lg border border-gray-200 text-slate-dark hover:text-primary-blue hover:border-primary-blue hover:bg-blue-50 transition-colors cursor-pointer"
                          title="Edit Profile"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(prof._id || prof.id || "")}
                          className="p-1.5 rounded-lg border border-gray-200 text-slate-dark hover:text-red-600 hover:border-red-300 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete Profile"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-brand-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
              <h3 className="text-xl font-bold font-serif text-primary-blue">
                {isEditing ? "Edit Partner Profile" : "Onboard New Advocate / CA"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-slate-dark rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="flex flex-col gap-4 text-xs font-sans">
              <div>
                <label className="block font-bold text-primary-blue mb-1">Full Name with Prefix</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Adv. Vikramaditya Rathore"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Professional Category</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  >
                    <option value="Advocate">Advocate / Senior Counsel</option>
                    <option value="Chartered Accountant">Chartered Accountant (CA)</option>
                    <option value="Corporate Consultant">Corporate Consultant</option>
                    <option value="Company Secretary">Company Secretary (CS)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-primary-blue mb-1">City / Location</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. New Delhi"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Qualifications</label>
                  <input
                    type="text"
                    required
                    placeholder="LLB, LLM / FCA"
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Experience</label>
                  <input
                    type="text"
                    placeholder="12+ years"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Consultation Fee</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹2,000"
                    value={formData.fee}
                    onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) || 4.8 })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
              </div>

              {/* Profile Photo */}
              <div>
                <label className="block font-bold text-primary-blue mb-1">Profile Photo</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="text"
                    placeholder="URL or upload below"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="flex-1 p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                  <label className="px-3 py-2.5 bg-slate-200 hover:bg-slate-300 rounded-lg cursor-pointer font-bold text-[11px] text-slate-900 flex items-center gap-1">
                    <UploadCloud className="w-4 h-4" />
                    <span>{uploading ? "..." : "Upload Photo"}</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-bold text-primary-blue mb-1">Practice Areas (Comma separated)</label>
                <input
                  type="text"
                  placeholder="High Court Litigation, Criminal Defense, Corporate M&A"
                  value={formData.practiceAreas}
                  onChange={(e) => setFormData({ ...formData, practiceAreas: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                />
              </div>

              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="verified-checkbox"
                  checked={formData.verified}
                  onChange={(e) => setFormData({ ...formData, verified: e.target.checked })}
                  className="w-4 h-4 text-primary-blue rounded cursor-pointer"
                />
                <label htmlFor="verified-checkbox" className="font-medium text-slate-dark cursor-pointer">
                  Mark as Bar Council / ICAI Verified
                </label>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 border border-gray-300 rounded-lg text-slate-dark font-medium hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <Button type="submit" variant="primary" size="md" className="font-bold cursor-pointer">
                  {isEditing ? "Save Changes" : "Onboard Professional"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
