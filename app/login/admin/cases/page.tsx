"use client";

import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Calendar,
  CheckCircle2,
  AlertCircle,
  X,
  Search,
  Filter,
  Phone,
  Mail,
  Video,
  Building,
} from "lucide-react";
import Button from "@/components/Button";

interface CaseItem {
  _id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  serviceTitle: string;
  assignedProfessional: string;
  consultationDate: string;
  consultationMode: "Online Video" | "Phone Call" | "Office Visit";
  status: "Pending" | "Confirmed" | "In-Progress" | "Completed" | "Cancelled";
  amount: string;
  notes?: string;
}

export default function AdminCasesPage() {
  const [cases, setCases] = useState<CaseItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    serviceTitle: "",
    assignedProfessional: "Adv. Rajesh Varma (Senior Counsel)",
    consultationDate: "",
    consultationMode: "Online Video" as "Online Video" | "Phone Call" | "Office Visit",
    status: "Pending" as "Pending" | "Confirmed" | "In-Progress" | "Completed" | "Cancelled",
    amount: "₹1,500",
    notes: "",
  });

  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/cases");
      const data = await res.json();
      if (data.success) {
        setCases(data.data);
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
      clientName: "",
      clientEmail: "",
      clientPhone: "",
      serviceTitle: "Civil & Commercial Litigation",
      assignedProfessional: "Adv. Rajesh Varma (Senior Counsel)",
      consultationDate: new Date().toISOString().slice(0, 16),
      consultationMode: "Online Video",
      status: "Pending",
      amount: "₹2,500",
      notes: "Urgent initial legal consultation required.",
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (caseItem: CaseItem) => {
    setIsEditing(true);
    setCurrentId(caseItem._id);
    setFormData({
      clientName: caseItem.clientName,
      clientEmail: caseItem.clientEmail,
      clientPhone: caseItem.clientPhone,
      serviceTitle: caseItem.serviceTitle,
      assignedProfessional: caseItem.assignedProfessional,
      consultationDate: caseItem.consultationDate,
      consultationMode: caseItem.consultationMode,
      status: caseItem.status,
      amount: caseItem.amount || "₹1,500",
      notes: caseItem.notes || "",
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    try {
      if (isEditing && currentId) {
        const res = await fetch(`/api/cases/${currentId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "Case details updated successfully" });
          fetchCases();
          setIsModalOpen(false);
        }
      } else {
        const res = await fetch("/api/cases", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "New consultation case logged successfully" });
          fetchCases();
          setIsModalOpen(false);
        }
      }
    } catch (err: any) {
      setStatusMsg({ type: "error", text: err.message || "Operation failed" });
    }
  };

  const handleQuickStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/cases/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        fetchCases();
        setStatusMsg({ type: "success", text: `Case status changed to ${newStatus}` });
      }
    } catch (e) {
      setStatusMsg({ type: "error", text: "Failed to update status" });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this consultation case?")) {
      try {
        const res = await fetch(`/api/cases/${id}`, { method: "DELETE" });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "Case record removed successfully" });
          fetchCases();
        }
      } catch (err) {
        setStatusMsg({ type: "error", text: "Failed to delete case" });
      }
    }
  };

  const filteredCases = cases.filter((c) => {
    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    const matchesSearch =
      c.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.clientPhone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.serviceTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.assignedProfessional.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-brand-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold font-serif text-primary-blue">
            Cases
          </h1>
          <p className="text-xs text-slate-dark/70 font-sans mt-1">
            Track client bookings, advocate assignments, fee disbursements, and status workflows.
          </p>
        </div>

        <Button
          onClick={handleOpenAddModal}
          variant="primary"
          size="md"
          className="font-bold flex items-center gap-2 cursor-pointer shadow-md"
          icon={<Plus className="w-4 h-4" />}
        >
          Book / Add Case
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
            placeholder="Search by client name, phone number, advocate, or service..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-brand-white border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-primary-blue text-slate-dark"
          />
        </div>
        <div className="relative flex items-center">
          <Filter className="absolute left-3.5 text-accent-gold w-4 h-4 pointer-events-none" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-brand-white border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-primary-blue cursor-pointer text-slate-dark appearance-none"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="In-Progress">In-Progress</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Cases Table */}
      <div className="bg-brand-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-slate-light border-b border-gray-200 text-slate-dark/70 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Client Details</th>
                <th className="py-3.5 px-4">Service & Fee</th>
                <th className="py-3.5 px-4">Assigned Expert</th>
                <th className="py-3.5 px-4">Date & Mode</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-dark/50">
                    Loading consultation cases...
                  </td>
                </tr>
              ) : filteredCases.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-dark/50">
                    No cases found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredCases.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-light/60 transition-colors">
                    <td className="py-4 px-4">
                      <span className="font-bold text-primary-blue text-sm block">{c.clientName}</span>
                      <div className="flex items-center gap-2 text-[11px] text-slate-dark/70 mt-0.5">
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-accent-gold" /> {c.clientPhone}</span>
                      </div>
                      <span className="text-[11px] text-gray-400 block truncate max-w-xs">{c.clientEmail}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-slate-dark block max-w-xs truncate">{c.serviceTitle}</span>
                      <span className="text-accent-gold font-bold text-xs">{c.amount}</span>
                    </td>
                    <td className="py-4 px-4 font-medium text-slate-dark/90">
                      {c.assignedProfessional}
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-slate-dark block">{c.consultationDate}</span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-primary-blue mt-0.5">
                        {c.consultationMode === "Online Video" && <Video className="w-3 h-3 text-accent-gold" />}
                        {c.consultationMode === "Phone Call" && <Phone className="w-3 h-3 text-accent-gold" />}
                        {c.consultationMode === "Office Visit" && <Building className="w-3 h-3 text-accent-gold" />}
                        {c.consultationMode}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <select
                        value={c.status}
                        onChange={(e) => handleQuickStatusChange(c._id, e.target.value)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
                          c.status === "Confirmed"
                            ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                            : c.status === "Pending"
                            ? "bg-amber-50 text-amber-800 border-amber-300"
                            : c.status === "In-Progress"
                            ? "bg-blue-50 text-blue-800 border-blue-300"
                            : c.status === "Completed"
                            ? "bg-purple-50 text-purple-800 border-purple-300"
                            : "bg-red-50 text-red-800 border-red-300"
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="In-Progress">In-Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(c)}
                          className="p-1.5 rounded-lg border border-gray-200 text-slate-dark hover:text-primary-blue hover:border-primary-blue hover:bg-blue-50 transition-colors cursor-pointer"
                          title="Edit Case"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(c._id)}
                          className="p-1.5 rounded-lg border border-gray-200 text-slate-dark hover:text-red-600 hover:border-red-300 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete Case"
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
                {isEditing ? "Edit Consultation Case" : "Add Consultation Booking"}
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
                <label className="block font-bold text-primary-blue mb-1">Client Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Advait Singhania"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Client Phone</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.clientPhone}
                    onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Client Email</label>
                  <input
                    type="email"
                    placeholder="client@gmail.com"
                    value={formData.clientEmail}
                    onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-primary-blue mb-1">Service Required</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. NCLT Insolvency Defense & Corporate Advisory"
                  value={formData.serviceTitle}
                  onChange={(e) => setFormData({ ...formData, serviceTitle: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Assigned Counsel / CA</label>
                  <input
                    type="text"
                    required
                    value={formData.assignedProfessional}
                    onChange={(e) => setFormData({ ...formData, assignedProfessional: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Consultation Fee</label>
                  <input
                    type="text"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Date & Time</label>
                  <input
                    type="text"
                    required
                    placeholder="2026-08-30 11:00 AM"
                    value={formData.consultationDate}
                    onChange={(e) => setFormData({ ...formData, consultationDate: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Consultation Mode</label>
                  <select
                    value={formData.consultationMode}
                    onChange={(e) => setFormData({ ...formData, consultationMode: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  >
                    <option value="Online Video">Online Video</option>
                    <option value="Phone Call">Phone Call</option>
                    <option value="Office Visit">Office Visit</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-primary-blue mb-1">Case Notes / Brief</label>
                <textarea
                  rows={3}
                  placeholder="Additional context, documents received, or procedural milestones..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                />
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
                  {isEditing ? "Save Changes" : "Create Case"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
