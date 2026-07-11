import { z } from "zod";

const communityServiceBaseSchema = z.object({
  activityName: z
    .string()
    .trim()
    .min(3, "Activity name must be at least 3 characters.")
    .max(100, "Activity name cannot exceed 100 characters."),

  organization: z.string().trim().min(3, "Organization name is required."),

  category: z.string().min(1, "Please select a category."),
  otherCategory: z.string().optional(),

  hours: z
    .number()
    .min(1, "Hours must be at least 1.")
    .max(200, "Hours cannot exceed 200."),

  location: z.string().trim().min(3, "Please enter the activity location."),

  beneficiaries: z.string().optional(),

  startDate: z.string().min(1, "Start date is required."),

  endDate: z.string().min(1, "End date is required."),

  supervisorName: z.string().trim().min(3, "Supervisor name is required."),

  supervisorEmail: z
    .string()
    .email("Enter a valid email address.")
    .optional()
    .or(z.literal("")),

  supervisorPhone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number.")
    .optional()
    .or(z.literal("")),
  supervisorDesignation: z.string().optional(),

  description: z
    .string()
    .trim()
    .min(50, "Description must be at least 50 characters.")
    .max(1000, "Description cannot exceed 1000 characters."),

  certificate: z.array(z.instanceof(File)).min(1, "Certificate is required."),

  geoTaggedPhotos: z
    .array(z.instanceof(File))
    .min(1, "Upload at least one geo-tagged photo.")
    .max(2, "Maximum 2 geo-tagged photos allowed."),

  activityPhotos: z
    .array(z.instanceof(File))
    .min(1, "Upload at least one activity photo.")
    .max(2, "Maximum 2 activity photos allowed."),
});

export const communityServiceSchema = communityServiceBaseSchema
  .refine(
    (data: z.infer<typeof communityServiceBaseSchema>) =>
      new Date(data.endDate) >= new Date(data.startDate),
    {
      message: "End date cannot be earlier than the start date.",
      path: ["endDate"],
    },
  )
  .superRefine(
    (
      data: z.infer<typeof communityServiceBaseSchema>,
      ctx: z.RefinementCtx,
    ) => {
      if (data.category === "other") {
        if (!data.otherCategory?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["otherCategory"],
            message: "Please specify the category.",
          });
        }
      }
    },
  );

export type CommunityServiceFormData = z.infer<typeof communityServiceSchema>;
