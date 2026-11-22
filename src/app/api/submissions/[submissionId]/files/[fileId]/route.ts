
import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{
    submissionId: string;
    fileId: string;
  }>;
};

export async function GET(request: Request, { params }: RouteContext) {
  try {
    const user = await getUserFromToken();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 },
      );
    }

    if (user.role !== "STUDENT" && user.role !== "MENTOR") {
      return NextResponse.json(
        { error: "You are not allowed to access submission documents" },
        { status: 403 },
      );
    }

    const { submissionId: rawSubmissionId, fileId: rawFileId } =
      await params;

    const submissionId = Number(rawSubmissionId);
    const fileId = Number(rawFileId);

    if (
      !Number.isSafeInteger(submissionId) ||
      submissionId < 1 ||
      !Number.isSafeInteger(fileId) ||
      fileId < 1
    ) {
      return NextResponse.json(
        { error: "Invalid submission or file ID" },
        { status: 400 },
      );
    }

    const file = await prisma.submissionFile.findFirst({
      where: {
        id: fileId,
        submissionId,
        ...(user.role === "STUDENT"
          ? {
              submission: {
                studentId: user.id,
              },
            }
          : {
              submission: {
                student: {
                  is: {
                    mentorId: user.id,
                    role: "STUDENT",
                  },
                },
              },
            }),
      },
      select: {
        storagePath: true,
        originalName: true,
      },
    });

    if (!file) {
      return NextResponse.json(
        { error: "Document not found or you do not have access" },
        { status: 404 },
      );
    }

    const url = new URL(request.url);
    const download = url.searchParams.get("download") === "1";

    const { data, error } = await supabase.storage
      .from("submissions")
      .createSignedUrl(file.storagePath, 300, {
        ...(download ? { download: file.originalName } : {}),
      });

    if (error || !data?.signedUrl) {
      console.error("Failed to create document URL:", error);

      return NextResponse.json(
        { error: "Could not open this document" },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { url: data.signedUrl },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
        },
      },
    );
  } catch (error) {
    console.error("Document access error:", error);

    return NextResponse.json(
      { error: "Failed to access document" },
      { status: 500 },
    );
  }
}
