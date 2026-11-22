
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

async function main() {
    const hashedPassword = await bcrypt.hash("123456", 10);

    // -----------------------------
    // MENTORS
    // -----------------------------

    const mentor1 = await prisma.user.create({
        data: {
            name: "Vaishali Sahu",
            email: "vaishali@test.com",
            password: hashedPassword,
            role: "MENTOR",
        },
    });

    const mentor2 = await prisma.user.create({
        data: {
            name: "Shrutimita Mehta",
            email: "shrutimita@test.com",
            password: hashedPassword,
            role: "MENTOR",
        },
    });

    // -----------------------------
    // STUDENTS
    // -----------------------------

    const isha = await prisma.user.create({
        data: {
            name: "Isha Aggarwal",
            email: "isha@test.com",
            rollNumber: "23csu129",
            password: hashedPassword,
            role: "STUDENT",
            mentorId: mentor1.id,
        },
    });

    const ishita = await prisma.user.create({
        data: {
            name: "Ishita Tanwar",
            email: "ishita@test.com",
            rollNumber: "23csu133",
            password: hashedPassword,
            role: "STUDENT",
            mentorId: mentor1.id,
        },
    });

    const jahnavi = await prisma.user.create({
        data: {
            name: "Jahnavi",
            email: "jahnavi@test.com",
            rollNumber: "23csu134",
            password: hashedPassword,
            role: "STUDENT",
            mentorId: mentor1.id,
        },
    });

    const disha = await prisma.user.create({
        data: {
            name: "Disha Uppal",
            email: "disha@test.com",
            rollNumber: "23csu102",
            password: hashedPassword,
            role: "STUDENT",
            mentorId: mentor2.id,
        },
    });

    const preeti = await prisma.user.create({
        data: {
            name: "Preeti Yadav",
            email: "preeti@test.com",
            rollNumber: "23csu144",
            password: hashedPassword,
            role: "STUDENT",
            mentorId: mentor2.id,
        },
    });

    // -----------------------------
    // CLUBS
    // -----------------------------

    const yukti = await prisma.user.create({
        data: {
            name: "Club Yukti",
            email: "yukti@test.com",
            password: hashedPassword,
            role: "CLUB",
            clubType: "CS",
        },
    });

    const prayaas = await prisma.user.create({
        data: {
            name: "Prayaas Club",
            email: "prayaas@test.com",
            password: hashedPassword,
            role: "CLUB",
            clubType: "CS",
        },
    });

    const hood = await prisma.user.create({
        data: {
            name: "HOOD Club",
            email: "hood@test.com",
            password: hashedPassword,
            role: "CLUB",
            clubType: "GP",
        },
    });

    // -----------------------------
    // CLUB MEMBERSHIPS
    // -----------------------------

    await prisma.clubMembership.createMany({
        data: [
            // Club Yukti: 3 students
            {
                studentId: isha.id,
                clubId: yukti.id,
            },
            {
                studentId: ishita.id,
                clubId: yukti.id,
            },
            {
                studentId: jahnavi.id,
                clubId: yukti.id,
            },

            // HOOD Club: 2 students
            {
                studentId: disha.id,
                clubId: hood.id,
            },
            {
                studentId: preeti.id,
                clubId: hood.id,
            },
        ],
    });

    // -----------------------------
    // COMPLETION
    // -----------------------------

    console.log("Seed data created successfully!");
    console.log("Mentors: 2");
    console.log("Students: 5");
    console.log("CS Clubs: 2");
    console.log("GP Clubs: 1");
    console.log("Club Yukti members: 3");
    console.log("HOOD Club members: 2");
    console.log("Prayaas Club members: 0");
    console.log("Events: 0");
    console.log("Registrations: 0");
}

main()
    .catch((error) => {
        console.error("Seed failed:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
