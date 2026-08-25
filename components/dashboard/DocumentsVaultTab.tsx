"use client";

import React, { useState } from "react";
import { MOCK_VAULT_DOCUMENTS, VaultDocument } from "@/utils/dashboardData";
import { ShieldCheck, FileText, Download, Upload, Plus, Lock, CheckCircle2 } from "lucide-react";
import Button from "../Button";

export default function DocumentsVaultTab() {
  const [documents, setDocuments] = useState<VaultDocument[]>(MOCK_VAULT_DOCUMENTS);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<"Contract" | "Notice" | "ITR Filing" | "Corporate">("Contract");

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const newDoc: VaultDocument = {
      id: `doc-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      fileSize: "1.8 MB",
      uploadDate: "Just now",
      encryptionStatus: "256-Bit Encrypted",
      uploadedBy: "Vikram Malhotra",
    };

    setDocuments((prev) => [newDoc, ...prev]);
    setShowUploadModal(false);
    setNewTitle("");
  };

  return (
    <div className="space-y-6">
      
      {/* Header and Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-brand-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Lock className="w-5 h-5 text-accent-gold" />
            <h2 className="text-lg font-bold font-serif text-primary-blue">
              Encrypted Case Briefcase & Document Vault
            </h2>
          </div>
          <p className="text-xs text-slate-dark/70 font-sans">
            All files are encrypted at rest with AES-256 and accessible only to you and your assigned counsel.
          </p>
        </div>

        <Button
          variant="accent"
          size="sm"
          className="font-bold text-xs shrink-0"
          icon={<Plus className="w-3.5 h-3.5" />}
          onClick={() => setShowUploadModal(true)}
        >
          Upload New File
        </Button>
      </div>

      {/* Documents Grid / Table */}
      <div className="bg-brand-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-200">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-light/50 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary-blue flex items-center justify-center shrink-0 border border-blue-100">
                  <FileText className="w-5 h-5 text-accent-gold" />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-bold font-serif text-primary-blue">
                      {doc.title}
                    </h3>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-light text-slate-dark font-sans">
                      {doc.category}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-dark/60 font-sans">
                    <span>{doc.fileSize}</span>
                    <span>•</span>
                    <span>Uploaded: {doc.uploadDate}</span>
                    <span>•</span>
                    <span className="text-success-green font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      {doc.encryptionStatus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs font-semibold py-1.5"
                  icon={<Download className="w-3.5 h-3.5" />}
                  onClick={() => alert(`Downloading secure encrypted document: "${doc.title}"`)}
                >
                  Download File
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-dark/70 backdrop-blur-sm">
          <div className="bg-brand-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-gray-200 shadow-2xl">
            <h3 className="text-xl font-bold font-serif text-primary-blue mb-1">
              Upload Case Document to Vault
            </h3>
            <p className="text-xs text-slate-dark/70 font-sans mb-6">
              Files are automatically encrypted before storage.
            </p>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                  Document Title <span className="text-danger-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Share Purchase Agreement Draft"
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-dark mb-1 font-sans">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs font-sans focus:outline-none focus:ring-2 focus:ring-accent-gold bg-brand-white"
                >
                  <option value="Contract">Contract / Agreement</option>
                  <option value="Notice">Court Notice / Summons</option>
                  <option value="ITR Filing">Tax / ITR / GST Computation</option>
                  <option value="Corporate">Corporate Secretarial</option>
                </select>
              </div>

              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center bg-slate-light/60">
                <Upload className="w-6 h-6 text-accent-gold mx-auto mb-1.5" />
                <p className="text-xs font-bold text-primary-blue">
                  Click or drag file (PDF, DOCX, XLSX up to 50MB)
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowUploadModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="accent" size="sm" className="font-bold">
                  Encrypt & Upload
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
