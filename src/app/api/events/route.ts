import { NextResponse } from 'next/server'; // API route handler for Next.js
import { PrismaClient } from '@prisma/client'; // Prisma Client for database interactions

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, location, date, clubId } = body;

    if (!title || !description || !location || !date || !clubId) {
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
        clubId,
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

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url); // Parse query parameters
    const clubId = searchParams.get('clubId'); // Get clubId from query parameters

    if (!clubId) {
      return NextResponse.json(
        { error: 'clubId query parameter is required' }, 
        { status: 400 });
    }

    const events = await prisma.event.findMany({
      where: { clubId: parseInt(clubId) },
      orderBy: { date: 'asc' },
    });

    return NextResponse.json({ events });

  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}
