import { createSwaggerSpec } from "next-swagger-doc";

export async function getApiDocs() {
  const spec = createSwaggerSpec({
    apiFolder: "src/app/api",
    definition: {
      openapi: "3.0.0",
      info: {
        title: "Saakshya API Documentation",
        version: "1.0.0",
        description:
          "API documentation for Saakshya - GP/CS activity tracking and certificate verification platform",
      },
      servers: [
        {
          url: "http://localhost:3000",
          description: "Local Development Server",
        },
      ],
      tags: [
        {
          name: "Auth",
          description: "Login and logout APIs",
        },
        {
          name: "Users",
          description: "User management APIs",
        },
        {
          name: "Events",
          description: "Event creation, listing and registration APIs",
        },
        {
          name: "Student",
          description: "Student dashboard, history and CS hours APIs",
        },
        {
          name: "Certificates",
          description: "Certificate upload and verification APIs",
        },
        {
          name: "Mentor",
          description: "Mentor review and mentee management APIs",
        },
      ],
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

  return spec;
}