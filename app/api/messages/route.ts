import { NextResponse } from "next/server";
import { generateGiftMessage } from "@/lib/ai-engine";
import { GiftMessageTone } from "@/types/consultation";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { recipientName, senderName, occasion, tone } = body;

    const messageContent = await generateGiftMessage(
      recipientName || "Recipient",
      senderName || "Your Admirer",
      occasion || "Milestone Moment",
      (tone as GiftMessageTone) || "Elegant"
    );

    return NextResponse.json({
      success: true,
      message: messageContent,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to generate AI gift message." }, { status: 500 });
  }
}
