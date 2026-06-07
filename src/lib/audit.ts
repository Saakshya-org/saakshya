import { prisma } from "@/lib/prisma";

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
        oldValue:
          oldValue === undefined
            ? undefined
            : JSON.parse(JSON.stringify(oldValue)),
        newValue:
          newValue === undefined
            ? undefined
            : JSON.parse(JSON.stringify(newValue)),
        ipAddress,
        userAgent,
      },
    });
  } catch (error) {
    console.error("Audit logging failed:", error);
  }
}