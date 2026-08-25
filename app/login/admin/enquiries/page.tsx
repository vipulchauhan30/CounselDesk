"use client";

import React, { useState, useEffect } from "react";
import {
  MailQuestion,
  Trash2,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  X,
  Search,
  Filter,
  Eye,
  MessageSquare,
} from "lucide-react";

interface EnquiryItem {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceInterest: string;
  subject: string;
  message: string;
  status: "New" | "Contacted" | "In-Review" | "Resolved" | "Closed";
  notes?: string;
  createdAt: string;
}

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Modal State for reading full message
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryItem | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/enquiries");
      const data = await res.json();
      if (data.success) {
        setEnquiries(data.data);
      } else {
        setStatusMsg({ type: "error", text: data.message || "Database connection error" });
      }
    } catch (e: any) {
      setStatusMsg({ type: "error", text: e.message || "Failed to connect to backend server" });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setStatusMsg({ type: "success", text: `Enquiry marked as ${newStatus}` });
        fetchEnquiries();
        if (selectedEnquiry && selectedEnquiry._id === id) {
          setSelectedEnquiry({ ...selectedEnquiry, status: newStatus as any });
        }
      }
    } catch (e) {
      setStatusMsg({ type: "error", text: "Failed to update enquiry status" });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this enquiry record?")) {
      try {
        const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "Enquiry deleted successfully" });
          fetchEnquiries();
          setSelectedEnquiry(null);
        }
      } catch (e) {
        setStatusMsg({ type: "error", text: "Failed to delete enquiry" });
      }
    }
  };

  const filteredEnquiries = enquiries.filter((enq) => {
    const matchesStatus = statusFilter === "All" || enq.status === statusFilter;
    const matchesSearch =
      enq.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enq.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enq.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enq.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enq.message.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-brand-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold font-serif text-primary-blue">
            Enquiries
          </h1>
          <p className="text-xs text-slate-dark/70 font-sans mt-1">
            Review incoming consultation queries, follow up with clients, and track statuses.
          </p>
        </div>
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
            placeholder="Search by client name, email, phone, or message contents..."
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
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="In-Review">In-Review</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-brand-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-slate-light border-b border-gray-200 text-slate-dark/70 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Sender & Contact</th>
                <th className="py-3.5 px-4">Subject & Interest</th>
                <th className="py-3.5 px-4">Message Snippet</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-dark/50">
                    Loading inquiries...
                  </td>
                </tr>
              ) : filteredEnquiries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-dark/50">
                    No enquiries found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredEnquiries.map((enq) => (
                  <tr key={enq._id} className="hover:bg-slate-light/60 transition-colors">
                    <td className="py-4 px-4">
                      <span className="font-bold text-primary-blue text-sm block">{enq.fullName}</span>
                      <div className="flex items-center gap-3 text-[11px] text-slate-dark/70 mt-1">
                        <a href={`tel:${enq.phone}`} className="flex items-center gap-1 text-primary-blue hover:text-accent-gold">
                          <Phone className="w-3 h-3 text-accent-gold" /> {enq.phone}
                        </a>
                        <a href={`mailto:${enq.email}`} className="flex items-center gap-1 text-gray-400 hover:text-primary-blue">
                          <Mail className="w-3 h-3" /> {enq.email}
                        </a>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-slate-dark block max-w-xs truncate">{enq.subject}</span>
                      <span className="text-[11px] text-accent-gold font-medium">{enq.serviceInterest}</span>
                    </td>
                    <td className="py-4 px-4 max-w-xs">
                      <p className="text-slate-dark/70 line-clamp-2 leading-relaxed">{enq.message}</p>
                    </td>
                    <td className="py-4 px-4">
                      <select
                        value={enq.status}
                        onChange={(e) => handleStatusChange(enq._id, e.target.value)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
                          enq.status === "New"
                            ? "bg-blue-50 text-blue-800 border-blue-300"
                            : enq.status === "Contacted"
                            ? "bg-amber-50 text-amber-800 border-amber-300"
                            : enq.status === "In-Review"
                            ? "bg-purple-50 text-purple-800 border-purple-300"
                            : enq.status === "Resolved"
                            ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="In-Review">In-Review</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedEnquiry(enq)}
                          className="p-1.5 rounded-lg border border-gray-200 text-slate-dark hover:text-primary-blue hover:border-primary-blue hover:bg-blue-50 transition-colors cursor-pointer"
                          title="View Full Message"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(enq._id)}
                          className="p-1.5 rounded-lg border border-gray-200 text-slate-dark hover:text-red-600 hover:border-red-300 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete Enquiry"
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

      {/* DETAIL MODAL */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-brand-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
              <div>
                <span className="text-[10px] uppercase font-bold text-accent-gold tracking-widest">Enquiry Details</span>
                <h3 className="text-xl font-bold font-serif text-primary-blue mt-0.5">
                  {selectedEnquiry.subject}
                </h3>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-1.5 text-gray-400 hover:text-slate-dark rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4 text-xs font-sans text-slate-dark">
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-light border border-gray-150">
                <div>
                  <span className="block text-[10px] text-gray-400 uppercase font-bold">Client Name</span>
                  <span className="font-bold text-primary-blue text-sm">{selectedEnquiry.fullName}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-gray-400 uppercase font-bold">Service Interest</span>
                  <span className="font-bold text-accent-gold">{selectedEnquiry.serviceInterest}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-gray-400 uppercase font-bold">Phone Number</span>
                  <a href={`tel:${selectedEnquiry.phone}`} className="font-medium text-primary-blue hover:underline">
                    {selectedEnquiry.phone}
                  </a>
                </div>
                <div>
                  <span className="block text-[10px] text-gray-400 uppercase font-bold">Email Address</span>
                  <a href={`mailto:${selectedEnquiry.email}`} className="font-medium text-primary-blue hover:underline">
                    {selectedEnquiry.email}
                  </a>
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-bold text-primary-blue mb-1">Full Message</span>
                <div className="p-4 rounded-xl bg-slate-light border border-gray-200 leading-relaxed whitespace-pre-wrap">
                  {selectedEnquiry.message}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${selectedEnquiry.phone}`}
                    className="px-3.5 py-2 bg-primary-blue text-brand-white rounded-lg font-bold flex items-center gap-1.5 hover:bg-blue-900 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-accent-gold" /> Call Client
                  </a>
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="px-3.5 py-2 bg-slate-light border border-gray-300 text-slate-dark rounded-lg font-bold flex items-center gap-1.5 hover:bg-slate-200 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-primary-blue" /> Send Email
                  </a>
                </div>

                <button
                  onClick={() => setSelectedEnquiry(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-slate-dark font-medium hover:bg-slate-100 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
