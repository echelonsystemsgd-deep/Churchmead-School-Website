import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      studentName?: string;
      yearGroup?: string;
      reason?: string;
      parentPhone?: string;
    };

    if (!body.studentName?.trim() || !body.yearGroup?.trim() || !body.reason?.trim() || !body.parentPhone?.trim()) {
      return NextResponse.json(
        { error: "Please fill in all four fields so our attendance office can record the absence." },
        { status: 400 }
      );
    }

    const reference = `CHM-ABS-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      ok: true,
      reference,
      studentName: body.studentName.trim(),
      yearGroup: body.yearGroup.trim(),
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Could not submit absence report. Please call 01753 211330 directly." },
      { status: 400 }
    );
  }
}
