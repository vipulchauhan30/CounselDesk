"use client";

import React from "react";
import { MOCK_INVOICES } from "@/utils/dashboardData";
import { IndianRupee, Download, CheckCircle2, FileText, CreditCard } from "lucide-react";
import Button from "../Button";

export default function BillingInvoicesTab() {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-brand-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <IndianRupee className="w-5 h-5 text-accent-gold" />
            <h2 className="text-lg font-bold font-serif text-primary-blue">
              Billing Ledger & Official GST Invoices
            </h2>
          </div>
          <p className="text-xs text-slate-dark/70 font-sans">
            Download compliant tax invoices with input tax credit (ITC) breakdown for your company filings.
          </p>
        </div>

        <div className="bg-blue-50 px-4 py-2 rounded-xl text-xs font-sans text-primary-blue font-bold border border-blue-100 shrink-0">
          Total Spent: ₹4,700 (100% Settled)
        </div>
      </div>

      {/* Invoices List */}
      <div className="bg-brand-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-200">
          {MOCK_INVOICES.map((inv) => (
            <div
              key={inv.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-light/50 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-light text-primary-blue flex items-center justify-center shrink-0 border border-gray-200">
                  <FileText className="w-5 h-5 text-accent-gold" />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-bold font-serif text-primary-blue">
                      {inv.description}
                    </h3>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-success-green/15 text-success-green font-sans">
                      {inv.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-dark/70 font-sans">
                    With <strong>{inv.professionalName}</strong> • Inv #{inv.invoiceNumber} • Paid via {inv.paymentMethod} on {inv.date}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 shrink-0">
                <div className="text-right">
                  <span className="text-sm font-extrabold font-serif text-primary-blue block">
                    ₹{inv.totalPaid.toFixed(2)}
                  </span>
                  <span className="text-[10px] text-slate-dark/50 font-sans">
                    (Base: ₹{inv.amount.toFixed(2)} + GST: ₹{inv.gstAmount.toFixed(2)})
                  </span>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs font-semibold py-1.5"
                  icon={<Download className="w-3.5 h-3.5" />}
                  onClick={() => alert(`Generating Official Tax Invoice PDF: ${inv.invoiceNumber}`)}
                >
                  GST Invoice
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
