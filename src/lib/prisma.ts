import { PrismaClient } from "@prisma/client";

// This file sets up a singleton instance of the PrismaClient to be 
// used across the application. 

// This is a workaround to ensure that we only create one instance 
// of PrismaClient in development, which can help prevent issues 
// with too many database connections when using hot reloading in Next.js.
const globalForPrisma = globalThis as unknown as { 
    prisma?: PrismaClient;
};

const prisma =
    globalForPrisma.prisma ??
    new PrismaClient();

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}

export default prisma;