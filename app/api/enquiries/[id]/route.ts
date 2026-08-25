import { NextRequest, NextResponse } from "next/server";
import dbStore from "@/lib/dbStore";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const item = await dbStore.getEnquiryById(id);
    if (item) {
      return NextResponse.json({ success: true, data: item });
    }
    return NextResponse.json({ success: false, message: "Enquiry not found" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = await dbStore.updateEnquiry(id, body);

    if (updated) {
      return NextResponse.json({ success: true, data: updated, message: "Enquiry updated successfully" });
    }
    return NextResponse.json({ success: false, message: "Enquiry not found to update" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await dbStore.deleteEnquiry(id);
    return NextResponse.json({ success: true, message: "Enquiry deleted successfully", id });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
