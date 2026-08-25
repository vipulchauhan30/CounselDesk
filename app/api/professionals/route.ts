import { NextRequest, NextResponse } from "next/server";
import dbStore from "@/lib/dbStore";

export async function GET() {
  try {
    const professionals = await dbStore.getProfessionals();
    return NextResponse.json({ success: true, data: professionals });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, type, qualification, experience, practiceAreas, location, fee, rating, image, verified, status } = body;

    if (!name || !type || !location) {
      return NextResponse.json(
        { success: false, message: "Name, professional type, and location are required" },
        { status: 400 }
      );
    }

    const newProf = await dbStore.createProfessional({
      name,
      type,
      qualification: qualification || "LLB / FCA",
      experience: experience || "5+ years",
      practiceAreas: practiceAreas || [],
      location,
      fee: fee || "₹1,500",
      rating: rating || 4.8,
      reviewsCount: 1,
      image: image || "/images/hero/advocate.jpg",
      verified: verified !== undefined ? verified : true,
      status: status || "Active",
      consultationModes: ["Online Video", "Phone Call"],
    });

    return NextResponse.json({ success: true, data: newProf, message: "Professional profile created" });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Failed to create professional" }, { status: 500 });
  }
}
