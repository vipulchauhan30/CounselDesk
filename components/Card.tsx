"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import Button from "./Button";

interface CardProps {
  image?: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  button?: {
    text: string;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "outline" | "accent";
  };
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export default function Card({
  image,
  title,
  description,
  icon,
  button,
  onClick,
  children,
  className = "",
}: CardProps) {
  const isClickable = !!onClick || !!button?.onClick;

  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: "0 12px 30px -5px rgba(30, 58, 138, 0.08)" }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`bg-brand-white border border-gray-200 rounded-lg overflow-hidden flex flex-col h-full ${
        isClickable ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Optional Top Image */}
      {image && (
        <div className="relative h-48 w-full overflow-hidden group">
          <Image
            src={getUnsplashUrl(image, 600, 400)}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      )}

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Optional Icon */}
        {icon && (
          <div className="text-accent-gold mb-4 p-2 bg-slate-light rounded-md inline-flex self-start">
            {icon}
          </div>
        )}

        <h3 className="text-xl font-bold font-serif text-primary-blue mb-2">
          {title}
        </h3>

        {description && (
          <p className="text-slate-dark/75 text-sm font-sans mb-4 leading-relaxed flex-grow">
            {description}
          </p>
        )}

        {children && <div className="flex-grow mb-4">{children}</div>}

        {/* Optional Button */}
        {button && (
          <div className="mt-auto pt-2">
            <Button
              variant={button.variant || "primary"}
              onClick={(e) => {
                e.stopPropagation();
                if (button.onClick) button.onClick();
              }}
              size="sm"
              className="w-full text-sm py-2"
            >
              {button.text}
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
