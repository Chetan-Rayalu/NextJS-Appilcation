// app/api/metrics/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const now = new Date();

  return NextResponse.json({
    timestamp: now.toISOString(),
    value: Math.floor(Math.random() * 1000),
  });
}
