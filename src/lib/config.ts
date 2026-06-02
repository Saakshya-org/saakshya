// Centralized configuration for environment variables

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
    throw new Error("Missing JWT_SECRET environment variable");
}

export const JWT_SECRET: string = jwtSecret;