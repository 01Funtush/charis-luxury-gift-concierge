import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { provider, email, name } = body;

    let user = {
      id: `usr-${Date.now()}`,
      name: name || "Honored Guest",
      email: email || "concierge@charis.luxury",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
      membershipTier: "Privé",
      joinedDate: new Date().toISOString().split("T")[0],
      provider: provider || "guest",
    };

    return NextResponse.json({
      success: true,
      message: "Authenticated successfully with CHARIS Concierge Privé.",
      user,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Authentication failed." },
      { status: 500 }
    );
  }
}
