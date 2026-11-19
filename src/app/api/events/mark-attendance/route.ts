import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Manual attendance marking has been disabled. Use QR-based attendance.",
    },
    { status: 410 },
  );
}
