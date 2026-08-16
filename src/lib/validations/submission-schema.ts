import { z } from "zod";

export const communityServiceSubmissionSchema = z.object({
    activityName: z
        .string()
        .trim()
        .min(3)
        .max(100),

    organization: z
        .string()
        .trim()
        .min(3),

    category: z
        .string()
        .min(1),

    otherCategory: z
        .string()
        .optional(),

    hours: z
        .coerce
        .number()
        .min(1)
        .max(200),

    location: z
        .string()
        .trim()
        .min(3),

    beneficiaries: z
        .string()
        .optional(),

    startDate: z
        .string()
        .min(1),

    endDate: z
        .string()
        .min(1),

    supervisorName: z
        .string()
        .trim()
        .min(3),

    supervisorEmail: z
        .string()
        .email()
        .optional()
        .or(z.literal("")),

    supervisorPhone: z
        .string()
        .optional()
        .or(z.literal("")),

    supervisorDesignation: z
        .string()
        .optional(),

    description: z
        .string()
        .trim()
        .min(50)
        .max(1000),
    }).refine(
    (data) => new Date(data.endDate) >= new Date(data.startDate),
    {
        message: "End date cannot be earlier than start date",
        path: ["endDate"],
    },
    ).superRefine((data, ctx) => {
    if (data.category === "other" && !data.otherCategory?.trim()) {
        ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["otherCategory"],
        message: "Please specify the category",
        });
    }}
);

    export type CommunityServiceSubmissionData =
    z.infer<typeof communityServiceSubmissionSchema>;