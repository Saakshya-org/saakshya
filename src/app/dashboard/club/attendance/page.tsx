"use client";

import { useEffect, useState } from "react";

type Student = {
    studentId: number;
    attended: boolean;
    student: {
        id: number;
        name: string;
        email: string;
    };
};

export default function AttendancePage() {
    const [eventId, setEventId] = useState("");
    const [students, setStudents] = useState<Student[]>([]);
    const [selected, setSelected] = useState<number[]>([]);

    // Fetch registrations for the specified event
    async function fetchRegistrations() {
        const token = localStorage.getItem("token");

        if (!eventId) {
            alert("Please enter event ID");
            return;
        }

        const res = await fetch(`/api/events/registrations?eventId=${eventId}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await res.json();

        if (res.ok) {
            setStudents(data.registrations);
        } else {
            alert(data.error || "Failed to fetch registrations");
        }
    }

    // toggle student attendance selection
    function toggleStudent(id: number) {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
        );
    }

    // Mark attendance for selected students
    async function markAttendance() {
        const token = localStorage.getItem("token");

        const res = await fetch("/api/events/mark-attendance", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                eventId: Number(eventId),
                studentIds: selected,
            }),
        });

        const data = await res.json();

        if (res.ok) {
            alert("Attendance marked successfully");
        } else {
            alert(data.error || "Failed to mark attendance");
        }
    }

    return (
        <main style={{ maxWidth: "600px", margin: "60px auto" }}>
            <h1>Mark Attendance</h1>

            {/* 🔹 Enter Event ID */}
            <input
                placeholder="Enter Event ID"
                value={eventId}
                onChange={(e) => setEventId(e.target.value)}
            />

            <button onClick={fetchRegistrations}>Load Students</button>

            {/* 🔹 Student list */}
            {students.map((s) => (
                <div key={s.studentId} style={{ margin: "10px 0" }}>
                    <label>
                    <input
                        type="checkbox"
                        checked={selected.includes(s.studentId)}
                        onChange={() => toggleStudent(s.studentId)}
                    />
                    {s.student.name} ({s.student.email})
                    </label>
                </div>
            ))}

            {/* 🔹 Submit */}
            {students.length > 0 && (
                <button onClick={markAttendance}>
                    Mark Attendance
                </button>
            )}
        </main>
    );
}