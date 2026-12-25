import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      topic?: string;
      name?: string;
      email?: string;
      message?: string;
    };

    if (!body.topic || !body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Please complete all required fields before sending your enquiry." },
        { status: 400 }
      );
    }

    const reference = `CHM-ENQ-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      ok: true,
      reference,
      topic: body.topic,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Could not send your message. Please call 01753 211330 or email office@churchmead.org." },
      { status: 400 }
    );
  }
}
