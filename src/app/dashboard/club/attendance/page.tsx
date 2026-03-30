"use client";

import { useEffect, useState } from "react";

/*
    What this page does:
    - This page allows club users to mark attendance for their events.
    - It fetches currently unlocked events (events that are happening now) for the club and displays them as buttons.
    - When a club user clicks on an event button, it fetches the registrations for that event and displays a list of students with checkboxes to mark attendance.
    - The club user can select which students attended and submit the attendance, which sends a request to the API to update the attendance records.
*/

type Student = {
    studentId: number;
    attended: boolean;
    student: {
        id: number;
        name: string;
        email: string;
    };
};

type Event = {
    id: number;
    title: string;
};

export default function AttendancePage() {
    const [eventId, setEventId] = useState("");
    const [students, setStudents] = useState<Student[]>([]);
    const [selected, setSelected] = useState<number[]>([]);
    const [events, setEvents] = useState<Event[]>([]);

    // Fetch currently unlocked events on page load
    useEffect(() => {
        async function fetchUnlockedEvents() {
            const token = localStorage.getItem("token");

            const res = await fetch("/api/events/registrations", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (res.ok) {
                setEvents(data.events || []);
            } else {
                alert(data.error || "Failed to fetch events");
            }
        }

        fetchUnlockedEvents();
    }, []);

    // Fetch registrations for the selected event
    async function fetchRegistrations(id?: string) {
        const token = localStorage.getItem("token");
        const currentEventId = id || eventId;

        if (!currentEventId) {
            alert("Please select an event");
            return;
        }

        const res = await fetch(
            `/api/events/registrations?eventId=${currentEventId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        const data = await res.json();

        if (res.ok) {
            setStudents(data.registrations);
            setEventId(currentEventId);
        } else {
            alert(data.error || "Failed to fetch registrations");
        }
    }

    // Toggle student attendance selection
    function toggleStudent(id: number) {
        setSelected((prev) =>
            prev.includes(id)
                ? prev.filter((sid) => sid !== id)
                : [...prev, id]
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

            {/* 🔹 Show unlocked events */}
            <div style={{ marginBottom: "20px" }}>
                <h3>Select Current Event</h3>
                {events.length === 0 && <p>No active events right now</p>}

                {events.map((event) => (
                    <button
                        key={event.id}
                        onClick={() => fetchRegistrations(String(event.id))}
                        style={{
                            display: "block",
                            margin: "10px 0",
                            padding: "8px 12px",
                        }}
                    >
                        {event.title}
                    </button>
                ))}
            </div>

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