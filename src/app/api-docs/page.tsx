"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

// This page renders the interactive Swagger documentation.
// It fetches the OpenAPI specification from /api/docs
// and displays all documented endpoints.

export default function ApiDocsPage() {
    return (
        <main style={{ padding: "2rem" }}>
            <SwaggerUI url="/api/docs" />
        </main>
    );
}