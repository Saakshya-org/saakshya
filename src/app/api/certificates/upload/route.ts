import { NextResponse, NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import { supabase } from "@/lib/supabase";
import { getUserFromToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
    try {
        // Get the authenticated user from the token in the cookies
        const user = await getUserFromToken();

        if (!user) {
            return NextResponse.json(
                { error: "Unauthorized" }, 
                { status: 401 }
            );
        }

        // Check if the user has the "STUDENT" role
        if (user.role !== "STUDENT") {
            return NextResponse.json(
                { error: "Only students can upload certificates" }, 
                { status: 403 }
            );
        }

        // Retrieve the form data and file from the request
        const formData = await req.formData(); // Get the form data from the request
        const file = formData.get("file") as File; // Get the file from the form data

        // Metadata
        const title = formData.get("title") as string;
        const type = formData.get("type") as "CS" | "GP";
        const date = formData.get("date") as string;
        const description = formData.get("description") as string;
        const csHours = formData.get("csHours") as string;

        if (!file) {
            return NextResponse.json(
                { error: "No file uploaded" }, 
                { status: 400 }
            );
        }

        if (!title || !type || !date) {
            return NextResponse.json(
                { error: "Missing required fields." }, 
                { status: 400 }
            );
        }

        // Validate the file type to ensure it's a PDF, JPEG, or PNG
        const allowedTypes = [
            "application/pdf",
            "image/jpeg",
            "image/png",
        ];

        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json(
                { error: "Invalid file type. Only PDF, JPEG, and PNG are allowed." }, 
                { status: 400 }
            );
        }

        // Convert the file to a buffer for uploading to Supabase
        // The uploaded file comes as a web File. Supabase needs actual file data. So we convert the File to an ArrayBuffer and then to a Buffer that can be uploaded to Supabase.
        const bytes = await file.arrayBuffer(); // Convert the file to an ArrayBuffer
        const buffer = Buffer.from(bytes); // Create a Buffer from the ArrayBuffer. This Buffer can be uploaded to Supabase as a file.

        const filePath = `${user.id}/${Date.now()}-${file.name}`; // Create a unique file path using the user ID and current timestamp

        // Upload the file to Supabase storage in the "certificates" bucket
        const { data, error } = await supabase.storage
        .from("certificates")
        .upload(filePath, buffer, {
            contentType: file.type, // Set the content type of the file for proper handling in Supabase
        });

        if (error) {
            return NextResponse.json(
                { error: "Failed to upload file to storage" }, 
                { status: 500 }
            );
        }

        const certificate = await prisma.certificate.create({
            data: {
                studentId: user.id, // Associate the certificate with the authenticated user's ID

                title,
                type,
                date: new Date(date),

                description,

                csHours: csHours
                    ? Number(csHours)
                    : null, // Convert csHours to a number if provided, otherwise set it to null
                    
                fileUrl: data.path, // Store the file path returned from Supabase in the database
            },
        });
        
        return NextResponse.json(
            { message: "Certificate uploaded successfully", certificate }, 
            { status: 201 }
        ); // Return the created certificate data with a 201 Created status
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: "Failed to upload certificate" }, 
            { status: 500 });
    }
}