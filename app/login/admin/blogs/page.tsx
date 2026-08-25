"use client";

import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  FileText,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  X,
  Search,
  Filter,
  Eye,
  Tag,
} from "lucide-react";
import Image from "next/image";
import Button from "@/components/Button";

interface BlogItem {
  _id: string;
  title: string;
  slug: string;
  category: "Legal Insights" | "Corporate Law" | "Taxation & GST" | "Property Law" | "Litigation";
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  coverImage: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
}

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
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
    slug: "",
    category: "Legal Insights" as "Legal Insights" | "Corporate Law" | "Taxation & GST" | "Property Law" | "Litigation",
    author: "Adv. Rajesh Varma",
    authorRole: "Senior High Court Advocate",
    readTime: "5 min read",
    coverImage: "/images/hero/law-books.jpg",
    excerpt: "",
    content: "",
    tags: "Law, Compliance, Advisory",
    published: true,
  });

  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/blogs");
      const data = await res.json();
      if (data.success) {
        setBlogs(data.data);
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
      slug: "",
      category: "Legal Insights",
      author: "Adv. Rajesh Varma",
      authorRole: "Senior Advocate",
      readTime: "5 min read",
      coverImage: "/images/hero/law-books.jpg",
      excerpt: "",
      content: "",
      tags: "Tax, Legal, Advisory",
      published: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (blog: BlogItem) => {
    setIsEditing(true);
    setCurrentId(blog._id);
    setFormData({
      title: blog.title,
      slug: blog.slug,
      category: blog.category,
      author: blog.author,
      authorRole: blog.authorRole,
      readTime: blog.readTime,
      coverImage: blog.coverImage || "/images/hero/law-books.jpg",
      excerpt: blog.excerpt,
      content: blog.content,
      tags: (blog.tags || []).join(", "),
      published: blog.published !== undefined ? blog.published : true,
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
          setFormData((prev) => ({ ...prev, coverImage: uploadRes.url }));
          setStatusMsg({ type: "success", text: "Cover image uploaded successfully" });
        }
      } catch (err) {
        setStatusMsg({ type: "error", text: "Failed to upload cover image" });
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
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      if (isEditing && currentId) {
        const res = await fetch(`/api/blogs/${currentId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "Article updated successfully" });
          fetchBlogs();
          setIsModalOpen(false);
        }
      } else {
        const res = await fetch("/api/blogs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "New article published successfully" });
          fetchBlogs();
          setIsModalOpen(false);
        }
      }
    } catch (err: any) {
      setStatusMsg({ type: "error", text: err.message || "Operation failed" });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this article?")) {
      try {
        const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
        const data = await res.json();
        if (data.success) {
          setStatusMsg({ type: "success", text: "Article deleted successfully" });
          fetchBlogs();
        }
      } catch (err) {
        setStatusMsg({ type: "error", text: "Failed to delete article" });
      }
    }
  };

  const filteredBlogs = blogs.filter((b) => {
    const matchesCategory = categoryFilter === "All" || b.category === categoryFilter;
    const matchesSearch =
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-brand-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold font-serif text-primary-blue">
            Blogs
          </h1>
          <p className="text-xs text-slate-dark/70 font-sans mt-1">
            Author and publish legal briefs, tax updates, and regulatory articles.
          </p>
        </div>

        <Button
          onClick={handleOpenAddModal}
          variant="primary"
          size="md"
          className="font-bold flex items-center gap-2 cursor-pointer shadow-md"
          icon={<Plus className="w-4 h-4" />}
        >
          Publish Article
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
            placeholder="Search by article title, author, or excerpt..."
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
            <option value="Legal Insights">Legal Insights</option>
            <option value="Corporate Law">Corporate Law</option>
            <option value="Taxation & GST">Taxation & GST</option>
            <option value="Property Law">Property Law</option>
            <option value="Litigation">Litigation</option>
          </select>
        </div>
      </div>

      {/* Articles Table */}
      <div className="bg-brand-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-slate-light border-b border-gray-200 text-slate-dark/70 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Article & Cover</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Author</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-dark/50">
                    Loading articles...
                  </td>
                </tr>
              ) : filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-dark/50">
                    No articles found matching your filters.
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((b) => (
                  <tr key={b._id} className="hover:bg-slate-light/60 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-gray-200">
                          <Image
                            src={b.coverImage || "/images/hero/law-books.jpg"}
                            alt={b.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <span className="font-bold text-primary-blue text-sm block max-w-sm">{b.title}</span>
                          <p className="text-[11px] text-slate-dark/60 line-clamp-1 max-w-xs">{b.excerpt}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-800 border border-indigo-100">
                        {b.category}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-slate-dark block">{b.author}</span>
                      <span className="text-[10px] text-gray-400">{b.authorRole}</span>
                    </td>
                    <td className="py-4 px-4 text-slate-dark/80">{b.date}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          b.published
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {b.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(b)}
                          className="p-1.5 rounded-lg border border-gray-200 text-slate-dark hover:text-primary-blue hover:border-primary-blue hover:bg-blue-50 transition-colors cursor-pointer"
                          title="Edit Article"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(b._id)}
                          className="p-1.5 rounded-lg border border-gray-200 text-slate-dark hover:text-red-600 hover:border-red-300 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete Article"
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
          <div className="bg-brand-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
              <h3 className="text-xl font-bold font-serif text-primary-blue">
                {isEditing ? "Edit Article" : "Publish New Knowledge Article"}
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
                <label className="block font-bold text-primary-blue mb-1">Article Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Navigating Corporate Mergers & NCLT Approvals in India"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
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
                    <option value="Legal Insights">Legal Insights</option>
                    <option value="Corporate Law">Corporate Law</option>
                    <option value="Taxation & GST">Taxation & GST</option>
                    <option value="Property Law">Property Law</option>
                    <option value="Litigation">Litigation</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Estimated Read Time</label>
                  <input
                    type="text"
                    placeholder="e.g. 5 min read"
                    value={formData.readTime}
                    onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Author Name</label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
                <div>
                  <label className="block font-bold text-primary-blue mb-1">Author Role</label>
                  <input
                    type="text"
                    value={formData.authorRole}
                    onChange={(e) => setFormData({ ...formData, authorRole: e.target.value })}
                    className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                  />
                </div>
              </div>

              {/* Cover Image */}
              <div>
                <label className="block font-bold text-primary-blue mb-1">Cover Image</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="text"
                    placeholder="/images/hero/... or upload below"
                    value={formData.coverImage}
                    onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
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
                <label className="block font-bold text-primary-blue mb-1">Short Excerpt</label>
                <textarea
                  rows={2}
                  required
                  placeholder="A concise summary displayed on the blog card and search previews..."
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                />
              </div>

              <div>
                <label className="block font-bold text-primary-blue mb-1">Full Article Content (Markdown / Text)</label>
                <textarea
                  rows={6}
                  required
                  placeholder="Detailed legal explanation, case precedents, statutory references..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark font-mono text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-primary-blue mb-1">Tags (Comma separated)</label>
                <input
                  type="text"
                  placeholder="GST, Income Tax, High Court, Bail"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full p-2.5 bg-slate-light border border-gray-200 rounded-lg text-slate-dark"
                />
              </div>

              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="published-checkbox"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  className="w-4 h-4 text-primary-blue rounded cursor-pointer"
                />
                <label htmlFor="published-checkbox" className="font-medium text-slate-dark cursor-pointer">
                  Publish live immediately on Knowledge Hub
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
                  {isEditing ? "Save Changes" : "Publish Article"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
