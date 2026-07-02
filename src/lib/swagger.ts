import { createSwaggerSpec } from "next-swagger-doc";

// This file configures Swagger for the entire backend.
// It tells Swagger where our API routes are and provides general
// information such as the project title, version, authentication,
// and endpoint categories.

export function getApiDocs() {
    return createSwaggerSpec({
        // Location of all API route.ts files
        apiFolder: "src/app/api",

        definition: {
            openapi: "3.0.0",

            info: {
                title: "Saakshya API",
                version: "1.0.0",
                description:
                    "API documentation for the Saakshya Community Service and General Proficiency Tracker",
            },

            // Server that Swagger should use while testing APIs
            servers: [
                {
                    url: "http://localhost:3000",
                    description: "Local Development Server",
                },
            ],

            // Groups used to organize endpoints in Swagger UI
            tags: [
                {
                    name: "Auth",
                    description: "Authentication endpoints",
                },
                {
                    name: "Certificates",
                    description: "Certificate upload and management",
                },
                {
                    name: "Events",
                    description: "Event management APIs",
                },
                {
                    name: "Student",
                    description: "Student dashboard APIs",
                },
                {
                    name: "Club",
                    description: "Club management APIs",
                },
                {
                    name: "Mentor",
                    description: "Mentor review APIs",
                },
            ],

            // Authentication configuration.
            // Our backend uses a JWT stored inside a cookie named "token".
            components: {
                securitySchemes: {
                    cookieAuth: {
                        type: "apiKey",
                        in: "cookie",
                        name: "token",
                    },
                },
            },
        },
    });
}