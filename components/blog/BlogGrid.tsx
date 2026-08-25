"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { BlogPost } from "@/utils/blogData";
import { getUnsplashUrl } from "@/utils/unsplashAPI";
import { Clock, Calendar, ArrowRight, X, BookOpen, Share2, CheckCircle2 } from "lucide-react";
import Button from "../Button";

interface BlogGridProps {
  posts: BlogPost[];
  selectedPost: BlogPost | null;
  setSelectedPost: (post: BlogPost | null) => void;
}

export default function BlogGrid({ posts, selectedPost, setSelectedPost }: BlogGridProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = (title: string) => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="py-16 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-primary-blue">
              Latest Articles & Insights
            </h2>
            <p className="text-sm text-slate-dark/70 font-sans mt-1">
              Showing {posts.length} published legal and tax guides
            </p>
          </div>
        </div>

        {/* Blog Cards Grid */}
        {posts.length === 0 ? (
          <div className="bg-slate-light border border-gray-200 rounded-2xl p-12 text-center">
            <BookOpen className="w-12 h-12 text-accent-gold mx-auto mb-3 opacity-60" />
            <h3 className="text-lg font-bold font-serif text-primary-blue mb-1">No articles found</h3>
            <p className="text-sm text-slate-dark/60 font-sans">
              Try adjusting your search keywords or switching category filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <motion.article
                key={post.id}
                whileHover={{ y: -5, boxShadow: "0 12px 24px -4px rgba(30, 58, 138, 0.08)" }}
                transition={{ duration: 0.25 }}
                className="bg-brand-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-accent-gold/50 transition-all duration-300 shadow-sm group"
              >
                <div>
                  {/* Card Thumbnail */}
                  <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                    <Image
                      src={getUnsplashUrl(post.image, 600, 400)}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-primary-blue/90 text-brand-white text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider font-sans border border-accent-gold/30">
                        {post.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    {/* Timestamp + Read Time */}
                    <div className="flex items-center gap-3 text-xs text-slate-dark/60 font-sans mb-2.5">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-accent-gold" />
                        {post.publishedDate}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-accent-gold" />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold font-serif text-primary-blue mb-2.5 leading-snug group-hover:text-yellow-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-xs text-slate-dark/75 font-sans leading-relaxed line-clamp-3 mb-4">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] bg-slate-light text-slate-dark/60 px-2 py-0.5 rounded border border-gray-150 font-sans"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer: Author + Read Link */}
                <div className="p-6 pt-0 border-t border-gray-100 mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gray-200 shrink-0">
                      <Image
                        src={getUnsplashUrl(post.authorImage, 60, 60)}
                        alt={post.authorName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-primary-blue truncate font-sans">{post.authorName}</p>
                      <p className="text-[10px] text-slate-dark/50 truncate font-sans">{post.authorRole}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedPost(post)}
                    className="text-xs font-bold text-accent-gold hover:text-primary-blue flex items-center gap-1 font-sans transition-colors cursor-pointer shrink-0"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Full Article Modal Reading View */}
        <AnimatePresence>
          {selectedPost && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-dark/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-brand-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 p-6 sm:p-8 relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-5 right-5 p-2 rounded-full bg-slate-light hover:bg-gray-200 text-slate-dark transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Category Badge */}
                <span className="text-xs font-bold font-sans uppercase tracking-wider text-accent-gold bg-accent-gold/15 px-3 py-1 rounded-full inline-block mb-3">
                  {selectedPost.categoryLabel}
                </span>

                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-primary-blue mb-4 leading-tight">
                  {selectedPost.title}
                </h2>

                {/* Author Info & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-gray-200 text-xs text-slate-dark/70 font-sans">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-gray-200 shrink-0">
                      <Image
                        src={getUnsplashUrl(selectedPost.authorImage, 80, 80)}
                        alt={selectedPost.authorName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-primary-blue">{selectedPost.authorName}</p>
                      <p className="text-[11px] text-slate-dark/60">{selectedPost.authorRole}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span>{selectedPost.publishedDate}</span>
                    <span>•</span>
                    <span>{selectedPost.readTime}</span>
                    <button
                      onClick={() => handleShare(selectedPost.title)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-slate-light text-primary-blue transition-colors cursor-pointer font-bold"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{copied ? "Link Copied!" : "Share"}</span>
                    </button>
                  </div>
                </div>

                {/* Hero Image */}
                <div className="relative w-full h-64 sm:h-80 rounded-xl overflow-hidden mb-6 bg-slate-100">
                  <Image
                    src={getUnsplashUrl(selectedPost.image, 900, 500)}
                    alt={selectedPost.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content Paragraphs */}
                <div className="space-y-4 text-sm sm:text-base text-slate-dark/85 font-sans leading-relaxed mb-8">
                  <p className="font-medium text-primary-blue text-base sm:text-lg italic border-l-4 border-accent-gold pl-4 py-1 bg-slate-light/60 rounded-r">
                    {selectedPost.excerpt}
                  </p>
                  {selectedPost.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {/* Modal Footer CTA */}
                <div className="bg-slate-light border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-primary-blue font-sans">Need personalized advice on this topic?</p>
                    <p className="text-xs text-slate-dark/60 font-sans">Connect directly with {selectedPost.authorName}</p>
                  </div>
                  <Button
                    variant="accent"
                    size="sm"
                    className="font-bold text-xs"
                    onClick={() => {
                      setSelectedPost(null);
                      if (typeof window !== "undefined") window.location.href = "/professionals";
                    }}
                  >
                    Consult Author
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
