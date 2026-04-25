import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    // Create users
    const hashedPassword = await bcrypt.hash("123456", 10);

    const mentor = await prisma.user.create({
        data: {
            name: "Test Mentor",
            email: "mentor@test.com",
            password: hashedPassword,
            role: "MENTOR",
        },
    });

    const student = await prisma.user.create({
        data: {
            name: "Test Student",
            email: "student@test.com",
            password: hashedPassword,
            role: "STUDENT",
            mentorId: mentor.id,
        },
    });

    const club = await prisma.user.create({
        data: {
            name: "Test Club",
            email: "club@test.com",
            password: hashedPassword,
            role: "CLUB",
        },
    });

    // 📅 Create event (CS type)
    const event = await prisma.event.create({
        data: {
            title: "Poster Making",
            description: "Design posters",
            location: "Campus",
            date: new Date(),
            clubId: club.id,
            type: "CS",
            csHours: 2,
        },
    });

    // 📝 Registration
    await prisma.registration.create({
        data: {
            studentId: student.id,
            eventId: event.id,
        },
    });

    console.log("✅ Seed data created");
}

main()
.catch((e) => {
    console.error(e);
    process.exit(1);
})
.finally(() => prisma.$disconnect());

