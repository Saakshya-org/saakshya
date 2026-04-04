"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function StudentDashboard() {

  const [totalCS, setTotalCS] = useState(0);

  const router = useRouter();

  useEffect(() => {
  async function fetchCS() {
    const token = localStorage.getItem("token");

    const res = await fetch("/api/student/cs-hours", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (res.ok) {
      setTotalCS(data.totalCS);
    }
  }

  fetchCS();
}, []);

  return (
    <main style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Student Dashboard</h1>
      <p>You are logged in as a student.</p>

      <h2>CS Hours Earned: {totalCS}</h2>

      <button onClick={() => router.push("/dashboard/student/events")}>
        View Events
      </button>

      <button onClick={() => router.push("/dashboard/student/history")} style={{ marginLeft: "20px" }}>
        View Event History
      </button>
    </main>
  );
}