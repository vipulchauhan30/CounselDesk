"use client";

import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  X,
  Search,
  Filter,
} from "lucide-react";
import Image from "next/image";
import Button from "@/components/Button";

interface ServiceItem {
  _id: string;
  title: string;
  category: "Legal" | "Taxation" | "Corporate" | "Regulatory" | "Audit";
  description: string;
  fee: string;
  turnaroundTime: string;
  image: string;
  featured: boolean;
  deliverables: string[];
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    category: "Legal" as "Legal" | "Taxation" | "Corporate" | "Regulatory" | "Audit",
    description: "",
    fee: "₹1,500",
    turnaroundTime: "24-48 Hours",
    image: "/images/hero/gavel.jpg",
    deliverables: "",
    featured: false,
  });

  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/services");
      const data = await res.json();
      if (data.success) {
        setServices(data.data);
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
      title: "",
      category: "Legal",
      description: "",
      fee: "₹1,500",
      turnaroundTime: "24-48 Hours",
      image: "/images/hero/gavel.jpg",
      deliverables: "Court Representation, Legal Notice Reply, Client Briefing",
      featured: false,
    });
    setUploadFile(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (service: ServiceItem) => {
    setIsEditing(true);
    setCurrentId(service._id);
    setFormData({
      title: service.title,
      category: service.category,
      description: service.description,
      fee: service.fee,
      turnaroundTime: service.turnaroundTime || "24-48 Hours",
      image: service.image || "/images/hero/gavel.jpg",
      deliverables: (service.deliverables || []).join(", "),
      featured: service.featured || false,
    });
    setUploadFile(null);
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadFile(file);
      setUploading(true);

      const data = new FormData();
      data.append("file", file);

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: data,
        });
        const uploadRes = await res.json();
        if (uploadRes.success && uploadRes.url) {
          setFormData((prev) => ({ ...prev, image: uploadRes.url }));
          setStatusMsg({ type: "success", text: "Image uploaded to server storage successfully" });
        }
      } catch (err) {
        setStatusMsg({ type: "error", text: "Failed to upload image" });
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
      deliverables: formData.deliverables
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      if (isEditing && currentId) {
        // UPDATE (PUT)
        const res = await fetch(`/api/services/${currentId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "Service updated successfully" });
          fetchServices();
          setIsModalOpen(false);
        }
      } else {
        // CREATE (POST)
        const res = await fetch("/api/services", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "New service created successfully" });
          fetchServices();
          setIsModalOpen(false);
        }
      }
    } catch (err: any) {
      setStatusMsg({ type: "error", text: err.message || "Operation failed" });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this service?")) {
      try {
        const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "Service deleted successfully" });
          fetchServices();
        }
      } catch (err) {
        setStatusMsg({ type: "error", text: "Failed to delete service" });
      }
    }
  };

  const filteredServices = services.filter((s) => {
    const matchesCategory = categoryFilter === "All" || s.category === categoryFilter;
    const matchesSearch =
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-brand-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold font-serif text-primary-blue">
            Services
          </h1>
          <p className="text-xs text-slate-dark/70 font-sans mt-1">
            Create, update, delete, and control pricing & deliverables for consultations.
          </p>
        </div>

        <Button
          onClick={handleOpenAddModal}
          variant="primary"
          size="md"
          className="font-bold flex items-center gap-2 cursor-pointer shadow-md"
          icon={<Plus className="w-4 h-4" />}
        >
          Add New Service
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
            placeholder="Search service title, description, or deliverables..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-brand-white border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-primary-blue text-slate-dark"
          />
        </div>
        <div className="relative flex items-center">
          <Filter className="absolute left-3.5 text-accent-gold w-4 h-4 pointer-events-none" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-brand-white border border-gray-200 rounded-xl text-xs font-sans focus:outline-none focus:ring-2 focus:ring-primary-blue cursor-pointer text-slate-dark appearance-none"
          >
            <option value="All">All Categories</option>
            <option value="Legal">Legal</option>
            <option value="Taxation">Taxation</option>
            <option value="Corporate">Corporate</option>
            <option value="Regulatory">Regulatory</option>
            <option value="Audit">Audit</option>
          </select>
        </div>
      </div>

      {/* Services Table / Cards */}
      <div className="bg-brand-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-slate-light border-b border-gray-200 text-slate-dark/70 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Service & Image</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Pricing</th>
                <th className="py-3.5 px-4">Turnaround</th>
                <th className="py-3.5 px-4">Deliverables</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-dark/50">
                    Loading services from database...
                  </td>
                </tr>
              ) : filteredServices.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-dark/50">
                    No services found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredServices.map((service) => (
                  <tr key={service._id} className="hover:bg-slate-light/60 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-gray-200">
                          <Image
                            src={service.image || "/images/hero/gavel.jpg"}
                            alt={service.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <span className="font-bold text-primary-blue text-sm block">{service.title}</span>
                          <p className="text-[11px] text-slate-dark/60 line-clamp-1 max-w-xs">{service.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-primary-blue border border-blue-100">
                        {service.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-bold text-accent-gold text-sm">{service.fee}</td>
                    <td className="py-4 px-4 text-slate-dark/80">{service.turnaroundTime}</td>
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {(service.deliverables || []).slice(0, 2).map((d, i) => (
                          <span key={i} className="text-[10px] bg-slate-100 text-slate-dark px-1.5 py-0.5 rounded">
                            {d}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(service)}
                          className="p-1.5 rounded-lg border border-gray-200 text-slate-dark hover:text-primary-blue hover:border-primary-blue hover:bg-blue-50 transition-colors cursor-pointer"
                          title="Edit Service"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(service._id)}
                          className="p-1.5 rounded-lg border border-gray-200 text-slate-dark hover:text-red-600 hover:border-red-300 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete Service"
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
                {isEditing ? "Edit Service" : "Create New Practice Service"}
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
                <label className="block font-bold text-primary-blue mb-1">Service Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Civil Suit Drafting & High Court Stay Petition"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark focus:ring-2 focus:ring-primary-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  >
                    <option value="Legal">Legal</option>
                    <option value="Taxation">Taxation</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Regulatory">Regulatory</option>
                    <option value="Audit">Audit</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Consultation Fee</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹2,500"
                    value={formData.fee}
                    onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-primary-blue mb-1">Turnaround Time</label>
                <input
                  type="text"
                  placeholder="e.g. 24-48 Hours"
                  value={formData.turnaroundTime}
                  onChange={(e) => setFormData({ ...formData, turnaroundTime: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                />
              </div>

              <div>
                <label className="block font-bold text-primary-blue mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Provide comprehensive details of legal representation..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                />
              </div>

              {/* Image Uploader */}
              <div>
                <label className="block font-bold text-primary-blue mb-1">Service Cover Image</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="text"
                    placeholder="URL or /images/hero/... or upload below"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="flex-1 p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                  <label className="px-3 py-2.5 bg-slate-200 hover:bg-slate-300 rounded-lg cursor-pointer font-bold text-[11px] text-slate-900 flex items-center gap-1">
                    <UploadCloud className="w-4 h-4" />
                    <span>{uploading ? "..." : "Upload File"}</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-bold text-primary-blue mb-1">
                  Deliverables (Comma separated)
                </label>
                <input
                  type="text"
                  placeholder="Court Plaint Drafting, Urgent Interim Relief, Senior Briefing"
                  value={formData.deliverables}
                  onChange={(e) => setFormData({ ...formData, deliverables: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                />
              </div>

              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="featured-checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 text-primary-blue rounded cursor-pointer"
                />
                <label htmlFor="featured-checkbox" className="font-medium text-slate-dark cursor-pointer">
                  Feature this service on homepage highlights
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
                  {isEditing ? "Save Changes" : "Create Service"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
