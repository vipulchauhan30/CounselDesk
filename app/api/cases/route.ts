import { NextRequest, NextResponse } from "next/server";
import dbStore from "@/lib/dbStore";

export async function GET() {
  try {
    const cases = await dbStore.getCases();
    return NextResponse.json({ success: true, data: cases });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { clientName, clientEmail, clientPhone, serviceTitle, assignedProfessional, consultationDate, consultationMode, amount, notes, status } = body;

    if (!clientName || !clientPhone || !serviceTitle) {
      return NextResponse.json(
        { success: false, message: "Client name, phone, and service title are required" },
        { status: 400 }
      );
    }

    const newCase = await dbStore.createCase({
      clientName,
      clientEmail: clientEmail || "client@counseldesk.in",
      clientPhone,
      serviceTitle,
      assignedProfessional: assignedProfessional || "Adv. Rajesh Varma",
      consultationDate: consultationDate || new Date().toISOString(),
      consultationMode: consultationMode || "Online Video",
      status: status || "Pending",
      amount: amount || "₹1,500",
      notes: notes || "",
    });

    return NextResponse.json({ success: true, data: newCase, message: "Case booked successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Failed to create case" }, { status: 500 });
  }
}
