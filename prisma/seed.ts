import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

async function main() {
    const hashedPassword = await bcrypt.hash("123456", 10);

    // -----------------------------
    // USERS
    // -----------------------------

    const mentor1 = await prisma.user.create({
        data: {
            name: "Test Mentor One",
            email: "mentor1@test.com",
            password: hashedPassword,
            role: "MENTOR",
        },
    });

    const mentor2 = await prisma.user.create({
        data: {
            name: "Test Mentor Two",
            email: "mentor2@test.com",
            password: hashedPassword,
            role: "MENTOR",
        },
    });

    const student1 = await prisma.user.create({
        data: {
            name: "Test Student One",
            email: "student1@test.com",
            password: hashedPassword,
            role: "STUDENT",
            mentorId: mentor1.id,
        },
    });

    const student2 = await prisma.user.create({
        data: {
            name: "Test Student Two",
            email: "student2@test.com",
            password: hashedPassword,
            role: "STUDENT",
            mentorId: mentor2.id,
        },
    });

    const club = await prisma.user.create({
        data: {
            name: "Computer Science Club",
            email: "club@test.com",
            password: hashedPassword,
            role: "CLUB",
            clubType: "CS",
        },
    });

    // -----------------------------
    // EVENTS
    // -----------------------------

    const csEvent = await prisma.event.create({
        data: {
            title: "Community Clean-Up Drive",
            description:
                "A campus and community clean-up activity organized by the Computer Science Club.",
            location: "University Campus",
            date: new Date("2026-08-20"),
            clubId: club.id,
            type: "CS",
            csHours: 3,
        },
    });

    const gpEvent = await prisma.event.create({
        data: {
            title: "AI Workshop",
            description:
                "Hands-on workshop covering practical applications of artificial intelligence.",
            location: "Computer Science Lab",
            date: new Date("2026-08-25"),
            clubId: club.id,
            type: "CS",
            csHours: 2,
        },
    });

    const pastEvent = await prisma.event.create({
        data: {
            title: "Blood Donation Camp",
            description:
                "Community blood donation initiative conducted in partnership with a local organization.",
            location: "University Auditorium",
            date: new Date("2026-07-15"),
            clubId: club.id,
            type: "CS",
            csHours: 4,
        },
    });

    // -----------------------------
    // REGISTRATIONS
    // -----------------------------

    await prisma.registration.create({
        data: {
            studentId: student1.id,
            eventId: csEvent.id,
            attended: false,
        },
    });

    await prisma.registration.create({
        data: {
            studentId: student1.id,
            eventId: gpEvent.id,
            attended: false,
        },
    });

    await prisma.registration.create({
        data: {
            studentId: student1.id,
            eventId: pastEvent.id,
            attended: true,
        },
    });

    await prisma.registration.create({
        data: {
            studentId: student2.id,
            eventId: csEvent.id,
            attended: true,
        },
    });

    await prisma.registration.create({
        data: {
            studentId: student2.id,
            eventId: pastEvent.id,
            attended: false,
        },
    });

    console.log("✅ Seed data created successfully");
}

main()
    .catch((error) => {
        console.error("❌ Seed failed:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });