import { NextResponse } from "next/server";
import { getApiDocs } from "@/lib/swagger";

// This endpoint generates and returns the OpenAPI specification
// in JSON format. The Swagger UI will fetch this JSON to display
// the interactive API documentation.

export async function GET() {
    const spec = getApiDocs();

    return NextResponse.json(spec);
}