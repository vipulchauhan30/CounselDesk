"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FolderKanban,
  Briefcase,
  FileText,
  MailQuestion,
  Users,
  ArrowUpRight,
  Plus,
  Calendar,
  Phone,
  Video,
  Building,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";

export default function AdminDashboardOverview() {
  const [stats, setStats] = useState({
    servicesCount: 4,
    casesCount: 4,
    blogsCount: 3,
    enquiriesCount: 3,
    professionalsCount: 4,
  });

  const [recentCases, setRecentCases] = useState<any[]>([]);
  const [recentEnquiries, setRecentEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [servicesRes, casesRes, blogsRes, enquiriesRes, profRes] = await Promise.allSettled([
          fetch("/api/services").then((r) => r.json()),
          fetch("/api/cases").then((r) => r.json()),
          fetch("/api/blogs").then((r) => r.json()),
          fetch("/api/enquiries").then((r) => r.json()),
          fetch("/api/professionals").then((r) => r.json()),
        ]);

        const casesData = casesRes.status === "fulfilled" && casesRes.value.success ? casesRes.value.data : [];
        const enquiriesData = enquiriesRes.status === "fulfilled" && enquiriesRes.value.success ? enquiriesRes.value.data : [];

        setRecentCases(casesData.slice(0, 4));
        setRecentEnquiries(enquiriesData.slice(0, 3));

        setStats({
          servicesCount: servicesRes.status === "fulfilled" && servicesRes.value.success ? servicesRes.value.data.length : 4,
          casesCount: casesData.length || 4,
          blogsCount: blogsRes.status === "fulfilled" && blogsRes.value.success ? blogsRes.value.data.length : 3,
          enquiriesCount: enquiriesData.length || 3,
          professionalsCount: profRes.status === "fulfilled" && profRes.value.success ? profRes.value.data.length : 4,
        });
      } catch (e) {
        console.error("Dashboard fetch error:", e);
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  const cards = [
    {
      title: "Services",
      value: stats.servicesCount,
      link: "/login/admin/services",
      icon: Briefcase,
      iconBg: "bg-blue-100 text-blue-700",
      accentBorder: "hover:border-blue-300",
    },
    {
      title: "Cases",
      value: stats.casesCount,
      link: "/login/admin/cases",
      icon: FolderKanban,
      iconBg: "bg-amber-100 text-amber-700",
      accentBorder: "hover:border-amber-300",
    },
    {
      title: "Blogs",
      value: stats.blogsCount,
      link: "/login/admin/blogs",
      icon: FileText,
      iconBg: "bg-indigo-100 text-indigo-700",
      accentBorder: "hover:border-indigo-300",
    },
    {
      title: "Enquiries",
      value: stats.enquiriesCount,
      link: "/login/admin/enquiries",
      icon: MailQuestion,
      iconBg: "bg-emerald-100 text-emerald-700",
      accentBorder: "hover:border-emerald-300",
    },
    {
      title: "Professionals",
      value: stats.professionalsCount,
      link: "/login/admin/professionals",
      icon: Users,
      iconBg: "bg-purple-100 text-purple-700",
      accentBorder: "hover:border-purple-300",
    },
  ];

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Welcome Banner */}
      <div className="bg-primary-blue rounded-2xl p-6 sm:p-8 text-brand-white shadow-md border border-blue-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-white tracking-tight">
            Welcome to CounselDesk Administration
          </h1>
          <p className="text-base text-blue-100/90 mt-2 max-w-2xl leading-relaxed">
            Manage your legal services, consultation bookings, blog articles, verified partners, and client inquiries.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/login/admin/services"
            className="px-4 py-2.5 bg-accent-gold text-slate-950 font-semibold text-sm rounded-xl hover:bg-amber-400 transition-colors shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Service
          </Link>
          <Link
            href="/login/admin/blogs"
            className="px-4 py-2.5 bg-white/10 text-white border border-white/20 font-semibold text-sm rounded-xl hover:bg-white/20 transition-colors flex items-center gap-2"
          >
            <FileText className="w-4 h-4 text-accent-gold" />
            Publish Article
          </Link>
        </div>
      </div>

      {/* 5 Clean KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.link}
              className={`bg-brand-white rounded-2xl p-5 border border-gray-200/90 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group ${card.accentBorder}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.iconBg} shadow-xs`}>
                  <Icon className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-primary-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>

              <div>
                <span className="text-sm font-medium text-slate-500 block mb-1">
                  {card.title}
                </span>
                <div className="text-3xl font-bold font-sans text-slate-900 tracking-tight">
                  {loading ? "..." : card.value}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Two Column Section: Recent Cases & Client Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Recent Consultation Cases */}
        <div className="lg:col-span-2 bg-brand-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-lg sm:text-xl font-bold font-serif text-primary-blue">
                  Recent Cases & Appointments
                </h3>
                <p className="text-sm text-slate-500 mt-0.5">
                  Latest client bookings across legal and taxation practices
                </p>
              </div>
              <Link
                href="/login/admin/cases"
                className="text-sm font-semibold text-primary-blue hover:text-accent-gold flex items-center gap-1.5 transition-colors"
              >
                View All <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-gray-200 text-slate-600 font-semibold text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Client</th>
                    <th className="py-3 px-4">Service</th>
                    <th className="py-3 px-4">Date & Mode</th>
                    <th className="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentCases.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-400 text-sm">
                        No recent cases found.
                      </td>
                    </tr>
                  ) : (
                    recentCases.map((c) => (
                      <tr key={c._id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-slate-900 text-sm">{c.clientName}</p>
                          <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                            <Phone className="w-3 h-3 text-slate-400" />
                            {c.clientPhone}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 text-sm max-w-[200px] truncate">
                          {c.serviceTitle}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 text-sm whitespace-nowrap">
                          <p className="font-medium">{c.consultationDate}</p>
                          <p className="text-xs text-accent-gold font-medium mt-0.5">{c.consultationMode}</p>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                              c.status === "Confirmed"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : c.status === "Pending"
                                ? "bg-amber-50 text-amber-700 border border-amber-200"
                                : "bg-blue-50 text-blue-700 border border-blue-200"
                            }`}
                          >
                            {c.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Latest Client Inquiries Stream */}
        <div className="bg-brand-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-lg sm:text-xl font-bold font-serif text-primary-blue">
                  New Enquiries
                </h3>
                <p className="text-sm text-slate-500 mt-0.5">
                  Recent direct submissions from clients
                </p>
              </div>
              <Link
                href="/login/admin/enquiries"
                className="text-sm font-semibold text-primary-blue hover:text-accent-gold flex items-center gap-1.5 transition-colors"
              >
                Inbox <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              {recentEnquiries.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-6">No new inquiries.</p>
              ) : (
                recentEnquiries.map((enq) => (
                  <div
                    key={enq._id}
                    className="p-4 rounded-xl bg-slate-50 border border-gray-200 hover:border-accent-gold/60 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-semibold text-sm text-slate-900">{enq.fullName}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-semibold">
                        {enq.status}
                      </span>
                    </div>
                    <span className="block text-xs font-semibold text-accent-gold mb-1">
                      {enq.subject}
                    </span>
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {enq.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <Link
              href="/login/admin/enquiries"
              className="text-sm font-semibold text-primary-blue hover:text-accent-gold transition-colors inline-flex items-center gap-1"
            >
              Open Full Enquiries Center &rarr;
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
