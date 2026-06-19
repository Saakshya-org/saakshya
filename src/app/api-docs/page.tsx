"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function ApiDocsPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#ffffff" }}>
      <SwaggerUI url="/api/docs" />
    </main>
  );
}