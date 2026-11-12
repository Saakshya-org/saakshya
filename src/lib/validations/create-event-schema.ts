import { z } from "zod";

export const createEventSchema = z.object({
  eventName: z
    .string()
    .min(3, "Event name must be at least 3 characters.")
    .max(150, "Event name cannot exceed 150 characters."),

  organizerType: z.string().min(1, "Please select the organizer type."),

  primaryCategory: z
    .string()
    .min(1, "Please select the primary event category."),

  secondaryCategory: z.string().optional(),

  organizingClub: z.string().min(1, "Please select the organizing club."),

  coHostClub: z.string().optional(),

  description: z
    .string()
    .min(20, "Description must be at least 20 characters.")
    .max(1000, "Description cannot exceed 1000 characters."),

  startDate: z.string().min(1, "Please select the start date."),

  endDate: z.string().min(1, "Please select the end date."),

  startTime: z.string().min(1, "Please select the start time."),

  endTime: z.string().min(1, "Please select the end time."),

  eventMode: z.string().min(1, "Please select the event mode."),

  venue: z.string().optional(),

  venueDetails: z.string().optional(),

  meetingLink: z.string().optional(),
  registrationRequired: z.coerce.boolean(),

  registrationStartDate: z.string().optional(),

  registrationEndDate: z.string().optional(),

  maximumCapacity: z
    .number()
    .int()
    .positive("Capacity must be greater than 0.")
    .optional(),

  approvalRequired: z.coerce.boolean(),

  eligibleAudience: z
    .array(z.string())
    .min(1, "Please select at least one eligible audience."),

  attendanceRequired: z.coerce.boolean(),

  certificateAvailable: z.coerce.boolean(),
  eventBanner: z
    .any()
    .refine(
      (file: FileList | undefined) => !!file && file.length > 0,
      "Event banner is required.",
    ),

  eventPoster: z.any().optional(),

  supportingDocuments: z.any().optional(),

  detailsVerified: z.boolean(),
});

export type CreateEventFormData = z.infer<typeof createEventSchema>;
