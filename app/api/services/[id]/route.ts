import { NextRequest, NextResponse } from "next/server";
import dbStore from "@/lib/dbStore";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const service = await dbStore.getServiceById(id);
    if (service) {
      return NextResponse.json({ success: true, data: service });
    }
    return NextResponse.json({ success: false, message: "Service not found" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = await dbStore.updateService(id, body);

    if (updated) {
      return NextResponse.json({ success: true, data: updated, message: "Service updated successfully" });
    }
    return NextResponse.json({ success: false, message: "Service not found to update" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await dbStore.deleteService(id);
    return NextResponse.json({ success: true, message: "Service deleted successfully", id });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
