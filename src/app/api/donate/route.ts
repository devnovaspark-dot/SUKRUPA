import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Ready to create a Stripe Checkout Session / PayPal Order once merchant keys are confirmed.
    const reference = `SUK-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    console.log("[SUKRUPA Donate]", {
      amount: body.amount,
      frequency: body.frequency,
      fund: body.fund,
      reference,
    });
    return NextResponse.json({ ok: true, reference });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
