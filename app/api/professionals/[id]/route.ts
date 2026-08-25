import { NextRequest, NextResponse } from "next/server";
import dbStore from "@/lib/dbStore";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const prof = await dbStore.getProfessionalById(id);
    if (prof) {
      return NextResponse.json({ success: true, data: prof });
    }
    return NextResponse.json({ success: false, message: "Professional not found" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = await dbStore.updateProfessional(id, body);

    if (updated) {
      return NextResponse.json({ success: true, data: updated, message: "Professional updated successfully" });
    }
    return NextResponse.json({ success: false, message: "Professional not found to update" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await dbStore.deleteProfessional(id);
    return NextResponse.json({ success: true, message: "Professional deleted successfully", id });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
