"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BlogPost } from "@/utils/blogData";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { Clock, Calendar, ArrowRight, Sparkles, UserCheck } from "lucide-react";
import Button from "../Button";

interface FeaturedBlogPostProps {
  post: BlogPost;
  onReadPost: (post: BlogPost) => void;
}

export default function FeaturedBlogPost({ post, onReadPost }: FeaturedBlogPostProps) {
  if (!post) return null;

  return (
    <section className="py-12 bg-slate-light border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-4 h-4 text-accent-gold" />
          <span className="text-xs font-bold font-sans uppercase tracking-wider text-accent-gold">
            Featured Editorial Analysis
          </span>
        </div>

        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="bg-brand-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-0"
        >
          {/* Image Left Column */}
          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[400px] bg-slate-200">
            <Image
              src={getUnsplashUrl(post.image, 800, 600)}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute top-4 left-4">
              <span className="bg-primary-blue/90 text-brand-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider font-sans border border-accent-gold/40">
                {post.categoryLabel}
              </span>
            </div>
          </div>

          {/* Content Right Column */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              {/* Meta Info */}
              <div className="flex items-center gap-4 text-xs text-slate-dark/60 font-sans mb-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-accent-gold" />
                  {post.publishedDate}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-accent-gold" />
                  {post.readTime}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif text-primary-blue mb-4 leading-snug">
                {post.title}
              </h2>

              {/* Excerpt */}
              <p className="text-sm text-slate-dark/80 font-sans leading-relaxed mb-6">
                {post.excerpt}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium bg-slate-light text-slate-dark/70 px-2.5 py-1 rounded-md border border-gray-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Author + CTA Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-gray-200 shrink-0">
                  <Image
                    src={getUnsplashUrl(post.authorImage, 80, 80)}
                    alt={post.authorName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-primary-blue font-sans">{post.authorName}</p>
                  <p className="text-[11px] text-slate-dark/60 font-sans">{post.authorRole}</p>
                </div>
              </div>

              <Button
                variant="accent"
                size="sm"
                className="font-bold text-xs"
                onClick={() => onReadPost(post)}
                icon={<ArrowRight className="w-3.5 h-3.5" />}
              >
                Read Article
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
