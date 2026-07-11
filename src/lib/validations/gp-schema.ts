import { z } from "zod";

const gpBaseSchema = z.object({
  // --------------------------
  // Common Fields
  // --------------------------

  activityTitle: z.string().trim().min(3, "Activity title is required."),

  organization: z
    .string()
    .trim()
    .min(2, "Organizer / Institution is required."),

  activityType: z.string().min(1, "Please select an activity type."),

  location: z.string().trim().min(2, "Location is required."),

  role: z.string().trim().min(2, "Role is required."),

  startDate: z.string().min(1, "Start date is required."),

  endDate: z.string().min(1, "End date is required."),

  // --------------------------
  // Description
  // --------------------------

  description: z
    .string()
    .trim()
    .min(50, "Description must be at least 50 characters.")
    .max(1000, "Description cannot exceed 1000 characters."),

  // --------------------------
  // Documents
  // --------------------------

  certificate: z.array(z.instanceof(File)).min(1, "Certificate is required."),

  supportingDocuments: z.any().optional(),

  activityPhotos: z
    .array(z.instanceof(File))
    .min(1, "Upload at least one activity photo.")
    .max(2, "Maximum 2 activity photos allowed."),

  // --------------------------
  // Dynamic Fields
  // --------------------------

  credentialUrl: z.string().optional(),

  currentStage: z.string().optional(),

  internshipMode: z.string().optional(),

  stipend: z.string().optional(),

  researchDomain: z.string().optional(),

  researchStatus: z.string().optional(),

  projectName: z.string().optional(),

  sportName: z.string().optional(),

  sportsLevel: z.string().optional(),

  eventCategory: z.string().optional(),

  semester: z.string().optional(),

  cgpa: z.string().optional(),

  otherActivityType: z.string().optional(),

  achievement: z.string().optional(),

  // --------------------------
  // Declaration
  // --------------------------
});

export const gpSchema = gpBaseSchema
  .refine(
    (data: z.infer<typeof gpBaseSchema>) =>
      new Date(data.endDate) >= new Date(data.startDate),
    {
      message: "End date cannot be earlier than the start date.",
      path: ["endDate"],
    },
  )

  .superRefine((data: z.infer<typeof gpBaseSchema>, ctx: z.RefinementCtx) => {
    // --------------------------
    // Online Course / Certification
    // --------------------------

    if (
      data.activityType === "Online Course" ||
      data.activityType === "Certification"
    ) {
      if (!data.credentialUrl?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["credentialUrl"],
          message: "Credential URL is required.",
        });
      }
    }

    // --------------------------
    // Incubation
    // --------------------------

    if (data.activityType === "Incubation") {
      if (!data.currentStage) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["currentStage"],
          message: "Please select the current stage.",
        });
      }
    }

    // --------------------------
    // Internship
    // --------------------------

    if (data.activityType === "Internship") {
      if (!data.internshipMode) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["internshipMode"],
          message: "Please select internship mode.",
        });
      }
    }

    // --------------------------
    // Research
    // --------------------------

    if (data.activityType === "Research Project") {
      if (!data.researchDomain?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["researchDomain"],
          message: "Research domain is required.",
        });
      }

      if (!data.researchStatus) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["researchStatus"],
          message: "Please select research status.",
        });
      }
    }

    // --------------------------
    // Hackathon / Technical Event
    // --------------------------

    if (
      data.activityType === "Hackathon" ||
      data.activityType === "Technical Event"
    ) {
      if (!data.projectName?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["projectName"],
          message: "Project name is required.",
        });
      }
    }

    // --------------------------
    // Sports
    // --------------------------

    if (data.activityType === "Sports Event") {
      if (!data.sportName?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["sportName"],
          message: "Sports name is required.",
        });
      }

      if (!data.sportsLevel) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["sportsLevel"],
          message: "Please select the level.",
        });
      }
    }

    // --------------------------
    // Cultural
    // --------------------------

    if (data.activityType === "Cultural Event") {
      if (!data.eventCategory?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["eventCategory"],
          message: "Category is required.",
        });
      }
    }

    // --------------------------
    // Dean's List
    // --------------------------

    if (data.activityType === "Dean's List") {
      if (!data.semester) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["semester"],
          message: "Please select semester.",
        });
      }

      if (!data.cgpa?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["cgpa"],
          message: "CGPA is required.",
        });
      }
    }

    // --------------------------
    // Other
    // --------------------------

    if (data.activityType === "Other") {
      if (!data.otherActivityType?.trim()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["otherActivityType"],
          message: "Please specify the activity type.",
        });
      }
    }
  });

export type GPFormData = z.infer<typeof gpSchema>;
