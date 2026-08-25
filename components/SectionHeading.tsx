import React from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  alignment?: "left" | "center" | "right";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  alignment = "center",
  className = "",
}: SectionHeadingProps) {
  const alignmentStyles = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <div className={`flex flex-col mb-12 ${alignmentStyles[alignment]} ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary-blue tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-lg text-slate-dark/70 font-sans max-w-2xl">
          {subtitle}
        </p>
      )}
      {/* Decorative premium bar */}
      <div className={`h-1 w-12 bg-accent-gold mt-4 rounded`} />
    </div>
  );
}
