import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

import prisma from "@/lib/prisma";
import { getUserFromToken } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

import { createEventSchema } from "@/lib/validations/create-event-schema";
import { getEventSOPAllocation } from "@/lib/event/event-config";

export const dynamic = "force-dynamic";

const EVENT_BUCKET = "events";

const EVENT_MODES = {
  offline: "OFFLINE",
  online: "ONLINE",
  hybrid: "HYBRID",
} as const;

const DONATION_CATEGORY_MAP = {
  food: "FOOD",
  stationery: "STATIONERY",
  clothes: "CLOTHES",
  toys: "TOYS",
  health: "HEALTH_HYGIENE",
} as const;

type ScheduleInput = {
  date: string;
  startTime: string;
  endTime: string;
};

function parseDateOnly(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

// The university is in India, so registration timestamps use IST.
function parseIndiaDateTime(date: string, time: string): Date | null {
  if (!date || !time) return null;

  const result = new Date(`${date}T${time}:00+05:30`);

  return Number.isNaN(result.getTime()) ? null : result;
}

function generateSchedules(data: {
  startDate: string;
  endDate: string;
  startTime?: string;
  endTime?: string;
  sameTimeAllDates: boolean;
  dailyTimings: ScheduleInput[];
}): ScheduleInput[] {
  if (!data.sameTimeAllDates) {
    return data.dailyTimings;
  }

  const start = parseDateOnly(data.startDate);
  const end = parseDateOnly(data.endDate);

  const schedules: ScheduleInput[] = [];

  for (
    const current = new Date(start);
    current <= end;
    current.setUTCDate(current.getUTCDate() + 1)
  ) {
    schedules.push({
      date: current.toISOString().slice(0, 10),
      startTime: data.startTime ?? "",
      endTime: data.endTime ?? "",
    });
  }

  return schedules;
}

function isValidSchedule(schedule: ScheduleInput): boolean {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(schedule.date) &&
    /^\d{2}:\d{2}$/.test(schedule.startTime) &&
    /^\d{2}:\d{2}$/.test(schedule.endTime) &&
    schedule.endTime > schedule.startTime
  );
}

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}

type UploadedDocument = {
  fileType: "POSTER" | "SUPPORTING_DOCUMENT";
  storagePath: string;
  originalName: string;
  mimeType: string;
  size: number;
};

// ============================================================
// POST: CREATE EVENT
// ============================================================

export async function POST(request: Request) {
  const uploadedPaths: string[] = [];
  let createdEventId: number | null = null;

  try {
    // 1. Authentication and authorization

    const user = await getUserFromToken();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (user.role !== "CLUB") {
      return NextResponse.json(
        { error: "Only club users can create events." },
        { status: 403 },
      );
    }

    // 2. Get the club's actual database record

    const club = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        id: true,
        name: true,
        role: true,
        clubType: true,
      },
    });

    if (!club || club.role !== "CLUB") {
      return NextResponse.json(
        { error: "Club account not found." },
        { status: 404 },
      );
    }

    if (!club.clubType) {
      return NextResponse.json(
        {
          error: "This club has not been classified as a CS or GP club.",
          clubName: club.name,
        },
        { status: 409 },
      );
    }

    // Event type is determined by the club's database classification.
    const eventType = club.clubType;

    // 3. Read multipart form data

    const formData = await request.formData();

    const payload = formData.get("payload");

    if (typeof payload !== "string") {
      return NextResponse.json(
        { error: "Missing event payload." },
        { status: 400 },
      );
    }

    let submittedData: Record<string, unknown>;

    try {
      submittedData = JSON.parse(payload);
    } catch {
      return NextResponse.json(
        { error: "Invalid event payload JSON." },
        { status: 400 },
      );
    }

    const posters = formData.getAll("eventPoster");
    const supportingDocuments = formData.getAll("supportingDocuments");

    if (
      !posters.every((file) => file instanceof File) ||
      !supportingDocuments.every((file) => file instanceof File)
    ) {
      return NextResponse.json(
        { error: "Invalid uploaded file data." },
        { status: 400 },
      );
    }

    const posterFiles = posters as File[];
    const supportingFiles = supportingDocuments as File[];

    // 4. Server-side form validation

    const validation = createEventSchema.safeParse({
      ...submittedData,
      eventPoster: posterFiles,
      supportingDocuments: supportingFiles,
    });

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Event validation failed.",
          details: validation.error.flatten(),
        },
        { status: 400 },
      );
    }

    const data = validation.data;
    // Calculate CS Hours using the club's database classification.
    // The event's start date determines the working-day allocation.
    const eventDay = new Date(`${data.startDate}T00:00:00.000Z`).getUTCDay();

    const isWorkingDay = eventDay >= 1 && eventDay <= 5;
    const isCSClub = club.clubType === "CS";

    const eventAllocation = getEventSOPAllocation(
      data.eventCategory,
      isWorkingDay,
      isCSClub,
    );

    // Determine whether this event needs a CS Hours approval request.
    const hasStandardHours = eventAllocation.hours !== null;

    const isManualChangeRequest =
      isCSClub && hasStandardHours && data.requestCSHoursChange;

    const isNonStandardRequest =
      isCSClub && !hasStandardHours && data.eventCategory !== "Donation Drive";

    const requiresCSHoursApproval =
      isCSClub &&
      (eventAllocation.requiresSALApproval ||
        isManualChangeRequest ||
        isNonStandardRequest ||
        data.eventCategory === "Donation Drive");

    if (isManualChangeRequest || isNonStandardRequest) {
      if (!data.requestedCSHours || !data.csHoursChangeReason?.trim()) {
        return NextResponse.json(
          {
            error:
              "Requested CS Hours and a reason are required for this approval request.",
          },
          { status: 400 },
        );
      }
    }

    // 5. Validate files independently of the frontend

    if (posterFiles.length > 1) {
      return NextResponse.json(
        { error: "Only one event poster is allowed." },
        { status: 400 },
      );
    }

    if (supportingFiles.length > 5) {
      return NextResponse.json(
        { error: "Maximum 5 supporting documents are allowed." },
        { status: 400 },
      );
    }

    const allowedPosterTypes = ["image/jpeg", "image/png", "image/webp"];
    const allowedDocumentTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    for (const file of posterFiles) {
      if (
        !allowedPosterTypes.includes(file.type) ||
        file.size > 5 * 1024 * 1024
      ) {
        return NextResponse.json(
          { error: "Poster must be JPG, PNG or WEBP and under 5 MB." },
          { status: 400 },
        );
      }
    }

    for (const file of supportingFiles) {
      if (
        !allowedDocumentTypes.includes(file.type) ||
        file.size > 10 * 1024 * 1024
      ) {
        return NextResponse.json(
          {
            error:
              "Supporting documents must be PDF, JPG, PNG or WEBP and under 10 MB.",
          },
          { status: 400 },
        );
      }
    }

    // 6. Validate event dates and schedules

    const startDate = parseDateOnly(data.startDate);
    const endDate = parseDateOnly(data.endDate);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate < startDate
    ) {
      return NextResponse.json(
        { error: "Invalid event date range." },
        { status: 400 },
      );
    }

    const numberOfDays =
      Math.round((endDate.getTime() - startDate.getTime()) / 86400000) + 1;

    if (numberOfDays > 366) {
      return NextResponse.json(
        { error: "Event duration cannot exceed 366 days." },
        { status: 400 },
      );
    }

    const schedules = generateSchedules({
      startDate: data.startDate,
      endDate: data.endDate,
      startTime: data.startTime,
      endTime: data.endTime,
      sameTimeAllDates: data.sameTimeAllDates,
      dailyTimings: data.dailyTimings,
    });

    if (
      schedules.length === 0 ||
      schedules.length > 366 ||
      !schedules.every(isValidSchedule)
    ) {
      return NextResponse.json(
        { error: "One or more event schedules are invalid." },
        { status: 400 },
      );
    }

    // 7. Prepare donation records

    const donations = data.donationCategories
      .filter(
        (category: string): category is keyof typeof DONATION_CATEGORY_MAP =>
          category in DONATION_CATEGORY_MAP,
      )
      .map((category: keyof typeof DONATION_CATEGORY_MAP) => ({
        category: DONATION_CATEGORY_MAP[category],
        quantity: data.donationQuantities[category],
      }));

    // 8. Prepare registration dates

    const registrationStartAt = data.registrationRequired
      ? parseIndiaDateTime(
          data.registrationStartDate ?? "",
          data.registrationStartTime ?? "",
        )
      : null;

    const registrationEndAt =
      data.registrationRequired && !data.keepRegistrationOpen
        ? parseIndiaDateTime(
            data.registrationEndDate ?? "",
            data.registrationEndTime ?? "",
          )
        : null;

    if (
      data.registrationRequired &&
      (!registrationStartAt ||
        (!data.keepRegistrationOpen && !registrationEndAt))
    ) {
      return NextResponse.json(
        { error: "Invalid registration date or time." },
        { status: 400 },
      );
    }

    if (
      registrationStartAt &&
      registrationEndAt &&
      registrationEndAt <= registrationStartAt
    ) {
      return NextResponse.json(
        { error: "Registration closing must be after opening." },
        { status: 400 },
      );
    }

    // 9. Create event and related records

    const event = await prisma.event.create({
      data: {
        title: data.eventName,
        description: data.description,
        category: data.eventCategory,
        collaboratingClub: data.collaboratingClub || null,

        // Legacy fields retained for existing application features.
        date: startDate,
        location: data.venue || data.meetingLink || "Online event",

        clubId: user.id,
        type: eventType,

        eventMode: EVENT_MODES[data.eventMode as keyof typeof EVENT_MODES],
        startDate,
        endDate,
        oneDayEvent: data.oneDayEvent,
        sameTimeAllDates: data.sameTimeAllDates,

        venue: data.venue || null,
        venueDetails: data.venueDetails || null,
        meetingLink: data.meetingLink || null,

        registrationRequired: data.registrationRequired,
        registrationStartAt,
        registrationEndAt,
        keepRegistrationOpen: data.keepRegistrationOpen,
        maximumCapacity: data.maximumCapacity ?? null,
        eligibleYears: data.eligibleYears,
        allUniversityStudents: data.allUniversityStudents,

        // Server-calculated CS Hours allocation.
        csHours: isCSClub ? eventAllocation.hours : null,

        // Keep the manual-change flag separate from automatic approval requests.
        requestCSHoursChange: isManualChangeRequest,

        requestedCSHours:
          isManualChangeRequest || isNonStandardRequest
            ? (data.requestedCSHours ?? null)
            : null,

        csHoursChangeReason:
          isManualChangeRequest || isNonStandardRequest
            ? data.csHoursChangeReason?.trim() || null
            : null,

        csHoursRequestStatus: requiresCSHoursApproval
          ? "PENDING"
          : "NOT_REQUIRED",

        donations: {
          create: donations,
        },

        schedules: {
          create: schedules.map((schedule) => ({
            date: parseDateOnly(schedule.date),
            startTime: schedule.startTime,
            endTime: schedule.endTime,
          })),
        },

        donationCollectionSlots: {
          create: data.donationCollectionSlots.map(
            (slot: { date: string; startTime: string; endTime: string }) => ({
              date: parseDateOnly(slot.date),
              startTime: slot.startTime,
              endTime: slot.endTime,
            }),
          ),
        },

        ngoVisitIncluded: data.ngoVisitIncluded,

        ngoVisitSlots: {
          create: data.ngoVisitSlots.map(
            (slot: { date: string; startTime: string; endTime: string }) => ({
              date: parseDateOnly(slot.date),
              startTime: slot.startTime,
              endTime: slot.endTime,
            }),
          ),
        },

        additionalBenefits: data.additionalBenefits || null,

        studentCoordinatorName: data.studentCoordinatorName,
        studentCoordinatorContact: data.studentCoordinatorContact,
        facultyCoordinatorName: data.facultyCoordinatorName,
        facultyCoordinatorContact: data.facultyCoordinatorContact,

        detailsVerified: data.detailsVerified,
        status: "PENDING_APPROVAL",
      },
    });

    createdEventId = event.id;

    // 10. Upload files to Supabase Storage

    const documents: UploadedDocument[] = [];

    const filesToUpload = [
      ...posterFiles.map((file) => ({
        file,
        fileType: "POSTER" as const,
      })),
      ...supportingFiles.map((file) => ({
        file,
        fileType: "SUPPORTING_DOCUMENT" as const,
      })),
    ];

    for (const { file, fileType } of filesToUpload) {
      const filePath = [
        user.id,
        event.id,
        fileType.toLowerCase(),
        `${randomUUID()}-${sanitizeFileName(file.name)}`,
      ].join("/");

      const { data: uploaded, error: uploadError } = await supabase.storage
        .from(EVENT_BUCKET)
        .upload(filePath, Buffer.from(await file.arrayBuffer()), {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        throw new Error(`File upload failed: ${uploadError.message}`);
      }

      uploadedPaths.push(uploaded.path);

      documents.push({
        fileType,
        storagePath: uploaded.path,
        originalName: file.name,
        mimeType: file.type,
        size: file.size,
      });
    }

    // 11. Save document metadata

    if (documents.length > 0) {
      await prisma.eventDocument.createMany({
        data: documents.map((document) => ({
          eventId: event.id,
          ...document,
        })),
      });
    }

    return NextResponse.json(
      {
        message: "Event created successfully and submitted for approval.",
        eventId: event.id,
        status: event.status,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating event:", error);

    // Compensating cleanup if storage or metadata persistence fails.
    if (uploadedPaths.length > 0) {
      const { error: cleanupError } = await supabase.storage
        .from(EVENT_BUCKET)
        .remove(uploadedPaths);

      if (cleanupError) {
        console.error("Storage cleanup failed:", cleanupError);
      }
    }

    if (createdEventId !== null) {
      try {
        await prisma.event.delete({
          where: { id: createdEventId },
        });
      } catch (cleanupError) {
        console.error("Event cleanup failed:", cleanupError);
      }
    }

    return NextResponse.json(
      { error: "Failed to create event. Please try again." },
      { status: 500 },
    );
  }
}

// ============================================================
// GET: FETCH EVENTS WITH POSTER URLS
// Existing registration and attendance consumers are preserved.
// ============================================================

async function attachPosterUrls<T extends {
  documents: { storagePath: string }[];
}>(events: T[]) {
  return Promise.all(
    events.map(async (event) => {
      const poster = event.documents[0];

      if (!poster) {
        const { documents, ...eventData } = event;
        return {
          ...eventData,
          posterUrl: null,
        };
      }

      const { data, error } = await supabase.storage
        .from(EVENT_BUCKET)
        .createSignedUrl(poster.storagePath, 3600);

      if (error) {
        console.error("Failed to generate poster URL:", error);
      }

      const { documents, ...eventData } = event;

      return {
        ...eventData,
        posterUrl: data?.signedUrl ?? null,
      };
    })
  );
}

export async function GET() {
  try {
    const user = await getUserFromToken();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 },
      );
    }

    const eventQuery = {
      include: {
        documents: {
          where: {
            fileType: "POSTER" as const,
          },
          select: {
            storagePath: true,
          },
          take: 1,
        },

        // Fetch individual event dates and timings
        schedules: {
          orderBy: {
            date: "asc" as const,
          },
          select: {
            date: true,
            startTime: true,
            endTime: true,
          },
        },
      },

      orderBy: {
        date: "asc" as const,
      },
    };

    if (user.role === "CLUB") {
      const events = await prisma.event.findMany({
        ...eventQuery,
        where: { clubId: user.id },
      });

      const eventsWithPosters = await attachPosterUrls(events);

      return NextResponse.json({ events: eventsWithPosters });
    }

    if (user.role === "STUDENT") {
      const events = await prisma.event.findMany(eventQuery);

      const eventsWithPosters = await attachPosterUrls(events);

      return NextResponse.json({ events: eventsWithPosters });
    }

    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403 },
    );
  } catch (error) {
    console.error("Error fetching events:", error);

    return NextResponse.json(
      { error: "Failed to fetch events" },
      { status: 500 },
    );
  }
}
