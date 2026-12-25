import { NextRequest, NextResponse } from "next/server";
import { answerSchoolQuery } from "@/lib/concierge";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { message?: string };
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "Please enter a question for the school assistant." },
        { status: 400 }
      );
    }

    const result = answerSchoolQuery(message);
    return NextResponse.json({
      ...result,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your question right now. Please call 01753 211330." },
      { status: 400 }
    );
  }
}
