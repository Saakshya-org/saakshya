import { PrismaClient, Role, EventType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const defaultPassword = await bcrypt.hash("password123", 10);

  const mentor = await prisma.user.upsert({
    where: { email: "mentor@saakshya.edu" },
    update: {
      name: "Test Mentor",
      role: Role.MENTOR,
    },
    create: {
      name: "Test Mentor",
      email: "mentor@saakshya.edu",
      password: defaultPassword,
      role: Role.MENTOR,
    },
  });

  const club = await prisma.user.upsert({
    where: { email: "club@saakshya.edu" },
    update: {
      name: "Test Club",
      role: Role.CLUB,
    },
    create: {
      name: "Test Club",
      email: "club@saakshya.edu",
      password: defaultPassword,
      role: Role.CLUB,
    },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@saakshya.edu" },
    update: {
      name: "Test Student",
      role: Role.STUDENT,
      mentorId: mentor.id,
    },
    create: {
      name: "Test Student",
      email: "student@saakshya.edu",
      password: defaultPassword,
      role: Role.STUDENT,
      mentorId: mentor.id,
    },
  });

  let event = await prisma.event.findFirst({
    where: {
      title: "Community Cleanliness Drive",
      clubId: club.id,
    },
  });

  if (!event) {
    event = await prisma.event.create({
      data: {
        title: "Community Cleanliness Drive",
        description: "A community service event for cleanliness awareness.",
        location: "University Campus",
        date: new Date("2026-06-15T10:00:00.000Z"),
        clubId: club.id,
        type: EventType.CS,
        csHours: 4,
      },
    });
  }

  await prisma.registration.upsert({
    where: {
      studentId_eventId: {
        studentId: student.id,
        eventId: event.id,
      },
    },
    update: {
      attended: false,
    },
    create: {
      studentId: student.id,
      eventId: event.id,
      attended: false,
    },
  });

  await prisma.auditLog.create({
    data: {
      action: "SEED",
      entity: "Database",
      entityId: null,
      userId: mentor.id,
      newValue: {
        message: "Seed data inserted or updated successfully",
      },
    },
  });

  console.log("Seed data inserted successfully.");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });