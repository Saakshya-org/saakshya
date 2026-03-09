import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getUserFromToken } from '@/lib/auth';

const prisma = new PrismaClient();

export async function GET(request: Request) {
    try {
        const user = await getUserFromToken(request); // Authenticate the user

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        if (user.role !== 'STUDENT') {
            return NextResponse.json({ error: 'Forbidden: Only student users can view registered events' }, { status: 403 });
        }

        const registerations = await prisma.registration.findMany({
            where: {studentId: user.id},
            include: {
                event: true, // Include event details in the response
            },
        });

        // Return the list of registered events for the authenticated student
        return NextResponse.json({ registerations });
    } catch (error) {
        console.error('Error fetching registered events:', error);
        return NextResponse.json({ error: 'Failed to fetch registered events' }, { status: 500 });
    }
}