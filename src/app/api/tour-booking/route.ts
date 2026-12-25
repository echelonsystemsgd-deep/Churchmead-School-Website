import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      pathway?: string;
      slotId?: string;
      slotLabel?: string;
      parentName?: string;
      email?: string;
      phone?: string;
      guests?: number;
    };

    if (!body.pathway || !body.slotId || !body.parentName?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { error: "Please complete your pathway, preferred date, name, and email address." },
        { status: 400 }
      );
    }

    const reference = `CHM-TOUR-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      ok: true,
      reference,
      pathway: body.pathway,
      slotLabel: body.slotLabel ?? body.slotId,
      parentName: body.parentName.trim(),
      email: body.email.trim(),
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Could not confirm your tour booking. Please call 01753 211330." },
      { status: 400 }
    );
  }
}
