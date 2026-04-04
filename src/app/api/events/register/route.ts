import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// Import the getUserFromToken function to authenticate users
import { getUserFromToken } from '@/lib/auth';

const prisma = new PrismaClient();

// API route to handle event registrations
export async function POST(request: Request) {
    try{
        // Parse the request body to get event details
        const user = getUserFromToken(request);

        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        if (user.role !== 'STUDENT') {
            return NextResponse.json({ error: 'Forbidden: Only student users can register for events' }, { status: 403 });
        }

        const body = await request.json(); // Parse the request body to get event details
        const { eventId } = body;

        if (!eventId) {
            return NextResponse.json({ error: 'Missing eventId' }, { status: 400 });
        }

        const existingRegistration = await prisma.registration.findFirst({
            where: {
                studentId: user.id,
                eventId,
            },
        });

        if (existingRegistration) {
            return NextResponse.json(
                { error: 'Already registered for this event' }, 
                { status: 400 }
            );
        }

        // Create a new registration record (new table row) in the database linking the student to the event
        const registration = await prisma.registration.create({
            data: {
                studentId: user.id,
                eventId,
            },
        });

        return NextResponse.json({ 
            message: 'Registered for event successfully', 
            registration 
        });
    } catch (error) {
        console.error('Error registering for event:', error);
        return NextResponse.json({ error: 'Failed to register for event' }, { status: 500 });
    }
}