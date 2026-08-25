import { NextRequest, NextResponse } from "next/server";
import dbStore from "@/lib/dbStore";

export async function GET() {
  try {
    const blogs = await dbStore.getBlogs();
    return NextResponse.json({ success: true, data: blogs });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, slug, category, author, authorRole, readTime, coverImage, excerpt, content, tags, published } = body;

    if (!title || !content || !excerpt) {
      return NextResponse.json(
        { success: false, message: "Title, excerpt, and content are required" },
        { status: 400 }
      );
    }

    const autoSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

    const newBlog = await dbStore.createBlog({
      title,
      slug: autoSlug,
      category: category || "Legal Insights",
      author: author || "Adv. Rajesh Varma",
      authorRole: authorRole || "Senior Advocate",
      readTime: readTime || "5 min read",
      coverImage: coverImage || "/images/hero/law-books.jpg",
      excerpt,
      content,
      tags: tags || ["Law"],
      published: published !== undefined ? published : true,
    });

    return NextResponse.json({ success: true, data: newBlog, message: "Article published successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Failed to publish article" }, { status: 500 });
  }
}
