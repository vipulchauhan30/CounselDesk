"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Shield, Calendar, Gavel, FileSpreadsheet, Compass } from "lucide-react";
import Button from "./Button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Professionals", href: "/professionals", isMega: true },
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ];

  const megaMenuData = [
    {
      title: "Lawyers",
      icon: <Gavel className="w-5 h-5 text-accent-gold" />,
      links: [
        { name: "Criminal Defense Advocate", href: "/professionals" },
        { name: "Property & Real Estate Lawyer", href: "/professionals" },
        { name: "Civil Litigation Attorney", href: "/professionals" },
        { name: "Family & Divorce Lawyer", href: "/professionals" },
        { name: "Intellectual Property Specialist", href: "/professionals" },
      ],
    },
    {
      title: "Chartered Accountants",
      icon: <FileSpreadsheet className="w-5 h-5 text-accent-gold" />,
      links: [
        { name: "GST Registration & Filings", href: "/professionals" },
        { name: "Corporate Tax Auditing", href: "/professionals" },
        { name: "Startup Accounting & Valuation", href: "/professionals" },
        { name: "ROC Annual Compliance Advisory", href: "/professionals" },
      ],
    },
    {
      title: "Consultants & Advisors",
      icon: <Compass className="w-5 h-5 text-accent-gold" />,
      links: [
        { name: "LLP & Private Ltd Setup", href: "/professionals" },
        { name: "FDI Regulatory Advisor", href: "/professionals" },
        { name: "Trademarks & Copyrights", href: "/professionals" },
        { name: "Contract Vetting & Review", href: "/professionals" },
      ],
    },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  if (pathname.startsWith("/login/admin")) {
    return null;
  }

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-brand-white/98 backdrop-blur-md shadow-md border-b border-gray-200 py-2.5"
            : "bg-brand-white/95 backdrop-blur-md shadow-sm border-b border-gray-200/80 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group shrink-0 mr-4 xl:mr-8">
              <div className="w-9 h-9 rounded-lg bg-primary-blue flex items-center justify-center text-accent-gold shadow-md group-hover:scale-105 transition-transform duration-300">
                <Shield className="w-5 h-5 fill-current" />
              </div>
              <span className="text-xl md:text-2xl font-bold font-serif text-primary-blue tracking-tight whitespace-nowrap">
                Counsel<span className="text-accent-gold font-sans font-medium">Desk</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-3.5 xl:gap-6">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className={link.isMega ? "" : "relative"}
                  onMouseEnter={() => link.isMega && setIsMegaOpen(true)}
                  onMouseLeave={() => link.isMega && setIsMegaOpen(false)}
                >
                  {link.isMega ? (
                    <button
                      onClick={() => setIsMegaOpen(!isMegaOpen)}
                      className="flex items-center text-sm font-semibold transition-colors py-1.5 text-slate-dark hover:text-primary-blue cursor-pointer whitespace-nowrap"
                    >
                      {link.name}
                      <ChevronDown className="w-3.5 h-3.5 ml-1 text-accent-gold" />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className={`text-sm font-semibold transition-colors py-1.5 relative block whitespace-nowrap ${
                        isActive(link.href)
                          ? "text-primary-blue font-bold"
                          : "text-slate-dark hover:text-primary-blue"
                      }`}
                    >
                      {link.name}
                      {isActive(link.href) && (
                        <motion.div
                          layoutId="activeNavBorder"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-gold rounded-full"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <Link href="/professionals" className="shrink-0">
                <Button
                  variant="accent"
                  size="sm"
                  className="whitespace-nowrap font-bold text-xs px-5 py-2.5 shadow-sm hover:shadow-md"
                  icon={<Calendar className="w-3.5 h-3.5" />}
                >
                  Book Consultation
                </Button>
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-primary-blue p-2 rounded-md hover:bg-slate-light focus:outline-none cursor-pointer"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mega Menu Dropdown Container */}
        <AnimatePresence>
          {isMegaOpen && (
            <div
              className="absolute left-0 right-0 top-full bg-brand-white border-y border-gray-200 shadow-2xl z-50 hidden lg:block"
              onMouseEnter={() => setIsMegaOpen(true)}
              onMouseLeave={() => setIsMegaOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-3 gap-8"
              >
                {megaMenuData.map((category) => (
                  <div key={category.title} className="flex flex-col">
                    <div className="flex items-center gap-2 pb-3 mb-4 border-b border-gray-100">
                      {category.icon}
                      <h4 className="font-serif font-bold text-base text-primary-blue uppercase tracking-wide">
                        {category.title}
                      </h4>
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {category.links.map((subLink) => (
                        <li key={subLink.name}>
                          <Link
                            href={subLink.href}
                            onClick={() => setIsMegaOpen(false)}
                            className="text-sm font-sans text-slate-dark/80 hover:text-primary-blue hover:translate-x-1 inline-block transition-transform duration-250 font-medium"
                          >
                            {subLink.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-brand-white border-t border-gray-150 shadow-inner max-h-[85vh] overflow-y-auto"
            >
              <div className="px-4 pt-4 pb-6 space-y-4 flex flex-col">
                {navLinks.map((link) => (
                  <div key={link.name} className="flex flex-col">
                    {link.isMega ? (
                      <>
                        <span className="text-xs font-bold text-slate-dark/40 uppercase tracking-wider px-3 mb-2">
                          {link.name}
                        </span>
                        <div className="pl-4 flex flex-col gap-4">
                          {megaMenuData.map((category) => (
                            <div key={category.title} className="flex flex-col">
                              <span className="text-xs font-bold text-slate-dark/60 uppercase pb-1 mb-1.5 border-b border-gray-100 flex items-center gap-1.5">
                                {category.icon}
                                {category.title}
                              </span>
                              <div className="pl-4 flex flex-col gap-2">
                                {category.links.map((subLink) => (
                                  <Link
                                    key={subLink.name}
                                    href={subLink.href}
                                    className="text-sm font-medium text-primary-blue py-1.5 px-3 rounded hover:bg-slate-light"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                  >
                                    {subLink.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <Link
                        href={link.href}
                        className={`text-base font-bold py-2 px-3 rounded hover:bg-slate-light transition-colors ${
                          isActive(link.href)
                            ? "bg-slate-light text-primary-blue border-l-4 border-accent-gold"
                            : "text-slate-dark"
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                    )}
                  </div>
                ))}
                
                {/* Mobile Drawer CTAs */}
                <div className="pt-4 border-t border-gray-150 flex flex-col gap-3">
                  <Link href="/professionals" className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button
                      variant="accent"
                      size="md"
                      className="w-full font-bold"
                      icon={<Calendar className="w-5 h-5" />}
                    >
                      Book Consultation
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

