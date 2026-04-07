"use client";

import { useState } from "react";

export default function PostEventPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [csHours, setCsHours] = useState(""); // New state for CS hours
  const [type, setType] = useState("CS"); // Default to 'CS' type

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const res = await fetch("/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        description,
        location,
        date,
        type,
        csHours
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Event created!");
    } else {
      alert(data.error || "Error creating event");
    }
  }

  return (
    <main style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>Post Event</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            placeholder="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div>
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="CS">CS</option>
            <option value="GP">GP</option>
          </select>
        </div>

        
        {type === "CS" && (
          <div>
            <input
              type="number"
              placeholder="CS Hours"
              value={csHours}
              onChange={(e) => setCsHours(e.target.value)} // Only show CS hours input if type is 'CS'
            />
          </div>
        )}

        <button type="submit">Create Event</button>

      </form>
    </main>
  );
}