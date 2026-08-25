import { NextRequest, NextResponse } from "next/server";
import dbStore from "@/lib/dbStore";

export async function GET() {
  try {
    const services = await dbStore.getServices();
    return NextResponse.json({ success: true, data: services });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, category, description, fee, turnaroundTime, image, deliverables, featured } = body;

    if (!title || !description) {
      return NextResponse.json(
        { success: false, message: "Title and description are required" },
        { status: 400 }
      );
    }

    const newService = await dbStore.createService({
      title,
      category: category || "Legal",
      description,
      fee: fee || "₹1,500",
      turnaroundTime: turnaroundTime || "24-48 Hours",
      image: image || "/images/hero/gavel.jpg",
      deliverables: deliverables || [],
      featured: featured || false,
    });

    return NextResponse.json({
      success: true,
      data: newService,
      message: "Service created successfully",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create service" },
      { status: 500 }
    );
  }
}
