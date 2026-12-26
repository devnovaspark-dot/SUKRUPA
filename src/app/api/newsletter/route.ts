import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body?.email || typeof body.email !== "string") {
      return NextResponse.json({ ok: false, error: "Email required" }, { status: 400 });
    }
    // Ready to connect to Resend / Supabase newsletter subscribers table.
    console.log("[SUKRUPA Newsletter]", {
      email: body.email,
      subscribedAt: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
