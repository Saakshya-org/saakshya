import { NextResponse } from 'next/server'; // API route handler for Next.js
import { PrismaClient } from '@prisma/client'; // Prisma Client for database interactions
import jwt from 'jsonwebtoken'; 

const prisma = new PrismaClient();
const SECRET_KEY = process.env.JWT_SECRET || 'mysecretkey';

// Helper function to extract user info from JWT token
function getUserFromToken(request: Request) {
  const authHeader = request.headers.get('Authorization'); 
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET_KEY) as{
      id: number;
      email: string;
      role: string;
    };
    return decoded;
  } catch {
    return null;
  }
}


export async function POST(request: Request) {
  try {
    const body = await request.json();
    const user = getUserFromToken(request);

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

    const { title, description, location, date } = body;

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
    const user = getUserFromToken(request);

    // Only allow club users to fetch their events
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Ensure the user is a club
    if (user.role !== "CLUB") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const events = await prisma.event.findMany({
      where: { clubId: user.id },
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
