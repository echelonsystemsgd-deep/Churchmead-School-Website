import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      roleType?: string;
      name?: string;
      email?: string;
      summary?: string;
    };

    if (!body.roleType || !body.name?.trim() || !body.email?.trim() || !body.summary?.trim()) {
      return NextResponse.json(
        { error: "Please complete your role interest, name, email address, and brief background." },
        { status: 400 }
      );
    }

    const reference = `CHM-JOB-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      ok: true,
      reference,
      roleType: body.roleType,
      name: body.name.trim(),
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Could not submit your enquiry. Please call 01753 211330 or email office@churchmead.org." },
      { status: 400 }
    );
  }
}
