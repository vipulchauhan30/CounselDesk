import { NextRequest, NextResponse } from "next/server";
import dbStore from "@/lib/dbStore";

export async function GET() {
  try {
    const enquiries = await dbStore.getEnquiries();
    return NextResponse.json({ success: true, data: enquiries });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, serviceInterest, subject, message } = body;

    if (!fullName || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, message: "Full name, email, phone, and message are required" },
        { status: 400 }
      );
    }

    const newEnquiry = await dbStore.createEnquiry({
      fullName,
      email,
      phone,
      serviceInterest: serviceInterest || "General Consultation",
      subject: subject || "Consultation Request",
      message,
      status: "New",
    });

    return NextResponse.json({ success: true, data: newEnquiry, message: "Enquiry submitted successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Failed to submit enquiry" }, { status: 500 });
  }
}
