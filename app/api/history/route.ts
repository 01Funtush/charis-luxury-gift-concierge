import { NextResponse } from "next/server";
import { inMemoryDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId") || "";

    const consultations = inMemoryDb.getConsultations(userId);

    return NextResponse.json({
      success: true,
      consultations,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch consultation history." }, { status: 500 });
  }
}
