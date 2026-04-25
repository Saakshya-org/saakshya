import { NextResponse } from 'next/server'; // API route handler for Next.js
import { PrismaClient } from '@prisma/client'; // Prisma Client for database interactions

// Import the getUserFromToken function to authenticate users
import { getUserFromToken } from '@/lib/auth';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json(); 
    const user = await getUserFromToken();

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    if (user.role !== 'CLUB') {
      return NextResponse.json(
        { error: 'Forbidden: Only club users can create events' },
        { status: 403 }
      );
    }

    const { title, description, location, date, type, csHours } = body;

    if (!title || !description || !location || !date) {
      return NextResponse.json(
        { error: 'Missing required fields' }, 
        { status: 400 });
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        location,
        date: new Date(date),
        clubId: user.id, // Associate event with the club user
        type,     
        csHours: type === 'CS' ? Number(csHours) : null, // Set csHours only if type is 'CS'
      },
    });

    return NextResponse.json({
      message: 'Event created successfully',
      event,
    });
  } catch (error) {
    console.error('Error creating event:', error);

    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const user = await getUserFromToken();

    // Only allow club users to fetch their events
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // If the user is a club, return only their events. If the user is a student, return all events.
    if (user.role === "CLUB") {
      const events = await prisma.event.findMany({
        where: { 
          clubId: user.id,
          date: { gte: new Date() } // Filter out past events
        },
        orderBy: { date: "asc" },
      });
      return NextResponse.json({ events });
    }

    if (user.role === "STUDENT") {
      const events = await prisma.event.findMany({
        where: {
          date: { gte: new Date() } // Filter out past events
        },
        orderBy: { date: "asc" },
      });
      return NextResponse.json({ events });
    }

    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}
