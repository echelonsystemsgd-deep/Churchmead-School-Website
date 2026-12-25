import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      spaceName?: string;
      date?: string;
      hours?: number;
      estimatedTotal?: number;
      contactName?: string;
      email?: string;
      organisation?: string;
    };

    if (!body.spaceName || !body.date || !body.contactName?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { error: "Please choose a space, date, and provide your name and email address." },
        { status: 400 }
      );
    }

    const reference = `CHM-HIRE-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      ok: true,
      reference,
      spaceName: body.spaceName,
      date: body.date,
      hours: body.hours ?? 2,
      estimatedTotal: body.estimatedTotal ?? 0,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Could not send facility hire enquiry. Please email office@churchmead.org." },
      { status: 400 }
    );
  }
}
