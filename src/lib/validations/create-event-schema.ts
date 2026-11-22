import { z } from "zod";

const optionalText = z.string().optional();

const createEventSchemaBase = z.object({
  // STEP 1: Event Details
  eventName: z
    .string()
    .trim()
    .min(3, "Event name must be at least 3 characters.")
    .max(150, "Event name cannot exceed 150 characters."),

  eventCategory: z.string().min(1, "Please select an event category."),

  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters.")
    .max(1000, "Description cannot exceed 1000 characters."),

  ngoVisitIncluded: z.boolean().default(false),

  ngoVisitSlots: z
    .array(
      z.object({
        date: z.string().min(1, "Select the NGO visit date."),
        startTime: z.string().min(1, "Select the start time."),
        endTime: z.string().min(1, "Select the end time."),
      }),
    )
    .default([]),

  donationQuantities: z
    .object({
      food: z.number().int().min(0).default(0),
      stationery: z.number().int().min(0).default(0),
      clothes: z.number().int().min(0).default(0),
      toys: z.number().int().min(0).default(0),
      health: z.number().int().min(0).default(0),
    })
    .default({
      food: 0,
      stationery: 0,
      clothes: 0,
      toys: 0,
      health: 0,
    }),

  collaboratingClub: z.string().optional(),
  // STEP 2: Schedule & Venue
  startDate: z.string().min(1, "Please select the start date."),
  endDate: z.string().min(1, "Please select the end date."),

  startTime: optionalText,
  endTime: optionalText,

  sameTimeAllDates: z.boolean().default(true),

  dailyTimings: z
    .array(
      z.object({
        date: z.string(),
        startTime: z.string(),
        endTime: z.string(),
      }),
    )
    .default([]),

  eventMode: z.enum(["offline", "online", "hybrid"], {
    message: "Please select the event mode.",
  }),

  venue: optionalText,
  venueDetails: optionalText,
  meetingLink: optionalText,

  oneDayEvent: z.boolean().default(false),

  // STEP 3: Registration & Eligibility
  registrationRequired: z.boolean().default(false),

  registrationStartDate: optionalText,
  registrationStartTime: optionalText,
  registrationEndDate: optionalText,
  registrationEndTime: optionalText,

  keepRegistrationOpen: z.boolean().default(false),

  maximumCapacity: z.preprocess(
    (value: unknown) =>
      value === "" || value === null || value === undefined
        ? undefined
        : Number(value),
    z
      .number()
      .int("Capacity must be a whole number.")
      .positive("Capacity must be greater than 0.")
      .optional(),
  ),

  eligibleYears: z.array(z.string()).default([]),
  allUniversityStudents: z.boolean().default(false),

  // STEP 4: CS Hours
  csHours: z.number().nonnegative().optional(),

  requestCSHoursChange: z.boolean().default(false),
  requestedCSHours: z.preprocess(
    (value: unknown) =>
      value === "" || value === null || value === undefined
        ? undefined
        : Number(value),
    z.number().positive().optional(),
  ),
  csHoursChangeReason: optionalText,

  donationCategories: z.array(z.string()).default([]),

  donationCollectionSlots: z
    .array(
      z.object({
        date: z.string().min(1, "Please select a collection date."),
        startTime: z.string().min(1, "Please select a start time."),
        endTime: z.string().min(1, "Please select an end time."),
      }),
    )
    .default([]),

  // STEP 4: Additional Details
  additionalBenefits: optionalText,

  eventPoster: z.any().optional(),
  supportingDocuments: z.any().optional(),

  studentCoordinatorName: z
    .string()
    .trim()
    .min(2, "Please enter the student coordinator's name."),

  studentCoordinatorContact: z
    .string()
    .trim()
    .min(10, "Please enter a valid student coordinator contact number."),

  facultyCoordinatorName: z
    .string()
    .trim()
    .min(2, "Please enter the faculty coordinator's name."),

  facultyCoordinatorContact: z
    .string()
    .trim()
    .min(10, "Please enter a valid faculty coordinator contact number."),

  detailsVerified: z.boolean().refine((value: boolean) => value, {
    message: "Please confirm that the event details are correct.",
  }),
});

export const createEventSchema = createEventSchemaBase.superRefine(
  (data: z.infer<typeof createEventSchemaBase>, ctx: z.RefinementCtx) => {
    // Date validation
    if (data.endDate < data.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date cannot be before the start date.",
      });
    }

    // Registration validation
    if (data.registrationRequired) {
      if (!data.registrationStartDate) {
        ctx.addIssue({
          code: "custom",
          path: ["registrationStartDate"],
          message: "Please select when registration opens.",
        });
      }

      if (!data.registrationEndDate && !data.keepRegistrationOpen) {
        ctx.addIssue({
          code: "custom",
          path: ["registrationEndDate"],
          message: "Please select when registration closes.",
        });
      }
    }

    // Venue validation
    if (
      (data.eventMode === "offline" || data.eventMode === "hybrid") &&
      !data.venue?.trim()
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["venue"],
        message: "Please enter the event venue.",
      });
    }

    // Meeting link validation
    if (
      (data.eventMode === "online" || data.eventMode === "hybrid") &&
      !data.meetingLink?.trim()
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["meetingLink"],
        message: "Please provide the meeting or streaming link.",
      });
    }

    // CS Hours change request validation
    if (
      data.requestCSHoursChange &&
      (!data.requestedCSHours || !data.csHoursChangeReason?.trim())
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["csHoursChangeReason"],
        message: "Enter the requested CS hours and explain the reason.",
      });
    }

    if (data.eventCategory === "Donation Drive") {
      if (data.donationCollectionSlots.length === 0) {
        ctx.addIssue({
          code: "custom",
          path: ["donationCollectionSlots"],
          message: "Add at least one donation collection date.",
        });
      }

      data.donationCollectionSlots.forEach(
        (
          slot: {
            date: string;
            startTime: string;
            endTime: string;
          },
          index: number,
        ) => {
          if (
            slot.startTime &&
            slot.endTime &&
            slot.endTime <= slot.startTime
          ) {
            ctx.addIssue({
              code: "custom",
              path: ["donationCollectionSlots", index, "endTime"],
              message: "End time must be after start time.",
            });
          }
        },
      );
    }

      if (
        data.eventCategory === "Donation Drive" &&
        data.ngoVisitIncluded &&
        data.ngoVisitSlots.length === 0
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["ngoVisitSlots"],
          message: "Please add at least one NGO visit date.",
        });
      }

    if (data.eventCategory === "Donation Drive" && data.ngoVisitIncluded) {
      data.ngoVisitSlots.forEach(
        (
          slot: {
            date: string;
            startTime: string;
            endTime: string;
          },
          index: number,
        ) => {
          if (slot.endTime <= slot.startTime) {
            ctx.addIssue({
              code: "custom",
              path: ["ngoVisitSlots", index, "endTime"],
              message: "End time must be after start time.",
            });
          }
        },
      );
    }

    // Eligibility validation
    if (!data.allUniversityStudents && data.eligibleYears.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["eligibleYears"],
        message: "Please select at least one eligible year.",
      });
    }
  },
);

export type CreateEventFormData = z.infer<typeof createEventSchema>;
