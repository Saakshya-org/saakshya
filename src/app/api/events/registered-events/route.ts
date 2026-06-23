import { NextResponse } from 'next/server';
import { getUserFromToken } from '@/lib/auth';

import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const user = await getUserFromToken(); // Authenticate the user

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

    if (user.role !== "STUDENT") {
      return NextResponse.json(
        { error: "Forbidden: Only student users can view registered events" },
        { status: 403 }
      );
        }

        const registerations = await prisma.registration.findMany({
      where: {
        studentId: user.id,
      },
      select: {
        id: true,
        studentId: true,
        eventId: true,
        attended: true,
        createdAt: true,
        updatedAt: true,
        event: {
          select: {
            id: true,
            title: true,
            description: true,
            location: true,
            date: true,
            type: true,
            csHours: true,
            club: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
            },
        });

    return NextResponse.json(
      {
        registerations,
        count: registerations.length,
      },
      { status: 200 }
    );
    } catch (error) {
    console.error("Error fetching registered events:", error);

    return NextResponse.json(
      { error: "Failed to fetch registered events" },
      { status: 500 }
    );
    }
}