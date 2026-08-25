"use client";

import React, { useState, useMemo, useEffect } from "react";
import BlogHero from "@/components/blog/BlogHero";
import FeaturedBlogPost from "@/components/blog/FeaturedBlogPost";
import BlogGrid from "@/components/blog/BlogGrid";
import BlogNewsletter from "@/components/blog/BlogNewsletter";
import { FEATURED_BLOG_POST, BLOG_POSTS_LIST, BlogPost } from "@/utils/blogData";

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [allPosts, setAllPosts] = useState<BlogPost[]>(BLOG_POSTS_LIST);

  useEffect(() => {
    async function loadLiveBlogs() {
      try {
        const res = await fetch("/api/blogs");
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const mapped: BlogPost[] = json.data.map((b: any, idx: number) => ({
            id: b._id || `blog-${idx}`,
            slug: b.slug || `post-${idx}`,
            title: b.title,
            excerpt: b.excerpt || "",
            content: b.content || "",
            category: b.category ? b.category.toLowerCase().replace(/[^a-z0-9]+/g, "-") : "legal",
            categoryLabel: b.category || "Legal Insights",
            authorName: b.author || "Adv. Rajesh Varma",
            authorRole: b.authorRole || "Senior Advocate",
            authorImage: b.authorAvatar || "/images/hero/advocate.jpg",
            publishedDate: b.date || "August 2026",
            readTime: b.readTime || "5 min read",
            image: b.coverImage || "/images/hero/law-books.jpg",
            tags: b.tags || ["Law"],
            featured: false,
          }));
          setAllPosts(mapped);
        }
      } catch (e) {
        // Fallback to static list
      }
    }
    loadLiveBlogs();
  }, []);

  // Filter posts based on category and search query
  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "all" ||
        post.category === selectedCategory ||
        post.categoryLabel.toLowerCase().includes(selectedCategory.toLowerCase());
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [allPosts, selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-slate-light flex flex-col">
      {/* 1. Blog Hero with Live Search & Category Pills */}
      <BlogHero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* 2. Featured Editorial Analysis Spotlight */}
      <FeaturedBlogPost
        post={allPosts[0] || FEATURED_BLOG_POST}
        onReadPost={(post) => setSelectedPost(post)}
      />

      {/* 3. Blog Posts Grid & Reading Modal */}
      <BlogGrid
        posts={filteredPosts}
        selectedPost={selectedPost}
        setSelectedPost={setSelectedPost}
      />

      {/* 4. Weekly Digest Subscription Banner */}
      <BlogNewsletter />
    </main>
  );
}
