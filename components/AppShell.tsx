"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import LegalDisclaimerModal from "./shared/LegalDisclaimerModal";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/login/admin");

  if (isAdmin) {
    return <main className="flex-grow min-h-screen">{children}</main>;
  }

  return (
    <>
      <LegalDisclaimerModal />
      <Navbar />
      <main className="flex-grow pt-16">{children}</main>
      <Footer />
    </>
  );
}
