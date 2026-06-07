import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";

type AuditLogInput = {
  action: string;
  entity: string;
  entityId?: number;
  userId?: number;
  oldValue?: unknown;
  newValue?: unknown;
  ipAddress?: string;
  userAgent?: string;
};

function toJsonValue(value: unknown): Prisma.InputJsonValue | undefined {
  if (value === undefined) {
    return undefined;
  }

  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

export async function createAuditLog({
  action,
  entity,
  entityId,
  userId,
  oldValue,
  newValue,
  ipAddress,
  userAgent,
}: AuditLogInput) {
  try {
    await prisma.auditLog.create({
      data: {
        action,
        entity,
        entityId,
        userId,
        oldValue: toJsonValue(oldValue),
        newValue: toJsonValue(newValue),
        ipAddress,
        userAgent,
      },
    });
  } catch (error) {
    console.error("Audit logging failed:", error);
  }
}