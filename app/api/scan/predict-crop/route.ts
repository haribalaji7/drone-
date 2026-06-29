import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const backendUrl = process.env.ML_BACKEND_URL || "http://localhost:8000";
    const body = await request.json();

    const response = await fetch(`${backendUrl}/predict/crop`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(30_000),
    });

    if (!response.ok) {
      const err = await response.text();
      return NextResponse.json(
        { error: `Backend error: ${response.status}`, detail: err },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to reach ML backend. Is it running?", detail: msg },
      { status: 503 }
    );
  }
}
