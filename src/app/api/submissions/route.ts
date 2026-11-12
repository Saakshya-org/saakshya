import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { supabase } from "@/lib/supabase";

import {
    communityServiceSubmissionSchema,
} from "@/lib/validations/submission-schema";
import { gpSchema } from "@/lib/validations/gp-schema";


export const dynamic = "force-dynamic";

// GET: Fetch the logged-in student's submissions.
export async function GET(request: Request) {
  try {
    const user = await getUserFromToken();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (user.role !== "STUDENT") {
      return NextResponse.json(
        { error: "Only students can view their submissions" },
        { status: 403 },
      );
    }

    const url = new URL(request.url);
    const limitParam = url.searchParams.get("limit");

    let take: number | undefined;

    if (limitParam !== null) {
      const parsedLimit = Number(limitParam);

      if (
        !Number.isInteger(parsedLimit) ||
        parsedLimit < 1 ||
        parsedLimit > 100
      ) {
        return NextResponse.json(
          { error: "Limit must be an integer between 1 and 100" },
          { status: 400 },
        );
      }

      take = parsedLimit;
    }

    const submissions = await prisma.submission.findMany({
      where: {
        studentId: user.id,
      },
      orderBy: {
        submittedAt: "desc",
      },
      ...(take !== undefined ? { take } : {}),
      select: {
        id: true,
        category: true,
        gpSubCategory: true,
        title: true,
        description: true,
        details: true,
        status: true,
        mentorFeedback: true,
        submittedAt: true,
        reviewedAt: true,
        files: {
          select: {
            id: true,
            fileType: true,
            originalName: true,
            mimeType: true,
            size: true,
            uploadedAt: true,
          },
          orderBy: {
            uploadedAt: "asc",
          },
        },
      },
    });

    return NextResponse.json(
      { submissions },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
        },
      },
    );
  } catch (error) {
    console.error("Error fetching submissions:", error);

    return NextResponse.json(
      { error: "Failed to fetch submissions" },
      { status: 500 },
    );
  }
}


export async function POST(request: Request) {
    try {
        // 1. Authenticate the student
        const user = await getUserFromToken();

        if (!user) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401 },
        );
        }

        if (user.role !== "STUDENT") {
        return NextResponse.json(
            { error: "Only students can create submissions" },
            { status: 403 },
        );
        }

        // 2. Read form data
        const formData = await request.formData();

        const submissionType = formData.get("submissionType");

        // =========================================================
        // COMMUNITY SERVICE
        // =========================================================

        if (submissionType === "CS") {
        const certificate = formData.get("certificate");
        const geoTaggedPhotos = formData.getAll("geoTaggedPhotos");
        const activityPhotos = formData.getAll("activityPhotos");

        const data = communityServiceSubmissionSchema.safeParse({
            activityName: formData.get("activityName"),
            organization: formData.get("organization"),
            category: formData.get("category"),
            otherCategory: formData.get("otherCategory") || undefined,
            hours: formData.get("hours"),
            location: formData.get("location"),
            beneficiaries: formData.get("beneficiaries") || undefined,
            startDate: formData.get("startDate"),
            endDate: formData.get("endDate"),
            supervisorName: formData.get("supervisorName"),
            supervisorEmail: formData.get("supervisorEmail") || undefined,
            supervisorPhone: formData.get("supervisorPhone") || undefined,
            supervisorDesignation:
            formData.get("supervisorDesignation") || undefined,
            description: formData.get("description"),
        });

        if (!data.success) {
            return NextResponse.json(
            {
                error: "Invalid community service submission",
                details: data.error.flatten(),
            },
            { status: 400 },
            );
        }

        if (!(certificate instanceof File)) {
            return NextResponse.json(
            { error: "Certificate file is required" },
            { status: 400 },
            );
        }

        if (
            geoTaggedPhotos.length < 1 ||
            geoTaggedPhotos.length > 2 ||
            !geoTaggedPhotos.every((file) => file instanceof File)
        ) {
            return NextResponse.json(
            { error: "Upload 1 to 2 geo-tagged photos" },
            { status: 400 },
            );
        }

        if (
            activityPhotos.length < 1 ||
            activityPhotos.length > 2 ||
            !activityPhotos.every((file) => file instanceof File)
        ) {
            return NextResponse.json(
            { error: "Upload 1 to 2 activity photos" },
            { status: 400 },
            );
        }

        const submission = await prisma.submission.create({
            data: {
            studentId: user.id,
            category: "CS",
            title: data.data.activityName,
            description: data.data.description,
            details: {
                activityName: data.data.activityName,
                organization: data.data.organization,
                category: data.data.category,
                otherCategory: data.data.otherCategory,
                hours: data.data.hours,
                location: data.data.location,
                beneficiaries: data.data.beneficiaries,
                startDate: data.data.startDate,
                endDate: data.data.endDate,
                supervisorName: data.data.supervisorName,
                supervisorEmail: data.data.supervisorEmail,
                supervisorPhone: data.data.supervisorPhone,
                supervisorDesignation: data.data.supervisorDesignation,
            },
            },
        });

        const files = [
            {
            file: certificate,
            fileType: "certificate",
            },
            ...geoTaggedPhotos.map((file) => ({
            file,
            fileType: "geo-tagged-photo",
            })),
            ...activityPhotos.map((file) => ({
            file,
            fileType: "activity-photo",
            })),
        ];

        await uploadSubmissionFiles(
            files,
            user.id,
            submission.id,
        );

        return NextResponse.json(
            {
            message: "Community service submission created successfully",
            submissionId: submission.id,
            },
            { status: 201 },
        );
        }

        // =========================================================
        // GENERAL PROFICIENCY
        // =========================================================

        if (submissionType === "GP") {
        const category = formData.get("category");

        const categoryMap = {
            upskilling: "UPSKILLING",
            technical: "TECHNICAL",
            sports: "SPORTS",
        } as const;

        if (
            category !== "upskilling" &&
            category !== "technical" &&
            category !== "sports"
        ) {
            return NextResponse.json(
                { error: "Invalid GP category" },
                { status: 400 },
            );
            }

        const certificate = formData.getAll("certificate");
        const supportingDocuments =
            formData.getAll("supportingDocuments");
        const activityPhotos = formData.getAll("activityPhotos");

        const data = gpSchema.safeParse({
            activityTitle: formData.get("activityTitle"),
            organization: formData.get("organization"),
            activityType: formData.get("activityType"),
            location: formData.get("location"),
            role: formData.get("role"),
            startDate: formData.get("startDate"),
            endDate: formData.get("endDate"),
            description: formData.get("description"),

            credentialUrl:
            formData.get("credentialUrl") || undefined,
            currentStage:
            formData.get("currentStage") || undefined,
            internshipMode:
            formData.get("internshipMode") || undefined,
            stipend: formData.get("stipend") || undefined,
            researchDomain:
            formData.get("researchDomain") || undefined,
            researchStatus:
            formData.get("researchStatus") || undefined,
            projectName:
            formData.get("projectName") || undefined,
            sportName:
            formData.get("sportName") || undefined,
            sportsLevel:
            formData.get("sportsLevel") || undefined,
            eventCategory:
            formData.get("eventCategory") || undefined,
            semester:
            formData.get("semester") || undefined,
            cgpa:
            formData.get("cgpa") || undefined,
            otherActivityType:
            formData.get("otherActivityType") || undefined,
            achievement:
            formData.get("achievement") || undefined,

            certificate,
            supportingDocuments,
            activityPhotos,
        });

        if (!data.success) {
            return NextResponse.json(
            {
                error: "Invalid GP submission",
                details: data.error.flatten(),
            },
            { status: 400 },
            );
        }

        if (
            certificate.length !== 1 ||
            !(certificate[0] instanceof File)
        ) {
        return NextResponse.json(
            { error: "Certificate file is required" },
            { status: 400 },
        );
        }

        if (
            supportingDocuments.length > 2 ||
            !supportingDocuments.every(
            (file) => file instanceof File,
            )
        ) {
            return NextResponse.json(
            {
                error:
                "Maximum 2 supporting documents are allowed",
            },
            { status: 400 },
            );
        }

        if (
            activityPhotos.length < 1 ||
            activityPhotos.length > 2 ||
            !activityPhotos.every(
            (file) => file instanceof File,
            )
        ) {
            return NextResponse.json(
            { error: "Upload 1 to 2 activity photos" },
            { status: 400 },
            );
        }

        const submission = await prisma.submission.create({
            data: {
            studentId: user.id,
            category: "GP",
            gpSubCategory: categoryMap[category],
            title: data.data.activityTitle,
            description: data.data.description,

            details: {
                activityTitle: data.data.activityTitle,
                organization: data.data.organization,
                activityType: data.data.activityType,
                location: data.data.location,
                role: data.data.role,
                startDate: data.data.startDate,
                endDate: data.data.endDate,

                credentialUrl: data.data.credentialUrl,
                currentStage: data.data.currentStage,
                internshipMode: data.data.internshipMode,
                stipend: data.data.stipend,
                researchDomain: data.data.researchDomain,
                researchStatus: data.data.researchStatus,
                projectName: data.data.projectName,
                sportName: data.data.sportName,
                sportsLevel: data.data.sportsLevel,
                eventCategory: data.data.eventCategory,
                semester: data.data.semester,
                cgpa: data.data.cgpa,
                otherActivityType:
                data.data.otherActivityType,
                achievement: data.data.achievement,
            },
            },
        });

        const files = [
            {
            file: certificate[0],
            fileType: "certificate",
            },
            ...supportingDocuments.map((file) => ({
            file,
            fileType: "supporting-document",
            })),
            ...activityPhotos.map((file) => ({
            file,
            fileType: "activity-photo",
            })),
        ];

        await uploadSubmissionFiles(
            files,
            user.id,
            submission.id,
        );

        return NextResponse.json(
            {
            message:
                "General proficiency submission created successfully",
            submissionId: submission.id,
            },
            { status: 201 },
        );
        }

        return NextResponse.json(
        {
            error:
            "Invalid submission type. Expected CS or GP.",
        },
        { status: 400 },
        );
    } catch (error) {
        console.error("Submission error:", error);

        return NextResponse.json(
        { error: "Failed to process submission" },
        { status: 500 },
        );
    }
    }

    // =============================================================
    // SUPABASE FILE UPLOAD HELPER
    // =============================================================

    async function uploadSubmissionFiles(
    files: {
        file: File;
        fileType: string;
    }[],
    userId: number,
    submissionId: number,
    ) {
    for (const { file, fileType } of files) {
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const filePath = `${userId}/${submissionId}/${fileType}/${Date.now()}-${file.name}`;

        const { data, error } = await supabase.storage
        .from("submissions")
        .upload(filePath, buffer, {
            contentType: file.type,
        });

        if (error) {
        console.error("Supabase upload error:", error);
        throw new Error(`Failed to upload ${fileType}`);
        }

        await prisma.submissionFile.create({
        data: {
            submissionId,
            fileType,
            storagePath: data.path,
            originalName: file.name,
            mimeType: file.type,
            size: file.size,
        },
        });
    }
}