"use client";

import { useRouter } from "next/navigation";

export default function StudentDashboard() {

  const router = useRouter();

  return (
    <main style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Student Dashboard</h1>
      <p>You are logged in as a student.</p>

      <button onClick={() => router.push("/dashboard/student/events")}>
        View Events
      </button>
    </main>
  );
}