import { NextRequest, NextResponse } from "next/server";
import dbStore from "@/lib/dbStore";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const caseItem = await dbStore.getCaseById(id);
    if (caseItem) {
      return NextResponse.json({ success: true, data: caseItem });
    }
    return NextResponse.json({ success: false, message: "Case not found" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = await dbStore.updateCase(id, body);

    if (updated) {
      return NextResponse.json({ success: true, data: updated, message: "Case updated successfully" });
    }
    return NextResponse.json({ success: false, message: "Case not found to update" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await dbStore.deleteCase(id);
    return NextResponse.json({ success: true, message: "Case deleted successfully", id });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
