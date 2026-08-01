import { NextResponse } from "next/server";
import { generateConciergeResponse } from "@/lib/ai-engine";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { messages, context } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ success: false, error: "Invalid messages payload" }, { status: 400 });
    }

    const response = await generateConciergeResponse(messages, context || {});

    return NextResponse.json({
      success: true,
      text: response.text,
      options: response.options || [],
      updatedContext: response.updatedContext,
      isComplete: response.isComplete,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to generate concierge response." },
      { status: 500 }
    );
  }
}
