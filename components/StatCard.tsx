"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import * as Icons from "lucide-react";

interface StatCardProps {
  value: number;
  label: string;
  suffix?: string;
  iconName: string;
}

export default function StatCard({
  value,
  label,
  suffix = "",
  iconName,
}: StatCardProps) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    const node = nodeRef.current;
    if (!node) return;

    // Check if the value is an integer or float
    const isFloat = value % 1 !== 0;

    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate(value) {
        node.textContent = isFloat ? value.toFixed(1) : Math.round(value).toLocaleString();
      },
    });

    return () => controls.stop();
  }, [value, isInView]);

  // Dynamically load the Lucide icon
  const IconComponent = (Icons as any)[iconName];

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="bg-primary-blue/30 backdrop-blur-sm border border-blue-800/50 p-6 rounded-lg flex flex-col items-center text-center text-brand-white min-w-[180px] w-full"
    >
      {/* Dynamic Icon */}
      {IconComponent && (
        <div className="mb-4 text-accent-gold p-3 bg-blue-900/50 rounded-full border border-blue-700/30">
          <IconComponent className="w-6 h-6" />
        </div>
      )}

      {/* Counter */}
      <h3 className="text-3xl md:text-4xl font-bold font-serif text-accent-gold flex items-center mb-1">
        <span ref={nodeRef}>0</span>
        {suffix}
      </h3>

      {/* Label */}
      <p className="text-xs md:text-sm font-sans tracking-wide text-brand-white/80 uppercase">
        {label}
      </p>
    </motion.div>
  );
}
