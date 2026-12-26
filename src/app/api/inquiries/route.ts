import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Ready to persist to Supabase and notify via Resend once env keys are configured.
    console.log("[SUKRUPA Inquiry]", {
      formType: body.formType,
      category: body.category,
      email: body.email,
      contextSlug: body.contextSlug,
      receivedAt: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true, id: `inq_${Date.now()}` });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
