import { NextResponse } from "next/server";
import { generateRecommendations } from "@/lib/ai-engine";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { context } = body;

    const recommendations = generateRecommendations(context || {});

    return NextResponse.json({
      success: true,
      recommendations,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to generate luxury recommendations." },
      { status: 500 }
    );
  }
}
