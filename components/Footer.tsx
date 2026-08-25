"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Mail, Phone, MapPin } from "lucide-react";

// Lucide-style brand SVGs since newer lucide-react versions don't include them
const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/login/admin")) {
    return null;
  }
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Professionals", href: "/professionals" },
    { name: "Practice Areas", href: "/professionals" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ];

  const practiceAreas = [
    { name: "Civil Law", href: "#practice-areas-section" },
    { name: "Criminal Law", href: "#practice-areas-section" },
    { name: "Corporate Law", href: "#practice-areas-section" },
    { name: "Family Law", href: "#practice-areas-section" },
    { name: "Property Law", href: "#practice-areas-section" },
    { name: "Taxation", href: "#practice-areas-section" },
    { name: "GST Services", href: "#practice-areas-section" },
    { name: "Intellectual Property", href: "#practice-areas-section" },
  ];

  const professionalLinks = [
    { name: "Professional Registration", href: "/partner-registration" },
    { name: "Profile Verification", href: "/about#leadership-team" },
    { name: "How It Works", href: "/#how-it-works-section" },
    { name: "Partner FAQ", href: "/partner-registration#partner-faq" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms & Conditions", href: "/terms" },
  ];

  return (
    <footer id="footer-section" className="bg-slate-dark text-brand-white border-t border-blue-900/40">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Logo & Description */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary-blue flex items-center justify-center text-accent-gold border border-blue-800">
                <Shield className="w-5 h-5 fill-current" />
              </div>
              <span className="text-xl md:text-2xl font-bold font-serif text-brand-white tracking-tight">
                Counsel<span className="text-accent-gold font-sans font-medium">Desk</span>
              </span>
            </Link>
            <p className="text-sm font-sans text-brand-white/70 leading-relaxed max-w-sm">
              CounselDesk is India's premium digital consultation platform connecting clients directly with verified Lawyers, Chartered Accountants, and Business Advisors. We stand for expert advice, strong representation, and better decisions.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 items-center mt-2">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-blue-900/30 rounded hover:bg-accent-gold hover:text-slate-dark transition-colors duration-300 text-brand-white/80">
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-blue-900/30 rounded hover:bg-accent-gold hover:text-slate-dark transition-colors duration-300 text-brand-white/80">
                <TwitterIcon className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-blue-900/30 rounded hover:bg-accent-gold hover:text-slate-dark transition-colors duration-300 text-brand-white/80">
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-base font-bold font-serif text-accent-gold tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm font-sans text-brand-white/70">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-accent-gold hover:translate-x-1 inline-block transition-transform duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-base font-bold font-serif text-accent-gold tracking-wide uppercase">
              Practice Areas
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm font-sans text-brand-white/70">
              {practiceAreas.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-accent-gold hover:translate-x-1 inline-block transition-transform duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-base font-bold font-serif text-accent-gold tracking-wide uppercase">
              Contact Us
            </h4>
            <ul className="flex flex-col gap-4 text-sm font-sans text-brand-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent-gold flex-shrink-0 mt-0.5" />
                <span>Level 4, Corporate Park, MG Road, Sector 45, Gurugram, Haryana - 122002</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent-gold flex-shrink-0" />
                <a href="mailto:support@counseldesk.in" className="hover:text-accent-gold">
                  support@counseldesk.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent-gold flex-shrink-0" />
                <a href="tel:+9118005559876" className="hover:text-accent-gold">
                  1800 555 9876 (Toll Free)
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Middle Legal Section */}
      <div className="border-t border-blue-950 bg-slate-900/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-brand-white/50 text-center md:text-left">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-accent-gold">
                {link.name}
              </Link>
            ))}
          </div>
          <p className="max-w-md leading-relaxed text-[11px]">
            <span className="font-semibold text-accent-gold">Disclaimer:</span> As per the Bar Council of India rules, CounselDesk does not solicit or advertise legal services. The information provided on this website is for general reference only.
          </p>
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className="bg-slate-950 py-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs font-sans text-brand-white/40">
          <p>&copy; {new Date().getFullYear()} CounselDesk. All rights reserved. Made in India.</p>
        </div>
      </div>
    </footer>
  );
}
