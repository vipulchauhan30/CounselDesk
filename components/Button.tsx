"use client";

import React from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

import { HTMLMotionProps } from "framer-motion";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "outline" | "accent" | "text";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  loading?: boolean;
  children?: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  icon,
  loading = false,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  // Styles base
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-blue disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap";

  // Size styles
  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3.5 text-lg",
  };

  // Variant styles
  const variantStyles = {
    primary: "bg-primary-blue text-brand-white hover:bg-blue-900 border border-primary-blue",
    secondary: "bg-slate-light text-slate-dark hover:bg-gray-200 border border-gray-300",
    outline: "bg-transparent text-primary-blue border border-primary-blue hover:bg-blue-50",
    accent: "bg-accent-gold text-primary-blue hover:bg-yellow-600 border border-accent-gold font-semibold shadow-md",
    text: "bg-transparent text-primary-blue hover:underline p-0 border-none",
  };

  const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  return (
    <motion.button
      whileHover={disabled || loading ? {} : { scale: 1.02 }}
      whileTap={disabled || loading ? {} : { scale: 0.98 }}
      className={combinedClassName}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-5 h-5 mr-2 animate-spin text-current" />
      ) : (
        icon && <span className="mr-2 inline-flex">{icon}</span>
      )}
      {children}
    </motion.button>
  );
}
