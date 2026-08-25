import { NextRequest, NextResponse } from "next/server";
import dbStore from "@/lib/dbStore";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const blog = await dbStore.getBlogById(id);
    if (blog) {
      return NextResponse.json({ success: true, data: blog });
    }
    return NextResponse.json({ success: false, message: "Blog article not found" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = await dbStore.updateBlog(id, body);

    if (updated) {
      return NextResponse.json({ success: true, data: updated, message: "Article updated successfully" });
    }
    return NextResponse.json({ success: false, message: "Article not found to update" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await dbStore.deleteBlog(id);
    return NextResponse.json({ success: true, message: "Article deleted successfully", id });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
