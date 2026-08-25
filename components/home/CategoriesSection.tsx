"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../SectionHeading";
import Card from "../Card";
import { PROFESSIONAL_CATEGORIES } from "@/utils/constants";
import { Users } from "lucide-react";

import { useRouter } from "next/navigation";

export default function CategoriesSection() {
  const router = useRouter();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="categories-section" className="py-20 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          title="Find the Right Professional"
          subtitle="Explore our vetted pool of specialists to assist you in legal representation, accounting setups, and corporate scaling strategies."
        />

        {/* 3 Columns Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {PROFESSIONAL_CATEGORIES.map((cat) => (
            <motion.div key={cat.title} variants={itemVariants} className="h-full">
              <Card
                title={cat.title}
                description={cat.description}
                image={cat.image}
                onClick={() => router.push("/professionals")}
                button={{
                  text: cat.buttonText,
                  variant: "outline",
                  onClick: () => router.push("/professionals"),
                }}
              >
                {/* Custom child for display count */}
                <div className="flex items-center gap-2 mt-2 text-xs font-semibold text-accent-gold uppercase tracking-wider">
                  <Users className="w-4 h-4 text-accent-gold" />
                  {cat.count}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
