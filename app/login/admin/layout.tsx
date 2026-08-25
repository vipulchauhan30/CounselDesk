"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  FolderKanban,
  FileText,
  MailQuestion,
  Users,
  LogOut,
  Shield,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const navigation = [
    { name: "Dashboard", href: "/login/admin", icon: LayoutDashboard },
    { name: "Services", href: "/login/admin/services", icon: Briefcase },
    { name: "Cases", href: "/login/admin/cases", icon: FolderKanban },
    { name: "Blogs", href: "/login/admin/blogs", icon: FileText },
    { name: "Enquiries", href: "/login/admin/enquiries", icon: MailQuestion },
    { name: "Professionals", href: "/login/admin/professionals", icon: Users },
  ];

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
    } catch (e) {
      router.push("/login");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row text-slate-dark">
      {/* Mobile Top Navbar */}
      <div className="md:hidden bg-primary-blue text-brand-white px-4 py-3 flex items-center justify-between shadow-md sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-blue-900 text-accent-gold">
            <Shield className="w-5 h-5 fill-current" />
          </div>
          <span className="font-serif font-bold text-lg">
            Counsel<span className="text-accent-gold">Desk</span> Admin
          </span>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-lg bg-blue-900/60 text-brand-white hover:bg-blue-900"
          aria-label="Toggle menu"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Admin Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-30 h-screen w-64 bg-primary-blue text-brand-white flex flex-col justify-between shrink-0 shadow-2xl transition-transform duration-300 md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Top Brand Logo */}
        <div>
          <div className="p-6 border-b border-blue-950/80 flex items-center justify-between">
            <Link href="/login/admin" className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-blue-900 to-primary-blue text-accent-gold border border-accent-gold/20 shadow-md">
                <Shield className="w-5 h-5 fill-current" />
              </div>
              <div>
                <span className="text-lg font-bold font-serif text-brand-white tracking-tight">
                  Counsel<span className="text-accent-gold">Desk</span>
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-accent-gold font-bold">
                  Admin Portal
                </span>
              </div>
            </Link>
          </div>

          {/* Nav List */}
          <nav className="p-4 flex flex-col gap-1.5 mt-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-sans font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-accent-gold text-slate-950 font-bold shadow-md shadow-accent-gold/20"
                      : "text-brand-white/85 hover:bg-blue-900/60 hover:text-brand-white"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <Icon className={`w-4.5 h-4.5 ${isActive ? "text-slate-950" : "text-accent-gold"}`} />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 text-slate-950" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Profile & Logout */}
        <div className="p-4 border-t border-blue-950/80 bg-blue-950/40">
          <div className="flex items-center gap-3 px-2 py-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-accent-gold/20 text-accent-gold border border-accent-gold/40 flex items-center justify-center font-bold text-xs">
              AD
            </div>
            <div className="overflow-hidden">
              <span className="block text-xs font-bold text-brand-white truncate">Administrator</span>
              <span className="block text-[11px] text-accent-gold/80 truncate">JWT Authorized</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-blue-900/40 text-brand-white/80 hover:bg-blue-900 text-xs transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Site</span>
            </Link>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-900 hover:text-white text-xs transition-colors cursor-pointer"
              title="Log Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{isLoggingOut ? "..." : "Logout"}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Page Content */}
        <div className="p-4 sm:p-6 lg:p-8 flex-1">{children}</div>
      </main>
    </div>
  );
}
